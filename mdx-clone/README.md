# MDX.so Clone with Editable Text

A pixel-perfect clone of the MDX.so website with editable text functionality. This project replicates the visual design and user experience of the original site while adding the ability to edit text content inline.

## Features

- 🎨 **Pixel-perfect design** - Matches the original MDX.so aesthetic
- ✏️ **Editable text** - Click on any text to edit it inline
- 📱 **Responsive design** - Works on all device sizes
- ⚡ **Fast performance** - Built with React and Vite
- 🎭 **Smooth animations** - CSS animations and transitions
- 🎯 **Modern UI/UX** - Dark theme with gradient accents

## How to Use

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Editing Text

- Click on any text element to start editing
- Press `Enter` to save changes
- Press `Escape` to cancel editing
- Text elements have a subtle hover effect to indicate they're editable

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with logo and menu
│   ├── Navbar.css          # Navbar styling
│   ├── Hero.jsx            # Main hero section
│   ├── Hero.css            # Hero section styling
│   └── EditableText.jsx    # Reusable editable text component
├── App.jsx                 # Main app component
├── App.css                 # Global styles and utilities
└── main.jsx               # React entry point
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **JavaScript ES6+** - Modern JavaScript features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes only. The original design belongs to MDX.so.