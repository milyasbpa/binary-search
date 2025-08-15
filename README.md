# Binary Search - Node.js TypeScript Project

A Node.js project built with TypeScript and hot reload functionality using nodemon.

## Features

- ✅ TypeScript setup with strict type checking
- ✅ Hot reload with nodemon
- ✅ Build process with TypeScript compiler
- ✅ Binary search algorithm implementation
- ✅ Modern ES2020 target
- ✅ Source maps for debugging

## Getting Started

### Prerequisites

Make sure you have Node.js installed (version 16 or higher recommended).

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot reload:
```bash
npm run dev
```

This will start nodemon which will watch for changes in your TypeScript files and automatically restart the application.

### Building

Build the project for production:
```bash
npm run build
```

This will compile TypeScript files to JavaScript in the `dist` directory.

### Running Production Build

After building, run the compiled JavaScript:
```bash
npm start
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run the production build
- `npm run clean` - Remove the dist directory

## Project Structure

```
├── src/
│   └── index.ts          # Main application file
├── dist/                 # Compiled JavaScript output
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── nodemon.json          # Nodemon configuration
└── README.md             # This file
```

## Configuration

### TypeScript (`tsconfig.json`)
- Target: ES2020
- Module: CommonJS
- Strict type checking enabled
- Source maps enabled for debugging

### Nodemon (`nodemon.json`)
- Watches `src` directory
- Monitors `.ts`, `.js`, and `.json` files
- Automatically restarts on file changes
- 1 second delay before restart

## Example Usage

The project includes a binary search algorithm implementation. When you run the development server, you'll see output showing the binary search in action.

## Development Tips

1. Make changes to files in the `src` directory
2. Nodemon will automatically detect changes and restart the application
3. Check the terminal output for any TypeScript compilation errors
4. Use the built-in debugging with source maps support
