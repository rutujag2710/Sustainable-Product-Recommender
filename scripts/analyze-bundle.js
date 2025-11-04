#!/usr/bin/env node

/**
 * Bundle Analysis Script
 * Analyzes the built bundle and provides insights on optimization opportunities
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, extname } from 'path';
import { gzipSync } from 'zlib';

const DIST_DIR = 'dist';
const SIZE_LIMITS = {
  js: 250 * 1024, // 250KB
  css: 50 * 1024, // 50KB
  total: 500 * 1024 // 500KB
};

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function getGzipSize(content) {
  return gzipSync(content).length;
}

function analyzeFile(filePath) {
  const content = readFileSync(filePath);
  const originalSize = content.length;
  const gzipSize = getGzipSize(content);
  const compressionRatio = ((originalSize - gzipSize) / originalSize * 100).toFixed(1);
  
  return {
    originalSize,
    gzipSize,
    compressionRatio
  };
}

function walkDirectory(dir, fileList = []) {
  const files = readdirSync(dir);
  
  files.forEach(file => {
    const filePath = join(dir, file);
    const stat = statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDirectory(filePath, fileList);
    } else {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

function analyzeBundleSize() {
  console.log('🔍 Analyzing bundle size...\n');
  
  try {
    const files = walkDirectory(DIST_DIR);
    const analysis = {
      js: { files: [], totalSize: 0, totalGzipSize: 0 },
      css: { files: [], totalSize: 0, totalGzipSize: 0 },
      assets: { files: [], totalSize: 0, totalGzipSize: 0 },
      other: { files: [], totalSize: 0, totalGzipSize: 0 }
    };
    
    files.forEach(filePath => {
      const ext = extname(filePath).toLowerCase();
      const fileAnalysis = analyzeFile(filePath);
      const fileName = filePath.replace(DIST_DIR + '/', '');
      
      const fileInfo = {
        name: fileName,
        ...fileAnalysis
      };
      
      if (ext === '.js') {
        analysis.js.files.push(fileInfo);
        analysis.js.totalSize += fileAnalysis.originalSize;
        analysis.js.totalGzipSize += fileAnalysis.gzipSize;
      } else if (ext === '.css') {
        analysis.css.files.push(fileInfo);
        analysis.css.totalSize += fileAnalysis.originalSize;
        analysis.css.totalGzipSize += fileAnalysis.gzipSize;
      } else if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico'].includes(ext)) {
        analysis.assets.files.push(fileInfo);
        analysis.assets.totalSize += fileAnalysis.originalSize;
        analysis.assets.totalGzipSize += fileAnalysis.gzipSize;
      } else {
        analysis.other.files.push(fileInfo);
        analysis.other.totalSize += fileAnalysis.originalSize;
        analysis.other.totalGzipSize += fileAnalysis.gzipSize;
      }
    });
    
    // Sort files by size (largest first)
    Object.values(analysis).forEach(category => {
      category.files.sort((a, b) => b.originalSize - a.originalSize);
    });
    
    // Display results
    console.log('📊 Bundle Analysis Results\n');
    console.log('=' .repeat(80));
    
    // JavaScript files
    if (analysis.js.files.length > 0) {
      console.log('\n🟨 JavaScript Files:');
      console.log(`Total: ${formatBytes(analysis.js.totalSize)} (${formatBytes(analysis.js.totalGzipSize)} gzipped)`);
      
      if (analysis.js.totalSize > SIZE_LIMITS.js) {
        console.log('⚠️  JavaScript bundle exceeds recommended size limit!');
      }
      
      analysis.js.files.forEach(file => {
        const sizeWarning = file.originalSize > SIZE_LIMITS.js / 2 ? ' ⚠️' : '';
        console.log(`  ${file.name}: ${formatBytes(file.originalSize)} (${formatBytes(file.gzipSize)} gzipped, ${file.compressionRatio}% compression)${sizeWarning}`);
      });
    }
    
    // CSS files
    if (analysis.css.files.length > 0) {
      console.log('\n🟦 CSS Files:');
      console.log(`Total: ${formatBytes(analysis.css.totalSize)} (${formatBytes(analysis.css.totalGzipSize)} gzipped)`);
      
      if (analysis.css.totalSize > SIZE_LIMITS.css) {
        console.log('⚠️  CSS bundle exceeds recommended size limit!');
      }
      
      analysis.css.files.forEach(file => {
        console.log(`  ${file.name}: ${formatBytes(file.originalSize)} (${formatBytes(file.gzipSize)} gzipped, ${file.compressionRatio}% compression)`);
      });
    }
    
    // Asset files
    if (analysis.assets.files.length > 0) {
      console.log('\n🖼️  Asset Files:');
      console.log(`Total: ${formatBytes(analysis.assets.totalSize)}`);
      
      const largeAssets = analysis.assets.files.filter(file => file.originalSize > 100 * 1024);
      if (largeAssets.length > 0) {
        console.log('⚠️  Large assets detected (>100KB):');
        largeAssets.forEach(file => {
          console.log(`  ${file.name}: ${formatBytes(file.originalSize)}`);
        });
      }
    }
    
    // Total size
    const totalSize = analysis.js.totalSize + analysis.css.totalSize + analysis.assets.totalSize + analysis.other.totalSize;
    const totalGzipSize = analysis.js.totalGzipSize + analysis.css.totalGzipSize + analysis.assets.totalGzipSize + analysis.other.totalGzipSize;
    
    console.log('\n📈 Summary:');
    console.log(`Total bundle size: ${formatBytes(totalSize)} (${formatBytes(totalGzipSize)} gzipped)`);
    
    if (totalSize > SIZE_LIMITS.total) {
      console.log('⚠️  Total bundle size exceeds recommended limit!');
    } else {
      console.log('✅ Bundle size is within recommended limits');
    }
    
    // Recommendations
    console.log('\n💡 Optimization Recommendations:');
    
    if (analysis.js.totalSize > SIZE_LIMITS.js) {
      console.log('• Consider code splitting for JavaScript bundles');
      console.log('• Remove unused dependencies');
      console.log('• Use dynamic imports for non-critical code');
    }
    
    if (analysis.css.totalSize > SIZE_LIMITS.css) {
      console.log('• Consider purging unused CSS');
      console.log('• Use CSS-in-JS for component-specific styles');
    }
    
    const largeAssets = analysis.assets.files.filter(file => file.originalSize > 100 * 1024);
    if (largeAssets.length > 0) {
      console.log('• Optimize large images (use WebP, compress, resize)');
      console.log('• Consider lazy loading for images');
    }
    
    const lowCompressionFiles = [...analysis.js.files, ...analysis.css.files]
      .filter(file => parseFloat(file.compressionRatio) < 60);
    
    if (lowCompressionFiles.length > 0) {
      console.log('• Some files have low compression ratios - check for minification issues');
    }
    
    console.log('\n' + '='.repeat(80));
    
  } catch (error) {
    console.error('❌ Error analyzing bundle:', error.message);
    console.log('Make sure to run "npm run build" first');
    process.exit(1);
  }
}

// Run analysis
analyzeBundleSize();