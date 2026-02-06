/**
 * Image Optimization Script
 * Converts JPG frames to WebP and compresses PNG images
 */

import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';

const WEBP_QUALITY = 80;
const PNG_QUALITY = 85;
const JPG_QUALITY = 80;

// Frame sequence folders to convert to WebP
const frameFolders = [
    'public/frames',
    'public/ambot',
    'public/furniture/frames',
];

// PNG files to compress
const pngFiles = [
    'public/perfume/keyframe-01.png',
    'public/perfume/keyframe-02.png',
    'public/perfume/keyframe-03.png',
    'public/perfume/keyframe-04.png',
    'public/perfume/bottle-exploded.png',
    'public/perfume/bottle-hero.png',
    'public/perfume/bottle-particles.png',
    'public/perfume/bottle-texture.png',
    'src/assets/Ambot logo png.png',
];

// JPG files to compress
const jpgFiles = [
    'public/images/diamond_macro.jpg',
    'public/images/gold_texture.jpg',
];

async function getFileSizeInKB(filePath) {
    try {
        const stats = await fs.stat(filePath);
        return (stats.size / 1024).toFixed(2);
    } catch {
        return 0;
    }
}

async function convertJpgToWebp(folder) {
    console.log(`\n📁 Processing folder: ${folder}`);

    try {
        const items = await fs.readdir(folder, { withFileTypes: true });
        let converted = 0;
        let savedKB = 0;

        for (const item of items) {
            const fullPath = path.join(folder, item.name);

            if (item.isDirectory()) {
                // Recursively process subdirectories
                await convertJpgToWebp(fullPath);
            } else if (item.name.endsWith('.jpg') || item.name.endsWith('.jpeg')) {
                const webpPath = fullPath.replace(/\.jpe?g$/i, '.webp');
                const originalSize = await getFileSizeInKB(fullPath);

                await sharp(fullPath)
                    .webp({ quality: WEBP_QUALITY })
                    .toFile(webpPath);

                const newSize = await getFileSizeInKB(webpPath);
                savedKB += parseFloat(originalSize) - parseFloat(newSize);

                // Remove original JPG
                await fs.unlink(fullPath);
                converted++;
            }
        }

        if (converted > 0) {
            console.log(`   ✅ Converted ${converted} images, saved ${savedKB.toFixed(0)} KB`);
        }
    } catch (err) {
        console.error(`   ❌ Error processing ${folder}: ${err.message}`);
    }
}

async function compressPng(filePath) {
    console.log(`\n🖼️  Compressing PNG: ${filePath}`);

    try {
        const originalSize = await getFileSizeInKB(filePath);
        const tempPath = filePath.replace('.png', '_temp.png');

        await sharp(filePath)
            .png({ quality: PNG_QUALITY, compressionLevel: 9 })
            .toFile(tempPath);

        // Replace original with compressed
        await fs.unlink(filePath);
        await fs.rename(tempPath, filePath);

        const newSize = await getFileSizeInKB(filePath);
        const savedKB = parseFloat(originalSize) - parseFloat(newSize);
        const savedPercent = ((savedKB / parseFloat(originalSize)) * 100).toFixed(0);

        console.log(`   ✅ ${originalSize} KB → ${newSize} KB (saved ${savedPercent}%)`);
    } catch (err) {
        console.error(`   ❌ Error: ${err.message}`);
    }
}

async function compressJpg(filePath) {
    console.log(`\n🖼️  Compressing JPG: ${filePath}`);

    try {
        const originalSize = await getFileSizeInKB(filePath);
        const tempPath = filePath.replace('.jpg', '_temp.jpg');

        await sharp(filePath)
            .jpeg({ quality: JPG_QUALITY, mozjpeg: true })
            .toFile(tempPath);

        // Replace original with compressed
        await fs.unlink(filePath);
        await fs.rename(tempPath, filePath);

        const newSize = await getFileSizeInKB(filePath);
        const savedKB = parseFloat(originalSize) - parseFloat(newSize);
        const savedPercent = ((savedKB / parseFloat(originalSize)) * 100).toFixed(0);

        console.log(`   ✅ ${originalSize} KB → ${newSize} KB (saved ${savedPercent}%)`);
    } catch (err) {
        console.error(`   ❌ Error: ${err.message}`);
    }
}

async function main() {
    console.log('🚀 Starting image optimization...\n');
    console.log('='.repeat(50));

    // Convert JPG frame sequences to WebP
    console.log('\n📂 CONVERTING FRAME SEQUENCES TO WEBP');
    console.log('-'.repeat(50));

    for (const folder of frameFolders) {
        await convertJpgToWebp(folder);
    }

    // Compress PNG files
    console.log('\n\n📂 COMPRESSING PNG FILES');
    console.log('-'.repeat(50));

    for (const file of pngFiles) {
        await compressPng(file);
    }

    // Compress JPG files
    console.log('\n\n📂 COMPRESSING JPG FILES');
    console.log('-'.repeat(50));

    for (const file of jpgFiles) {
        await compressJpg(file);
    }

    console.log('\n\n' + '='.repeat(50));
    console.log('✅ Image optimization complete!');
    console.log('='.repeat(50));
}

main().catch(console.error);
