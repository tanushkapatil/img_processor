# Image Processor

A simple React-based image processing web application that allows users to upload, resize, and manage images.

## Features

- **Image Upload**: Select images from your computer
- **Live Preview**: See your selected image before processing
- **Custom Dimensions**: Set custom width and height for resizing
- **Quality Control**: Choose between Low (50%), Medium (80%), and High (100%) quality
- **Image Gallery**: All processed images are saved and displayed in a responsive grid
- **Remove Images**: Delete images from the gallery

## How to Use

1. Open `index.html` in a web browser
2. Click "Select Image" to upload an image
3. Set the desired width and height (in pixels)
4. Choose the resolution quality
5. Click "Process Image"
6. Your processed image will appear in the gallery below

## Technical Details

- **React 18**: Using functional components and hooks
- **Canvas API**: For image resizing and quality adjustment
- **Pure CSS**: Custom styling with gradients and animations
- **No Build Required**: Uses React from CDN via Babel standalone

## File Structure

```
img_processor/
├── index.html          # Main HTML file
├── ImageProcessor.jsx  # React component
├── styles.css          # Styling
└── README.md          # Documentation
```

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Canvas API
- ES6+ JavaScript
- CSS Grid

## Notes

- Images are processed entirely in the browser (client-side)
- No server or backend required
- Processed images are stored in memory (not persisted after page reload)
