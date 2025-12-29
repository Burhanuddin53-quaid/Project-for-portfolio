# Project-for-portfolio

# Pure Goat Dairy - Website

A modern, responsive website for a Goat Dairy Farming & Milk Processing business built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **SEO-Friendly**: Built with Next.js App Router for optimal SEO
- **Modern UI**: Clean, professional design with farm-style colors
- **Fast Loading**: Optimized for performance
- **Accessible**: Semantic HTML and proper ARIA labels

## Pages

1. **Home**: Hero section, key features, product preview, and CTAs
2. **About Us**: Mission, vision, values, and farming approach
3. **Our Farm & Process**: Detailed information about goat breeds, feeding, milking, and processing
4. **Products**: Complete product catalog with benefits and storage instructions
5. **Quality & Food Safety**: Food safety standards, quality checks, and batch tracking
6. **For Businesses**: B2B partnership information for milk shops, supermarkets, and bulk buyers
7. **Contact**: Contact form and business information

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Icons**: Icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About Us page
│   ├── farm-process/      # Farm & Process page
│   ├── products/          # Products page
│   ├── quality/           # Quality & Safety page
│   ├── business/          # B2B page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.tsx        # Navigation bar
│   └── Footer.tsx        # Footer component
├── public/                # Static assets
└── package.json           # Dependencies and scripts
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:
- `farm-green`: Primary green color
- `farm-light-green`: Light green accent
- `farm-cream`: Cream background
- `farm-brown`: Brown accent
- `farm-light-brown`: Light brown accent

### Content

All content is in the page components. Edit the respective `.tsx` files in the `app/` directory to update text, images, and information.

### Images

Replace placeholder images with actual farm photos. Update image URLs in the components or add images to the `public/` directory.

## Contact Information

Update contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

Replace placeholder phone numbers and email addresses with actual contact information.

## License

This project is created for Pure Goat Dairy business.

