# AETIER Website - Cloudflare Pages Deployment Guide

## Overview
This guide covers deploying the AETIER website to Cloudflare Pages with optimized performance, security, and caching.

## Prerequisites
- Cloudflare account
- Node.js 18+ installed
- Git repository access
- Domain configured in Cloudflare

## Deployment Methods

### Method 1: Git Integration (Recommended)
1. **Connect Repository**
   - Go to Cloudflare Dashboard → Pages
   - Click "Create a project"
   - Connect your Git repository
   - Select the repository containing AETIER

2. **Build Configuration**
   ```
   Framework preset: Next.js
   Build command: npm run build:cloudflare
   Build output directory: out
   Root directory: /
   ```

3. **Environment Variables**
   ```
   NODE_ENV=production
   NEXT_PUBLIC_SITE_URL=https://aetier.com
   ```

4. **Deploy**
   - Click "Save and Deploy"
   - Cloudflare will automatically build and deploy

### Method 2: Wrangler CLI
1. **Install Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **Authenticate**
   ```bash
   wrangler login
   ```

3. **Build and Deploy**
   ```bash
   npm run deploy:cloudflare
   ```

### Method 3: Manual Upload
1. **Build Locally**
   ```bash
   npm run build:cloudflare
   ```

2. **Upload to Cloudflare Pages**
   - Go to Pages dashboard
   - Create new project
   - Upload the `out` folder contents

## Configuration Files

### wrangler.toml
- Cloudflare Workers configuration
- Environment variables
- Build settings
- Security headers

### _headers
- HTTP security headers
- Cache control directives
- Performance optimizations

### _redirects
- URL redirects
- HTTPS enforcement
- Trailing slash handling

### next.config.js
- Static export configuration
- Image optimization settings
- Security headers
- Cache policies

## Performance Optimizations

### Caching Strategy
- **Static Assets**: 1 year cache
- **Images**: 1 year cache with immutable
- **CSS/JS**: 1 year cache with immutable
- **HTML**: Short cache with revalidation

### Security Headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: restrictive

### Image Optimization
- Static images with optimized formats
- WebP support where possible
- Responsive image sizing
- Lazy loading implementation

## Domain Configuration

### DNS Settings
1. **A Record**: Point to Cloudflare IPs
2. **CNAME**: www → aetier.com
3. **SSL/TLS**: Full (strict) mode
4. **Always Use HTTPS**: Enabled

### Custom Domain
1. Add domain in Cloudflare Pages
2. Update DNS records
3. Enable SSL certificate
4. Configure redirects

## Monitoring and Analytics

### Cloudflare Analytics
- Page views and traffic
- Performance metrics
- Security insights
- Cache hit ratios

### Performance Monitoring
- Core Web Vitals
- Lighthouse scores
- Real User Monitoring
- Error tracking

## Troubleshooting

### Common Issues
1. **Build Failures**
   - Check Node.js version (18+)
   - Verify all dependencies installed
   - Review build logs

2. **Routing Issues**
   - Ensure _redirects file is present
   - Check Next.js routing configuration
   - Verify static export settings

3. **Image Loading**
   - Verify image paths
   - Check file permissions
   - Ensure proper MIME types

4. **Performance Issues**
   - Review cache headers
   - Optimize image sizes
   - Check bundle size

### Debug Commands
```bash
# Test build locally
npm run build:cloudflare

# Preview locally
npm run preview:cloudflare

# Check configuration
wrangler pages project list

# View deployment logs
wrangler pages deployment tail
```

## Maintenance

### Regular Updates
- Keep dependencies updated
- Monitor performance metrics
- Review security headers
- Update SSL certificates

### Backup Strategy
- Git repository backups
- Cloudflare configuration exports
- Environment variable documentation
- Deployment history tracking

## Support

### Documentation
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

### Contact
- Technical issues: Check Cloudflare support
- Build issues: Review Next.js documentation
- Performance: Monitor Cloudflare analytics

---

**Last Updated**: January 2025
**Version**: 1.0.0
**Platform**: Cloudflare Pages
