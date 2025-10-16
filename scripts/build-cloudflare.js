#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Building AETIER for Cloudflare Pages...');

try {
  // Clean previous build
  console.log('🧹 Cleaning previous build...');
  if (fs.existsSync('.next')) {
    fs.rmSync('.next', { recursive: true, force: true });
  }
  if (fs.existsSync('out')) {
    fs.rmSync('out', { recursive: true, force: true });
  }

  // Install dependencies
  console.log('📦 Installing dependencies...');
  execSync('npm ci', { stdio: 'inherit' });

  // Build the project
  console.log('🔨 Building Next.js application...');
  execSync('npm run build', { stdio: 'inherit' });

  // Copy static files to output directory
  console.log('📁 Copying static files...');
  if (fs.existsSync('public')) {
    execSync('cp -r public/* out/', { stdio: 'inherit' });
  }

  // Copy Cloudflare configuration files
  console.log('⚙️ Copying Cloudflare configuration...');
  const configFiles = ['_headers', '_redirects', 'wrangler.toml'];
  
  configFiles.forEach(file => {
    if (fs.existsSync(file)) {
      fs.copyFileSync(file, path.join('out', file));
      console.log(`✅ Copied ${file}`);
    }
  });

  // Create deployment info
  const deploymentInfo = {
    buildTime: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    environment: process.env.NODE_ENV || 'production',
    platform: 'cloudflare-pages'
  };

  fs.writeFileSync(
    path.join('out', 'deployment-info.json'),
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log('✅ Build completed successfully!');
  console.log('📊 Deployment info:', deploymentInfo);
  console.log('📁 Output directory: ./out');
  console.log('🌐 Ready for Cloudflare Pages deployment');

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}
