# MDX.so Clone - Fully Editable

A pixel-perfect clone of [mdx.so](https://mdx.so) with fully editable text functionality. Every piece of text on the page can be clicked and edited in real-time.

## 🎯 Features

- **100% Editable**: Every text element on the page can be edited by clicking on it
- **Auto-Save**: Changes are automatically saved to localStorage
- **Keyboard Shortcuts**: Quick access to common actions
- **Export Functionality**: Download your edited content as JSON
- **Reset Option**: Restore original content anytime
- **Responsive Design**: Works perfectly on all screen sizes
- **Clean UI**: Matches the minimalist aesthetic of mdx.so

## 🚀 Getting Started

### Local Development

Simply open `index.html` in your web browser:

```bash
# Open directly
open index.html

# Or use a local server (recommended)
python -m http.server 8000
# Then visit: http://localhost:8000
```

### Live Server (VS Code)

1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📝 How to Use

### Editing Content

1. **Click** on any text to start editing
2. **Type** to modify the content
3. **Press Escape** or click outside to finish editing
4. Changes are **automatically saved** after 1 second of inactivity

### Keyboard Shortcuts

- **Ctrl/Cmd + S**: Manually save changes
- **Ctrl/Cmd + R**: Reset all content to original
- **Escape**: Exit edit mode (blur current element)
- **Tab** (in code editor): Insert 2 spaces

### Buttons

- **Reset Button** (bottom-left): Restore original content
- **Export Button** (bottom-right): Download your content as JSON

## 🎨 What's Editable

Everything! Including:

- Hero title and subtitle
- Navigation links
- Button text
- Code editor content
- Preview content
- Feature cards (icons, titles, descriptions)
- Testimonials
- Footer content

## 💾 Data Persistence

- All changes are saved to **localStorage**
- Content persists across browser sessions
- Works offline
- No server or database required

## 🛠️ Technology Stack

- **HTML5**: Semantic markup with `contenteditable` attributes
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript**: No frameworks or dependencies
- **localStorage API**: For persistent storage

## 📁 File Structure

```
mdx-clone/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # Interactive functionality
└── README.md       # Documentation
```

## 🎯 Design Philosophy

This clone focuses on:

1. **Visual Accuracy**: Matching mdx.so's clean, minimalist design
2. **Simplicity**: No complex build tools or dependencies
3. **Functionality**: Full editing capabilities with auto-save
4. **Performance**: Lightweight and fast
5. **User Experience**: Intuitive editing with visual feedback

## 🌐 Browser Compatibility

Works on all modern browsers:

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## 📸 Features Showcase

### Editable Interface
- Hover over any text to see edit indicators
- Click to edit, changes save automatically
- Visual feedback with subtle highlighting

### Code Editor
- Syntax-friendly editing
- Tab support for indentation
- Monospace font for code

### Responsive Design
- Mobile-friendly layout
- Tablet optimized
- Desktop full experience

## 🔧 Customization

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #0070f3;
    --text-primary: #000;
    --text-secondary: #666;
    --background: #fff;
    --border-color: #eaeaea;
}
```

### Modifying Save Delay

In `script.js`, adjust the auto-save delay:

```javascript
const SAVE_DELAY = 1000; // milliseconds
```

## 🤝 Contributing

Feel free to customize and extend this project:

1. Add markdown parsing
2. Implement live preview synchronization
3. Add more keyboard shortcuts
4. Create themes
5. Add export to HTML/Markdown

## 📄 License

This is a demonstration project. Use freely for learning and development.

## 🎓 Learning Resources

This project demonstrates:

- ContentEditable API
- localStorage usage
- Event handling in JavaScript
- CSS Grid and Flexbox
- Responsive design patterns
- Modern JavaScript practices

## 💡 Tips

- **Regular Exports**: Use the export button to backup your content
- **Browser DevTools**: Check localStorage to see saved data
- **Reset Anytime**: Don't worry about breaking things - you can always reset
- **Mobile Editing**: Works great on touch devices

## 🐛 Known Limitations

- No real markdown parsing (visual only)
- No server-side persistence
- localStorage has size limits (~5-10MB)
- No collaborative editing

## 🚀 Future Enhancements

Potential additions:

- [ ] Real MDX parsing and rendering
- [ ] Cloud sync option
- [ ] Version history
- [ ] Multiple themes
- [ ] Import from file
- [ ] Share edited versions

---

**Enjoy editing!** ✏️

Made with ❤️ as a learning project
