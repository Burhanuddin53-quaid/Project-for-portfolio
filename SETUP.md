# Setup Instructions

## Installation

Before running the project, you need to install dependencies:

```bash
npm install
```

This will install all required packages including:
- Next.js
- React
- TypeScript
- Tailwind CSS
- React Icons

## Running the Development Server

After installation, run:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Note About TypeScript Errors

If you see TypeScript errors about missing modules (like `react-icons/fa`), these will be resolved after running `npm install`. The errors occur because TypeScript is checking types before the dependencies are installed.

## Building for Production

```bash
npm run build
npm start
```

