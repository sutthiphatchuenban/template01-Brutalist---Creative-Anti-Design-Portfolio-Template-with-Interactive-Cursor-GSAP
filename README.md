# BRUTAL PORTFOLIO TEMPLATE
## Anti-Design / Brutalism Inspired Creative Portfolio

### 🎨 Overview
**Brutal Portfolio Template** is a Brutalism/Anti-Design inspired Creative Portfolio Template designed to create a unique experience for Creative Professionals with bold Typography, Interactive Elements, and Micro-Animations

### ✨ Key Features
- **🎯 Interactive Custom Cursor** - Custom cursor that responds to hover
- **🎬 GSAP Micro-Animations** - Detailed and smooth animations
- **📱 Fully Responsive** - Works well on all screen sizes
- **♿ Accessibility Ready** - Uses Semantic HTML and WAI-ARIA
- **⚡ Performance Optimized** - Fast loading and smooth operation
- **🌐 Modern Browser Support** - Chrome, Firefox, Safari, Edge

### 🏗️ Technical Stack
- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Custom Properties, Grid, Flexbox, Advanced animations
- **Vanilla JavaScript** - No heavy frameworks, lightweight code
- **GSAP** - Professional-grade animations (CDN loaded)
- **Google Fonts** - IBM Plex Mono & Inter font families

### 📂 File Structure
```
brutal-portfolio/
├── index.html              # Main HTML file
├── styles/
│   └── main.css            # Complete stylesheet
├── js/
│   └── main.js             # All JavaScript functionality
└── favicon.svg             # Custom favicon
```

### 🚀 Quick Start

1. **Download & Extract** - Extract the template files into your project folder
2. **Open in Browser** - Open `index.html` in a web browser
3. **Customize Content** - Edit content in `index.html`
4. **Modify Styling** - Customize colors and fonts in `styles/main.css`

### 🎨 Customization Guide

#### 1. **Change Colors (Color Scheme)**
Edit CSS Custom Properties in the `styles/main.css` file:

```css
:root {
    /* Change main colors */
    --color-accent: #ff006e;     /* New accent color */
    --color-primary: #1a1a1a;    /* Primary background color */
    --text-accent: #ff006e;      /* Accent text color */
}
```

#### 2. **Change Fonts (Typography)**
Edit Google Fonts import and CSS variables:

```html
<!-- In index.html head section -->
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- In styles/main.css -->
:root {
    --font-mono: 'YourFont Mono', monospace;
    --font-sans: 'YourFont Sans', sans-serif;
}
```

#### 3. **Change Content**
Edit text in the `index.html` file:

```html
<!-- Change brand name -->
<h1 class="logo-text">YOUR<span class="logo-accent">BRAND</span></h1>

<!-- Change personal information -->
<p class="about-lead">Your description about yourself...</p>

<!-- Change contact information -->
<a href="mailto:you@email.com" class="contact-link">you@email.com</a>
```

#### 4. **Change Images**
Replace image placeholders with real images:

```html
<!-- In index.html -->
<div class="profile-image">
    <img src="your-photo.jpg" alt="Your Name">
</div>

<div class="work-image">
    <img src="project-image.jpg" alt="Project Name">
</div>
```

#### 5. **Change Custom Cursor**
Edit cursor functionality in the `js/main.js` file:

```javascript
// Change cursor color
const cursorRing = cursor.querySelector('.cursor-ring');
cursorRing.style.borderColor = '#your-color';

// Change cursor text
function updateCursorText(element) {
    const text = element.getAttribute('data-text') || 'YOUR TEXT';
    cursorText.textContent = text;
}
```

#### 6. **Customize Animations**
Edit GSAP animations in the `js/main.js` file:

```javascript
// Change animation speed
gsap.fromTo('.char', {
    y: 100,
    opacity: 0
}, {
    y: 0,
    opacity: 1,
    duration: 1.2,        // Change from 0.8 to 1.2
    stagger: 0.05,        // Change from 0.02 to 0.05
    delay: index * 0.2    // Add delay
});
```

### 📱 Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

### 🔧 Browser Support
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### 🎯 Key Sections

#### **Hero Section**
- Oversized typography
- Interactive stats
- Animated visual blocks

#### **About Section**
- Personal information display
- Profile image frame with brutal styling
- Experience and skills grid

#### **Work Section**
- Portfolio grid layout
- Hover effects with animations
- Project categorization

#### **Contact Section**
- Working contact form
- Social media links
- Professional contact information

### 🎨 Design Principles

#### **Brutalism Elements**
- Bold, thick borders (4px+)
- High contrast color schemes
- Asymmetrical layouts
- Raw, unpolished aesthetics
- Monospace fonts for headers

#### **Anti-Design Elements**
- Intentional grid breaking
- Overlapping elements
- Inconsistent spacing
- Unusual color combinations
- Breaking traditional rules

#### **Typography Strategy**
- **Headers**: IBM Plex Mono (monospace)
- **Body**: Inter (sans-serif)
- **Emphasis**: Bold weights and rotations
- **Color**: High contrast with accent colors

### ⚡ Performance Tips

1. **Optimize Images**: Compress images before replacing placeholders
2. **CDN Usage**: GSAP and fonts are loaded from CDN for speed
3. **Minimal Dependencies**: Only essential libraries included
4. **Efficient Animations**: Using `will-change` and `transform` for better performance

### 🛠️ Development Tips

#### **Debug Mode**
Add the `debug` class to the body element to see layout information:

```html
<body class="debug">
```

#### **Performance Testing**
Use Chrome DevTools to:
- Check Network tab for loading time
- Use Performance tab for animation optimization
- Test Mobile devices in Device toolbar

#### **Accessibility Testing**
- Use screen reader to test navigation
- Check color contrast in Chrome DevTools
- Test keyboard navigation

### 🐛 Troubleshooting

#### **Cursor not displaying**
- Check that JavaScript loads correctly
- Remove `cursor: none` from CSS for debugging

#### **Animation not working**
- Check that GSAP loads from CDN
- Check console for JavaScript errors

#### **Responsive layout issues**
- Use Chrome DevTools to test responsive design
- Check CSS media queries

### 📄 License & Usage
- ✅ **Commercial Use**: Can be used in commercial projects
- ✅ **Modification**: Can be edited and customized
- ✅ **Distribution**: Can be distributed as part of your work
- ❌ **Resale**: Not allowed to resell the original template

### 🆘 Support
If you encounter any issues:
1. Check this documentation first
2. Look at source code comments for details
3. Test in supported browsers

### 🎉 Credits
- **Design**: Brutalism/Anti-Design principles
- **Fonts**: Google Fonts (IBM Plex Mono, Inter)
- **Animations**: GSAP (GreenSock)
- **Icons**: Custom SVG favicon

---

**Created with love for the Creative Community** ❤️

*Brutal Portfolio Template - Dare to be Different*