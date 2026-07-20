# 3rd Eye Photography Portfolio Website

A beautiful, responsive photography portfolio website built with HTML, CSS, and JavaScript. Featuring a vibrant blue-to-purple gradient theme inspired by the 3rd Eye logo.

## Features

✨ **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
🎨 **Beautiful Color Scheme** - Gradient theme matching the 3rd Eye brand colors (Blue #0066cc to Purple #9933ff)
📸 **Image Gallery** - Multiple gallery sections for different photography categories
🖼️ **Modal Image Viewer** - Click any image to view full size
📱 **Mobile Navigation** - Hamburger menu for mobile devices
🎭 **Multiple Categories** - Portrait, Nature, Wedding, Travel, Street, and Event galleries
ℹ️ **About & Contact** - Complete information sections

## Directory Structure

```
Portfolio_Website/
├── index.html          # Home page (prominent logo display)
├── portrait.html       # Portrait gallery
├── nature.html         # Nature gallery
├── wedding.html        # Wedding gallery
├── travel.html         # Travel gallery
├── street.html         # Street gallery
├── event.html          # Event gallery
├── about.html          # About Srikanth page
├── contact.html        # Contact information page
├── style.css           # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## How to Use

### 1. **View the Website**
   - Open `index.html` in your web browser
   - The website will load with the 3rd Eye logo prominently displayed
   - Navigate through all categories using the menu

### 2. **Modify Images**
   The website currently references images from your `C:\Sri\work` folder structure:
   
   - **Portrait**: Uses images from `HeadShot/` and `3rdEye/` folders
   - **Nature**: Uses images from `Andal/` and `Yatra/` folders
   - **Wedding**: Uses images from `Bargavi/` and `AanduNiravu/` folders
   - **Travel**: Uses images from `Yatra/` and `Vishnu/` folders
   - **Street**: Uses images from `Nadhu/` and `Usha/` folders
   - **Event**: Uses images from `Raja/` and `Accu/` folders

   To change images:
   - Edit the HTML files (e.g., `portrait.html`)
   - Update the `src` attributes in the `<img>` tags
   - Example: Change `<img src="../3rdEye/IMG_1250.JPG" alt="Portrait 1">` to your desired image path

### 3. **Logo Location**
   - The logo is referenced from `C:\Sri\3rdEyeLogo.png`
   - The website expects the Portfolio_Website folder to be in `C:\Sri\work\`
   - Relative paths use `../` to go up one directory level

### 4. **Color Scheme**
   The website uses CSS custom properties (variables) for easy theme customization:
   
   ```css
   --primary-blue: #0066cc
   --primary-purple: #9933ff
   --dark-navy: #001a66
   ```

## Page Details

### Home Page (index.html)
- Features a large, floating 3rd Eye logo as the hero image
- Shows collection cards for all photography categories
- Clean navigation menu at the top

### Gallery Pages
- `portrait.html`, `nature.html`, `wedding.html`, `travel.html`, `street.html`, `event.html`
- Display images in a responsive grid
- Click any image to view in a modal popup
- Close modal with ESC key or by clicking the X button

### About Page
- Contains the photographer's biography
- Explains the "3rd Eye" concept and photography journey
- Responsive and beautifully formatted

### Contact Page
- Displays contact information
- Full name, address, and phone number
- Clean card-based layout

## Customization Tips

### 1. **Change Color Scheme**
   Edit `style.css` and modify the `:root` color variables (lines 9-18)

### 2. **Add More Images**
   - Add new `<div class="gallery-item">` blocks with `<img>` tags
   - The grid will automatically adjust to show all images

### 3. **Update Text**
   - Edit HTML files directly to change any text content
   - Update contact information in `contact.html`
   - Modify bio in `about.html`

### 4. **Navigation**
   - All navigation links are in the `<nav>` section of each HTML file
   - Update menu items consistently across all pages

## Technical Features

- **Responsive Grid**: Uses CSS Grid with `auto-fit` for automatic layout
- **Gradient Backgrounds**: Beautiful linear gradients throughout
- **Smooth Animations**: Hover effects and scroll animations
- **Mobile First**: Mobile navigation with hamburger menu
- **Accessibility**: Proper semantic HTML and alt text for images
- **Error Handling**: Images show graceful fallback if not found

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for Best Results

1. **Image Quality**: Use high-quality images for best display
2. **Image Size**: Optimize images for web (typically 1MB or less per image)
3. **Consistent Aspect Ratios**: Gallery items work best with square images
4. **File Paths**: Always use relative paths like `../FolderName/image.jpg`
5. **Local Testing**: For best performance, run from a local web server

## File Sizes & Performance

- HTML: ~7KB per page
- CSS: ~15KB (shared across all pages)
- JS: ~5KB (shared across all pages)
- Logo: ~30KB (from 3rdEyeLogo.png)
- Images: Variable (optimize in your work folder)

## Troubleshooting

### Images not showing?
- Check the file path in the `<img src="">` attribute
- Ensure the folder exists in `C:\Sri\work\`
- Use forward slashes `/` not backslashes `\` in file paths

### Logo not displaying?
- Verify `C:\Sri\3rdEyeLogo.png` exists
- Check that relative path `../3rdEyeLogo.png` is correct

### Menu not working on mobile?
- The hamburger menu should appear on screens smaller than 768px
- Click the hamburger icon to open/close the menu

## Future Enhancement Ideas

- Add lightbox gallery with thumbnails
- Implement lazy loading for images
- Add image filtering/categorization
- Email contact form
- Social media links
- Blog/portfolio posts
- Client testimonials
- Image upload functionality

## License

© 2024 3rd Eye Photography. All rights reserved.

---

**Created for**: Srikanth P B - 3rd Eye Photography
**Location**: Chennai, India
**Contact**: +91 99400 93529
