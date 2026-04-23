#!/usr/bin/env node

import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

/**
 * Optimize images in a directory using sharp.
 * @param {string} dirPath - Path to the directory containing images.
 * @param {object} options - Optimization options.
 */
async function optimizeImagesInDirectory(dirPath, options = {}) {
  const { quality = 80, format = "png", width = null, height = null } = options;

  try {
    // Check if directory exists
    await fs.access(dirPath);

    // Read all files in directory
    const files = await fs.readdir(dirPath);
    const imageFiles = files.filter((file) => /\.(png|jpg|jpeg|webp)$/i.test(file));

    console.log(`Found ${imageFiles.length} images in ${dirPath}`);
    console.log(`Starting optimization with quality: ${quality}, format: ${format}...\n`);

    let totalOriginalSize = 0;
    let totalOptimizedSize = 0;
    let processedCount = 0;
    let errorCount = 0;

    for (const file of imageFiles) {
      const filePath = path.join(dirPath, file);

      try {
        // Get original file size
        const originalStats = await fs.stat(filePath);
        const originalSize = originalStats.size;
        totalOriginalSize += originalSize;

        // Create backup of original file
        const backupPath = `${filePath}.backup`;
        await fs.copyFile(filePath, backupPath);

        // Optimize image
        let sharpInstance = sharp(filePath);

        // Resize if dimensions provided
        if (width || height) {
          sharpInstance = sharpInstance.resize(width, height, {
            fit: "inside",
            withoutEnlargement: true,
          });
        }

        // Apply format-specific optimization
        if (format === "png") {
          sharpInstance = sharpInstance.png({
            quality,
            compressionLevel: 9,
            adaptiveFiltering: true,
          });
        } else if (format === "jpeg" || format === "jpg") {
          sharpInstance = sharpInstance.jpeg({
            quality,
            progressive: true,
            mozjpeg: true,
          });
        } else if (format === "webp") {
          sharpInstance = sharpInstance.webp({
            quality,
          });
        }

        // Save optimized image
        await sharpInstance.toFile(`${filePath}.optimized`);

        // Replace original with optimized
        await fs.rename(`${filePath}.optimized`, filePath);

        // Get optimized file size
        const optimizedStats = await fs.stat(filePath);
        const optimizedSize = optimizedStats.size;
        totalOptimizedSize += optimizedSize;

        processedCount++;

        if (processedCount % 50 === 0) {
          console.log(
            `Processed ${processedCount}/${imageFiles.length} images (${((processedCount / imageFiles.length) * 100).toFixed(1)}%)`
          );
        }

        // Remove backup
        await fs.unlink(backupPath);
      } catch (error) {
        errorCount++;
        console.error(`Error optimizing ${file}:`, error.message);

        // Restore from backup if it exists
        const backupPath = `${filePath}.backup`;
        try {
          await fs.access(backupPath);
          await fs.rename(backupPath, filePath);
          console.log(`  Restored original file from backup`);
        } catch {
          // Backup doesn't exist, nothing to restore
        }
      }
    }

    const totalReduction = ((totalOriginalSize - totalOptimizedSize) / totalOriginalSize) * 100;

    console.log("\n=== Optimization Complete ===");
    console.log(`Total images processed: ${processedCount}`);
    console.log(`Errors: ${errorCount}`);
    console.log(`Original total size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Optimized total size: ${(totalOptimizedSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Total reduction: ${totalReduction.toFixed(2)}%`);
    console.log(
      `Space saved: ${((totalOriginalSize - totalOptimizedSize) / 1024 / 1024).toFixed(2)} MB`
    );
  } catch (error) {
    console.error(`Error accessing directory ${dirPath}:`, error.message);
    process.exit(1);
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log("Usage: node optimize-images.js <directory> [options]");
    console.log("\nOptions:");
    console.log("  --quality <number>  Quality (1-100, default: 80)");
    console.log("  --format <format>   Output format (png, jpeg, webp, default: png)");
    console.log("  --width <number>    Max width (optional)");
    console.log("  --height <number>   Max height (optional)");
    console.log("\nExamples:");
    console.log("  node optimize-images.js public/images/restaurant_headers");
    console.log("  node optimize-images.js public/images/restaurant_menus --quality 85");
    process.exit(0);
  }

  const dirPath = args[0];
  const options = {};

  // Parse command line options
  for (let i = 1; i < args.length; i += 2) {
    const flag = args[i];
    const value = args[i + 1];

    if (flag === "--quality") {
      options.quality = parseInt(value, 10);
    } else if (flag === "--format") {
      options.format = value;
    } else if (flag === "--width") {
      options.width = parseInt(value, 10);
    } else if (flag === "--height") {
      options.height = parseInt(value, 10);
    }
  }

  await optimizeImagesInDirectory(dirPath, options);
}

main();
