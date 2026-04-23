#!/usr/bin/env bash

set -e  # Exit on error

# Script to sync images between local directory and S3 bucket
# Usage: ./s3-sync.sh [download|upload|sync]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# Configuration
S3_BUCKET="final-cua-restaurants-reviews-images"
S3_PREFIX="images/"
LOCAL_IMAGES_DIR="$PROJECT_ROOT/public/images"
AWS_REGION="${AWS_REGION:-us-east-1}"

# Statistics
DOWNLOADED=0
UPLOADED=0
SKIPPED_LOCAL=0
SKIPPED_S3=0
FAILED=0

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_info() {
    echo -e "${CYAN}ℹ${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check for required commands
check_requirements() {
    if ! command_exists aws; then
        print_error "AWS CLI is not installed. Please install it first:"
        echo "  https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
        exit 1
    fi

    # Check if SSO session is valid when using AWS_PROFILE
    if [ -n "$AWS_PROFILE" ]; then
        print_info "Checking AWS SSO session..."
        if ! aws sts get-caller-identity --profile "$AWS_PROFILE" &>/dev/null; then
            print_warning "AWS SSO session expired or not found. Logging in..."
            if aws sso login --profile "$AWS_PROFILE"; then
                print_success "SSO login successful"
            else
                print_error "SSO login failed"
                exit 1
            fi
        else
            print_success "AWS SSO session is valid"
        fi
        echo ""
    fi
}

# Download images from S3
download_from_s3() {
    print_info "Downloading images from S3..."
    echo "  Bucket: s3://$S3_BUCKET/$S3_PREFIX"
    echo "  Local:  $LOCAL_IMAGES_DIR"
    echo ""

    # Create local directory if it doesn't exist
    mkdir -p "$LOCAL_IMAGES_DIR"

    # Use AWS CLI sync command
    # --size-only: Skip files based on size (faster than checksum)
    # --no-progress: Don't show progress bar (cleaner output)
    if aws s3 sync "s3://$S3_BUCKET/$S3_PREFIX" "$LOCAL_IMAGES_DIR" \
        --region "$AWS_REGION" \
        --no-progress \
        --exclude "*" \
        --include "*.jpg" \
        --include "*.jpeg" \
        --include "*.png" \
        --include "*.gif" \
        --include "*.webp" \
        --include "*.svg"; then
        print_success "Download completed successfully"
    else
        print_error "Download failed"
        exit 1
    fi
}

# Upload images to S3
upload_to_s3() {
    print_info "Uploading images to S3..."
    echo "  Local:  $LOCAL_IMAGES_DIR"
    echo "  Bucket: s3://$S3_BUCKET/$S3_PREFIX"
    echo ""

    # Check if local directory exists
    if [ ! -d "$LOCAL_IMAGES_DIR" ]; then
        print_error "Local images directory does not exist: $LOCAL_IMAGES_DIR"
        print_info "Run 'make download-s3-images' first to download images from S3"
        exit 1
    fi

    # Use AWS CLI sync command
    if aws s3 sync "$LOCAL_IMAGES_DIR" "s3://$S3_BUCKET/$S3_PREFIX" \
        --region "$AWS_REGION" \
        --no-progress \
        --exclude "*" \
        --include "*.jpg" \
        --include "*.jpeg" \
        --include "*.png" \
        --include "*.gif" \
        --include "*.webp" \
        --include "*.svg"; then
        print_success "Upload completed successfully"
    else
        print_error "Upload failed"
        exit 1
    fi
}

# Bidirectional sync
sync_bidirectional() {
    print_info "Starting bidirectional sync..."
    echo "  Bucket: s3://$S3_BUCKET/$S3_PREFIX"
    echo "  Local:  $LOCAL_IMAGES_DIR"
    echo ""

    # Download first (S3 to local)
    print_info "Step 1/2: Downloading missing files from S3..."
    download_from_s3
    echo ""

    # Upload second (local to S3)
    print_info "Step 2/2: Uploading missing files to S3..."
    upload_to_s3
    echo ""

    print_success "Bidirectional sync completed"
}

# Main sync function
run_sync() {
    local mode="$1"

    case "$mode" in
        download)
            download_from_s3
            ;;
        upload)
            upload_to_s3
            ;;
        sync)
            sync_bidirectional
            ;;
        *)
            print_error "Invalid mode: $mode"
            echo "Usage: $0 [download|upload|sync]"
            exit 1
            ;;
    esac
}

# Main script execution
main() {
    local mode="${1:-sync}"

    echo ""
    echo "🔄 S3 Image Sync Script"
    echo "======================="
    echo ""

    # Check requirements
    check_requirements

    # Run sync
    run_sync "$mode"

    echo ""
    print_success "All operations completed successfully!"
    echo ""
}

# Run main function
main "$@"
