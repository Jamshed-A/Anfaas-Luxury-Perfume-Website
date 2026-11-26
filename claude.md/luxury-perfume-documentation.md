# Luxury Perfume Brand Website - Documentation

## Project Overview
This is a luxury perfume brand website for Anfaas, designed with elegance, premium aesthetics, and emotional appeal. Built with modern web technologies, it features a minimal design with black, white, and gold/nude tones, elegant typography, and subtle animations.

## Tech Stack
- HTML5, CSS3, JavaScript
- Responsive design with mobile-first approach
- SEO-friendly structure
- Optimized for deployment on Vercel/Netlify

## Design Elements
- Color Palette: Black (#000000), White (#FFFFFF), Gold/Nude (#F5E6D3, #D4AF37)
- Typography: Playfair Display (headings), Poppins (body text)
- Subtle animations and transitions
- High-quality imagery focus

## Project Structure
```
anfaas-website/
├── index.html (Home Page)
├── products.html (Products Page)
├── product-detail.html (Product Detail Page)
├── about.html (About Us)
├── contact.html (Contact Page)
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   └── products.js
├── images/
│   ├── products/
│   ├── hero/
│   └── brand/
└── uploads/ (for user/admin uploaded images)
```

## Installation Instructions

### Local Development
1. Clone or download the project files
2. Install dependencies:
```bash
npm install
```
3. Start development server:
```bash
npm run dev
```
4. Visit http://localhost:3000

### Alternative (No Build Tools)
Simply open `index.html` in a web browser - all files are structured to work without build tools.

### Building for Production
```bash
npm run build
```

### Deployment
#### Vercel
1. Connect your Git repository to Vercel
2. Deploy automatically on push
3. Or use CLI: `vercel --prod`

#### Netlify
1. Drag and drop the project folder to Netlify dashboard
2. Or connect Git repository
3. Set build command to: `npm run build`
4. Set publish directory to: `dist` or root

## Content Management

### Adding New Perfumes
Edit `js/products.js` and add new product objects following the existing format:
```javascript
{
  id: 'unique-id',
  name: 'Perfume Name',
  price: 120,
  category: 'for-him|for-her|unisex|oud|floral|fresh',
  description: 'Detailed description',
  sizes: ['50ml', '100ml'],
  notes: {
    top: 'Bergamot, Lemon',
    middle: 'Rose, Jasmine',
    base: 'Vanilla, Musk'
  },
  lastingHours: 8,
  image: 'images/products/perfume-name.jpg',
  alt: 'Description for accessibility'
}
```

### Changing Images
Images can be updated by:
1. Replacing files in the `images/` directory
2. Uploading new images to the `uploads/` directory
3. Updating image paths in HTML/CSS/JavaScript files
4. The admin panel section in `js/main.js` allows for dynamic image management

### Editing Content
All text content can be edited directly in the HTML files:
- Page titles and meta descriptions
- Headings and paragraphs
- Navigation links
- Footer content

### Customizing Colors/Typos
- Colors: Modify CSS variables in `css/style.css`
- Typography: Update font imports and CSS classes in `css/style.css`

## Features

### Image Upload System
The website includes a simple image upload system accessible through the admin panel (accessible via secret key or admin login). Users can:
- Upload product images to `images/products/`
- Replace hero images in `images/hero/`
- Update brand images in `images/brand/`

### Responsive Design
Mobile-first approach with breakpoints:
- Mobile: up to 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

### SEO Optimization
- Semantic HTML structure
- Proper meta tags and descriptions
- Alt attributes for images
- Structured data markup

### Performance
- Optimized images
- Minimal JavaScript
- Efficient CSS
- Lazy loading for images

## Files Created

### HTML Pages
- index.html - Home page with hero section and CTA
- products.html - Product listing with filtering
- product-detail.html - Individual product details
- about.html - Brand story page
- contact.html - Contact form and social links

### CSS Files
- css/style.css - Main styles and layout
- css/responsive.css - Responsive design rules

### JavaScript Files
- js/main.js - Main functionality and admin panel
- js/products.js - Product data and management

### Image Directories
- images/products/ - Product images
- images/hero/ - Hero section images
- images/brand/ - Brand logos and graphics
- uploads/ - User uploaded images

## Customization Points

### Easy Content Updates
- All text content is in HTML files
- Product data in JS file for easy management
- CSS variables for consistent styling

### Image Replacement Guide
1. Home page hero: Update `images/hero/home-hero.jpg`
2. Product images: Update in `images/products/` and update product data
3. Logo: Update `images/brand/logo.png`
4. About page: Update images in `images/brand/`

### Color Scheme Changes
Update CSS variables in `css/style.css`:
```css
:root {
  --primary-black: #000000;
  --primary-white: #FFFFFF;
  --accent-gold: #D4AF37;
  --accent-nude: #F5E6D3;
}
```

### Typography Changes
Import fonts in HTML head and update CSS classes in `css/style.css`:
- Headings: Currently using Playfair Display
- Body text: Currently using Poppins

## Troubleshooting

### Common Issues
- Images not loading: Check file paths and extensions
- Responsive not working: Verify viewport meta tag
- JavaScript errors: Check browser console for specific errors
- Build failures: Ensure all dependencies are installed

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11 support requires polyfills for some features

## Maintenance

### Regular Updates
- Security patches for dependencies
- Image optimization
- Content updates
- SEO improvements

### Backup Strategy
- Version control with Git
- Regular backups of uploaded images
- Database exports if implemented

This documentation covers all aspects of the luxury perfume website project for easy maintenance and customization.