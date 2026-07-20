# generate-manifests.ps1
# Scans each category folder under images/ and writes a manifest.json
# containing the list of image filenames.
#
# Run this script whenever you add or remove images from any category folder.
# Works with IIS, Node.js, Apache, or any static web server.

$imageExtensions = @('.jpg', '.jpeg', '.png', '.gif', '.webp', '.JPG', '.JPEG', '.PNG', '.GIF', '.WEBP')
$imagesRoot = Join-Path $PSScriptRoot "images"

if (-not (Test-Path $imagesRoot)) {
    Write-Error "images/ folder not found at: $imagesRoot"
    exit 1
}

$categories = Get-ChildItem $imagesRoot -Directory

foreach ($category in $categories) {
    $files = Get-ChildItem $category.FullName -File |
             Where-Object { $imageExtensions -contains $_.Extension } |
             Sort-Object Name |
             Select-Object -ExpandProperty Name

    $json = $files | ConvertTo-Json -Compress
    # ConvertTo-Json wraps a single item as a string, not array — ensure array
    if ($files.Count -eq 1) { $json = "[$json]" }
    if ($files.Count -eq 0) { $json = "[]" }

    $manifestPath = Join-Path $category.FullName "manifest.json"
    [System.IO.File]::WriteAllText($manifestPath, $json, [System.Text.Encoding]::UTF8)

    Write-Host "  [$($category.Name)]  $($files.Count) image(s) -> manifest.json"
}

Write-Host ""
Write-Host "Done. Manifests updated for $($categories.Count) categories."
