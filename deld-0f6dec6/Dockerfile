# Stage 1: Dependencies
FROM node:24-alpine AS deps

# Install dependencies needed for node-gyp and native modules
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install ALL dependencies (including dev) for build stage
# Dev dependencies like drizzle-kit are needed for db:push and build
RUN npm ci && \
    npm cache clean --force

# Stage 2: Builder
FROM node:24-alpine AS builder

WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy all source files
COPY . .

# Set environment variable for Next.js to disable telemetry during build
ENV NEXT_TELEMETRY_DISABLED=1

# SQLite connection string
ENV DB_CONNECTION_STRING=file:src/db/local.db

# Debug logging (uncomment to enable detailed logs)
ENV DEBUG=services:*

# Optional for local development
ENV NEXT_PUBLIC_MAPTILER_API_KEY=tGWncd1HBQhhoLKAxpfw

# initialize database
RUN npm run db:push && npm run db:seed

# Build the Next.js application
# Note: Add build-time environment variables here if needed
RUN npm run build

# Stage 3: Runner
FROM node:24-alpine AS runner

WORKDIR /app

# Set Node environment to production
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy only necessary files from builder stage
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

# Copy Next.js build output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copy SQLite database with schema (created by db:push)
COPY --from=builder --chown=nextjs:nodejs /app/src/db/local.db ./src/db/local.db

# Switch to non-root user
USER nextjs

# Expose the port Next.js runs on
EXPOSE 3000

# Set hostname to localhost
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

# Add build arguments
ARG RELEASE=local
ENV RELEASE=${RELEASE}

# Health check for Kubernetes
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start the Next.js application
CMD ["node", "server.js"]
