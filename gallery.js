/**
 * Dynamic gallery loader.
 * Reads data-category from the #gallery-grid element, fetches
 * images/<category>/manifest.json (works on IIS, Node.js, or any web server),
 * then builds <div.gallery-item> thumbnails dynamically.
 *
 * To add new images: drop files into the images/<category>/ folder, then run
 * generate-manifests.ps1 (or generate-manifests.bat) once to update the manifest.
 */
(function () {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    const category = grid.dataset.category;
    if (!category) return;

    // Show loading state
    grid.innerHTML = '<p class="gallery-loading">Loading images...</p>';

    fetch('./images/' + category + '/manifest.json?v=' + Date.now())
        .then(function (res) {
            if (!res.ok) throw new Error('manifest.json not found for category: ' + category);
            return res.json();
        })
        .then(function (images) {
            grid.innerHTML = '';

            if (images.length === 0) {
                grid.innerHTML = '<p class="gallery-empty">No images found in this category yet.</p>';
                return;
            }

            images.forEach(function (filename, index) {
                const src = './images/' + category + '/' + encodeURIComponent(filename);
                const label = filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');

                const item = document.createElement('div');
                item.className = 'gallery-item';

                const img = document.createElement('img');
                img.src = src;
                img.alt = label || (category + ' ' + (index + 1));
                img.loading = 'lazy';
                img.addEventListener('click', function () {
                    openImageModal(this.src);
                });

                item.appendChild(img);
                grid.appendChild(item);
            });
        })
        .catch(function (err) {
            grid.innerHTML = '<p class="gallery-empty">No images found. Run <strong>generate-manifests.ps1</strong> (or <strong>generate-manifests.bat</strong>) after adding images to this folder.</p>';
            console.error(err);
        });
})();
