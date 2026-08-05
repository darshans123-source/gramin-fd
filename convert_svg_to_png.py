import os
import subprocess
import time

OUTPUT_DIR = "c:/Users/darsh/Downloads/gramin/public/assets/logo"
EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"

# HTML runner template for converting SVGs into PNGs
html_content = """<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; background: transparent; }
    .container { display: inline-block; padding: 0; margin: 0; }
  </style>
</head>
<body>
  <div id="target" class="container">
    __SVG_CONTENT__
  </div>
</body>
</html>"""

svg_files = [
    ("gramin-icon.svg", "gramin-icon.png", 120, 120),
    ("gramin-header-logo.svg", "gramin-header-logo.png", 640, 128),
    ("gramin-header-logo-dark.svg", "gramin-header-logo-dark.png", 640, 128),
    ("gramin-header-logo-compact.svg", "gramin-header-logo-compact.png", 600, 96),
    ("gramin-header-logo-white.svg", "gramin-header-logo-white.png", 640, 128)
]

temp_html = os.path.join(OUTPUT_DIR, "temp_render.html")

for svg_file, png_file, width, height in svg_files:
    svg_path = os.path.join(OUTPUT_DIR, svg_file)
    png_path = os.path.join(OUTPUT_DIR, png_file)

    with open(svg_path, "r", encoding="utf-8") as f:
        svg_code = f.read()

    # Wrap in html
    rendered_html = html_content.replace("__SVG_CONTENT__", svg_code)
    with open(temp_html, "w", encoding="utf-8") as f:
        f.write(rendered_html)

    # Use edge headless screenshot
    cmd = [
        EDGE_PATH,
        "--headless",
        "--disable-gpu",
        f"--window-size={width},{height}",
        "--hide-scrollbars",
        f"--screenshot={png_path}",
        f"file:///{temp_html}"
    ]
    subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    print(f"Generated PNG: {png_path}")

if os.path.exists(temp_html):
    os.remove(temp_html)

print("PNG conversion completed!")
