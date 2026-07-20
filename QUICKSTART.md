# Quick Start Guide - 3rd Eye Photography Portfolio Website

## What Has Been Created

Your beautiful photography portfolio website is ready! It includes:

✅ **Home Page** - Features your 3rd Eye logo prominently with collection cards
✅ **7 Gallery Pages** - Portrait, Nature, Wedding, Travel, Street, Event
✅ **About Page** - Your photography story and background
✅ **Contact Page** - Your contact information
✅ **Professional Styling** - Vibrant blue-to-purple gradient theme matching your logo
✅ **Responsive Design** - Works perfectly on phones, tablets, and desktops
✅ **Interactive Features** - Hover effects, image modals, smooth animations

## File Locations

All website files are located in: **C:\Sri\work\Portfolio_Website\**

```
Portfolio_Website/
├── index.html          ← Open this file to view the website
├── about.html
├── contact.html
├── portrait.html
├── nature.html
├── wedding.html
├── travel.html
├── street.html
├── event.html
├── style.css
├── script.js
├── README.md
└── start_server.bat    ← Double-click to run the website locally
```

## How to View Your Website

### Option 1: Using the Start Script (Recommended)
1. Navigate to: **C:\Sri\work\Portfolio_Website\**
2. Double-click: **start_server.bat**
3. A command window will open
4. Your website will automatically open in your browser at **http://localhost:8000**
5. Press Ctrl+C in the command window to stop the server

### Option 2: Using Python Directly
1. Open Command Prompt or PowerShell
2. Navigate to the folder:
   ```
   cd C:\Sri\work\Portfolio_Website
   ```
3. Run the server:
   ```
   python -m http.server 8000
   ```
4. Open your browser and go to: **http://localhost:8000**

### Option 3: Using VS Code Live Server
1. Open the Portfolio_Website folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Website opens automatically in your browser

## Your Website Features

### Color Scheme
- **Primary Blue**: #0066cc (matching your logo)
- **Primary Purple**: #9933ff (matching your logo)
- **Accent Colors**: Light blue and magenta gradients
- Beautiful gradient backgrounds throughout

### Navigation Menu
- Home, Portrait, Nature, Wedding, Travel, Street, Event, About, Contact
- Smooth hover effects with gradient underlines
- Mobile hamburger menu for small screens
- Sticky navigation that follows as you scroll

### Gallery System
- Responsive grid layout (adapts to screen size)
- Click any image to view full size
- Professional image modal viewer
- Smooth animations and transitions
- Image fallback text if files are missing

### Contact Information
- **Name**: Srikanth P B
- **Address**: 26 West Circular Road, Mandavelipakkam, Chennai - 600028
- **Phone**: +91 99400 93529

## Current Gallery Content

The website currently pulls images from your existing folders:

- **Portrait**: HeadShot, 3rdEye folders
- **Nature**: Andal, Yatra folders
- **Wedding**: Bargavi, AanduNiravu folders
- **Travel**: Yatra, Vishnu folders
- **Street**: Nadhu, Usha folders
- **Event**: Raja, Accu folders

## Customizing Your Website

### To Change Images
Edit the HTML files and update the image paths. For example, in `portrait.html`:
```html
<img src="../HeadShot/IMG_001.jpg" alt="Portrait 1">
```

### To Change Text
Simply edit the HTML files with any text editor and update:
- About section content
- Contact information
- Gallery titles
- Taglines

### To Change Colors
Edit `style.css` and modify the color variables at the top:
```css
--primary-blue: #0066cc;
--primary-purple: #9933ff;
```

### To Add/Remove Menu Items
Edit the navigation `<ul class="nav-menu">` section in each HTML file

## Mobile Responsive

The website automatically adapts to different screen sizes:
- **Desktop**: Full menu, multi-column galleries
- **Tablet**: Optimized layout, touch-friendly
- **Mobile**: Hamburger menu, single column galleries, large text

## Features You Can Use

✨ **Image Viewer** - Click any gallery image to view full size
🔍 **Smooth Scrolling** - Click any link smoothly scrolls to section
📱 **Mobile Menu** - Hamburger menu appears on smaller screens
✨ **Animations** - Images fade in as you scroll
🎨 **Beautiful Gradients** - Eye-catching color schemes throughout
📸 **Professional Layout** - Modern photography portfolio design

## Tips for Best Results

1. **Use Quality Images** - Photography deserves high-quality display
2. **Square Images** - Gallery works best with square-aspect images
3. **Optimize Images** - Reduce file sizes for faster loading
4. **Test on Mobile** - Check how it looks on your phone
5. **Use Forward Slashes** - Use `/` not `\` in image paths

## Troubleshooting

### "Cannot find images"
- Double-check the folder path in the image `src` attribute
- Use `/` not `\` in file paths
- Example: `../FolderName/image.jpg` (NOT `../FolderName\image.jpg`)

### Website won't load
- Make sure you're running the start_server.bat or local server
- Check browser console for error messages (F12)
- Try a different browser

### Images not showing but no error
- Files might not exist at the specified path
- The HTML has fallback text that displays

## Next Steps

1. **Run the website** - Double-click `start_server.bat`
2. **Browse all pages** - Click through all menus to see your portfolio
3. **Customize images** - Replace placeholder images with your best photos
4. **Update contact** - (Already done - shows your info)
5. **Share your portfolio** - Host online or share the files

## Portfolio Website Ready!

Your beautiful 3rd Eye Photography portfolio is complete and ready to showcase your work. The vibrant blue-to-purple theme matches your brand perfectly, and the responsive design ensures it looks great on any device.

Start the server and enjoy exploring your new portfolio website!

---

**Questions or Need Help?**
Refer to the full README.md file in the same folder for more detailed information.
