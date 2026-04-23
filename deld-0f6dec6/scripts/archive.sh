#!/bin/bash

# Archive repository with exceptions from .gitignore and .archiveignore.
# Usage: ./scripts/archive.sh [output-filename]

set -e

# Repository root (parent of scripts directory).
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

# Get short git commit SHA.
GIT_SHA=$(git rev-parse --short HEAD)

# Get current timestamp in ISO 8601 format.
ARCHIVE_TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

# Default output filename with git SHA.
OUTPUT_FILE="${1:-deld-codebase-archive-${GIT_SHA}.tar.gz}"

# Create temporary staging directory and exclusions file.
TEMP_DIR=$(mktemp -d)
TEMP_EXCLUDES=$(mktemp)
trap "rm -rf $TEMP_DIR $TEMP_EXCLUDES" EXIT

# Function to process ignore file and convert patterns for tar.
process_ignore_file() {
    local file=$1
    if [ -f "$file" ]; then
        # Read file line by line.
        while IFS= read -r line; do
            # Skip comments and empty lines.
            [[ "$line" =~ ^#.*$ ]] && continue
            [[ -z "$line" ]] && continue
            [[ "$line" =~ ^[[:space:]]*$ ]] && continue

            # Remove leading slash (gitignore uses /path for root-relative).
            pattern="${line#/}"

            # Add pattern to exclusions.
            echo "$pattern" >> "$TEMP_EXCLUDES"

        done < "$file"
    fi
}

# Process .gitignore and .archiveignore.
echo "Collecting exclusion patterns..."
process_ignore_file ".gitignore"
process_ignore_file ".archiveignore"
process_ignore_file "scripts/archive.sh"

# Always exclude the archive itself, .git directory, and .archiveignore.
echo "deld-codebase-archive-*.tar.gz" >> "$TEMP_EXCLUDES"
echo ".git" >> "$TEMP_EXCLUDES"
echo ".archiveignore" >> "$TEMP_EXCLUDES"

# Show exclusion count.
EXCLUSION_COUNT=$(wc -l < "$TEMP_EXCLUDES" | tr -d ' ')
echo "Total exclusion patterns: $EXCLUSION_COUNT"

# Copy files to staging directory.
echo ""
echo "Copying files to staging directory..."

# Use rsync with exclusions from file.
rsync -a --exclude-from="$TEMP_EXCLUDES" . "$TEMP_DIR/"

# Modify package.json version and add archive timestamp in the staging directory.
if [ -f "$TEMP_DIR/package.json" ]; then
    echo ""
    echo "Updating package.json:"
    echo "  - version: $GIT_SHA"
    echo "  - archiveTimestamp: $ARCHIVE_TIMESTAMP"

    # Use jq if available, otherwise use sed.
    if command -v jq &> /dev/null; then
        # Use jq to modify the version and add archiveTimestamp fields.
        jq --arg version "$GIT_SHA" \
           --arg timestamp "$ARCHIVE_TIMESTAMP" \
           '.version = $version | .archiveTimestamp = $timestamp' \
           "$TEMP_DIR/package.json" > "$TEMP_DIR/package.json.tmp"
        mv "$TEMP_DIR/package.json.tmp" "$TEMP_DIR/package.json"
    else
        # Fallback to sed if jq is not available.
        # First update the version.
        sed -i.bak "s/\"version\"[[:space:]]*:[[:space:]]*\"[^\"]*\"/\"version\": \"$GIT_SHA\"/" "$TEMP_DIR/package.json"

        # Then add archiveTimestamp after version field.
        sed -i.bak "/\"version\"[[:space:]]*:[[:space:]]*\"$GIT_SHA\"/a\\
  \"archiveTimestamp\": \"$ARCHIVE_TIMESTAMP\"," "$TEMP_DIR/package.json"

        rm -f "$TEMP_DIR/package.json.bak"
    fi
fi

# Create archive from staging directory.
echo ""
echo "Creating archive: $OUTPUT_FILE"

cd "$TEMP_DIR"
tar -czf "$REPO_ROOT/$OUTPUT_FILE" .
cd "$REPO_ROOT"

echo ""
echo "✓ Archive created successfully: $OUTPUT_FILE"
echo "✓ Archive size: $(du -h "$OUTPUT_FILE" | cut -f1)"
