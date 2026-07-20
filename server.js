const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.JPG', '.JPEG', '.PNG']);

const server = http.createServer((req, res) => {
    // API: return image list for a given category folder
    const apiMatch = req.url.match(/^\/api\/images\/([a-zA-Z0-9_-]+)$/);
    if (apiMatch) {
        const category = apiMatch[1];
        const folderPath = path.join(__dirname, 'images', category);
        fs.readdir(folderPath, (err, files) => {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            if (err) {
                res.writeHead(404);
                res.end(JSON.stringify({ error: 'Category not found' }));
                return;
            }
            const images = files.filter(f => IMAGE_EXTENSIONS.has(path.extname(f)));
            res.writeHead(200);
            res.end(JSON.stringify(images));
        });
        return;
    }

    // Default to index.html for root path
    let filePath = req.url === '/' ? '/index.html' : req.url;
    
    // Remove query strings
    filePath = filePath.split('?')[0];
    
    // Build full file path
    filePath = path.join(__dirname, filePath);
    
    // Get file extension for MIME type
    const extname = path.extname(filePath);
    
    // Set MIME types
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon'
    };
    
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    
    // Read and serve the file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('<h1>500 - Internal Server Error</h1>', 'utf-8');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║   3rd Eye Photography Portfolio Website Server Started     ║
╚════════════════════════════════════════════════════════════╝

📸 Website URL: http://localhost:${PORT}
📁 Location: C:\\Sri\\work\\Portfolio_Website\\

✅ All images are loaded from the local ./images/ folder
🎨 Visit http://localhost:${PORT} in your browser

Press Ctrl+C to stop the server.
    `);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Please close other applications or use a different port.`);
    } else {
        console.error('Server error:', err);
    }
    process.exit(1);
});
