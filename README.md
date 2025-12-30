# Feedback Style Explainer - Prototype

A static, interactive prototype demonstrating the Hattie & Timperley feedback model used in our assessment grading system.

## Overview

This prototype consists of two pages:

1. **Explainer Page** (`index.html`) - An interactive infographic showing the three-part feedback structure (The Goal, Your Essay, Next Steps) with hoverable information hotspots
2. **Example Page** (`example.html`) - A sample essay with inline comments and overall feedback, demonstrating how the feedback appears to students

## Features

- ✨ Interactive hotspots with detailed explanations
- 🎯 Numbered inline comments with click-to-highlight functionality
- 💚 Blue-to-green color transitions showing comment connections
- 📱 Responsive design for desktop and tablet
- 🚀 No build process required - pure static files

## Technology Stack

- HTML5 - Semantic markup
- Tailwind CSS (via CDN) - Utility-first styling
- Vanilla JavaScript - Pure DOM manipulation, no frameworks
- CSS3 - Custom animations and transitions

## Getting Started

### Local Development

Simply open the HTML files directly in your browser:

```bash
# Open the explainer page
open index.html

# Or open the example page
open example.html
```

No server required! The files work standalone.

### Deployment to GitHub Pages

1. **Create a new GitHub repository** (or use an existing one)

2. **Push the files to your repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Feedback explainer prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click "Settings" tab
   - Scroll down to "Pages" in the left sidebar
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO/`

4. **Access your prototype:**
   - Explainer: `https://YOUR-USERNAME.github.io/YOUR-REPO/`
   - Example: `https://YOUR-USERNAME.github.io/YOUR-REPO/example.html`

### Alternative Deployment Options

This prototype can be deployed to any static hosting service:

- **Netlify**: Drag and drop the folder to Netlify
- **Vercel**: Import the repository or use the CLI
- **Cloudflare Pages**: Connect your GitHub repo
- **Any web server**: Upload files via FTP/SFTP

## File Structure

```
/
├── index.html              # Explainer/infographic page
├── example.html            # Essay with feedback sidebar
├── styles/
│   └── shared.css         # Shared styles and animations
├── scripts/
│   ├── infographic.js     # Tooltip interactions
│   └── comments.js        # Comment highlighting logic
└── README.md              # This file
```

## Customization

### Updating Content

**Explainer Page Hotspots:**
Edit the `hotspotContent` object in `scripts/infographic.js` to change information card content.

**Essay and Feedback:**
Edit `example.html` to replace the placeholder essay and feedback text with your own content.

### Styling

**Colors:**
Modify CSS variables in `styles/shared.css`:
```css
:root {
    --orange-primary: #f97316;
    --blue-highlight: #dbeafe;
    --green-highlight: #d1fae5;
}
```

**Animations:**
Adjust timing and easing functions in the CSS transition properties.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This is a prototype for internal demonstration purposes.

## Questions or Issues?

Contact the development team for assistance with customization or deployment.

