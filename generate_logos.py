import os
import subprocess

# Paths
OUTPUT_DIR = "c:/Users/darsh/Downloads/gramin/public/assets/logo"
SRC_ASSETS_DIR = "c:/Users/darsh/Downloads/gramin/src/assets/logo"
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(SRC_ASSETS_DIR, exist_ok=True)

# 1. ICON ONLY SVG (Square 120x120)
ICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
    <linearGradient id="sunGrad" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
    <linearGradient id="fieldGrad1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2E7D32"/>
      <stop offset="100%" stop-color="#1B5E20"/>
    </linearGradient>
    <linearGradient id="fieldGrad2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4CAF50"/>
      <stop offset="100%" stop-color="#2E7D32"/>
    </linearGradient>
  </defs>

  <!-- Outer Circle Ring & Tinted Fill -->
  <circle cx="60" cy="60" r="55" fill="url(#bgGrad)" stroke="#1B5E20" stroke-width="4"/>

  <!-- Top WiFi Signal Arches (Smart Tech/AI) -->
  <circle cx="60" cy="23" r="3.5" fill="#1B5E20"/>
  <path d="M 51 28 A 11 11 0 0 1 69 28" fill="none" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
  <path d="M 43 20 A 21 21 0 0 1 77 20" fill="none" stroke="#1B5E20" stroke-width="3.5" stroke-linecap="round"/>

  <!-- Sunrise & Sun Rays -->
  <g fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round">
    <line x1="60" y1="34" x2="60" y2="30"/>
    <line x1="47" y1="39" x2="43" y2="35"/>
    <line x1="73" y1="39" x2="77" y2="35"/>
    <line x1="40" y1="52" x2="35" y2="52"/>
    <line x1="80" y1="52" x2="85" y2="52"/>
  </g>
  <path d="M 44 54 A 16 16 0 0 1 76 54 Z" fill="url(#sunGrad)"/>

  <!-- Village Houses Silhouette -->
  <!-- Left House -->
  <path d="M 36 57 L 52 44 L 68 57 Z" fill="#1B5E20"/>
  <rect x="40" y="57" width="24" height="15" fill="#FFFFFF" stroke="#1B5E20" stroke-width="2"/>
  <rect x="49" y="62" width="6" height="10" rx="1" fill="#1B5E20"/>
  <rect x="43" y="60" width="4" height="4" rx="0.5" fill="#2E7D32"/>

  <!-- Right House -->
  <path d="M 64 59 L 76 49 L 88 59 Z" fill="#2E7D32"/>
  <rect x="67" y="59" width="18" height="13" fill="#FFFFFF" stroke="#2E7D32" stroke-width="1.5"/>
  <rect x="73" y="64" width="5" height="8" rx="0.5" fill="#2E7D32"/>

  <!-- Layered Fields & Winding Pathway -->
  <path d="M 8 76 C 25 66, 65 68, 112 76 C 107 97, 87 114, 60 114 C 33 114, 13 97, 8 76 Z" fill="url(#fieldGrad1)"/>
  
  <!-- Winding Path -->
  <path d="M 50 71 C 48 80, 68 85, 58 114 L 66 114 C 76 88, 56 78, 56 71 Z" fill="#FFFFFF" opacity="0.95"/>

  <!-- Foreground Field Layer -->
  <path d="M 12 82 C 34 72, 54 84, 96 72 C 104 84, 99 97, 86 107 C 72 113, 44 113, 26 102 Z" fill="url(#fieldGrad2)"/>
  
  <path d="M 20 87 C 35 80, 50 90, 80 81" stroke="#81C784" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M 28 95 C 42 90, 58 97, 85 91" stroke="#81C784" stroke-width="1.5" fill="none" opacity="0.6"/>

  <!-- Sprout Leaves Accent -->
  <g transform="translate(60, 96)">
    <path d="M 0 0 C -12 -5, -18 2, -14 10 C -7 10, -1 5, 0 0 Z" fill="#4CAF50" stroke="#1B5E20" stroke-width="1.2"/>
    <path d="M 0 0 C 12 -5, 18 2, 14 10 C 7 10, 1 5, 0 0 Z" fill="#81C784" stroke="#1B5E20" stroke-width="1.2"/>
    <path d="M 0 0 L 0 12" stroke="#1B5E20" stroke-width="2" stroke-linecap="round"/>
  </g>
</svg>"""

# 2. HORIZONTAL HEADER LOGO (Dark / Primary)
HEADER_HORIZONTAL_DARK_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" width="320" height="64">
  <defs>
    <linearGradient id="bgGradD" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
    <linearGradient id="sunGradD" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
    <linearGradient id="fg1D" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2E7D32"/>
      <stop offset="100%" stop-color="#1B5E20"/>
    </linearGradient>
    <linearGradient id="fg2D" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4CAF50"/>
      <stop offset="100%" stop-color="#2E7D32"/>
    </linearGradient>
  </defs>

  <!-- Left Circular Icon (52x52 at offset x=6, y=6) -->
  <g transform="translate(6, 6) scale(0.4333)">
    <!-- Circle Frame -->
    <circle cx="60" cy="60" r="55" fill="url(#bgGradD)" stroke="#1B5E20" stroke-width="4"/>

    <!-- WiFi Signal -->
    <circle cx="60" cy="23" r="3.5" fill="#1B5E20"/>
    <path d="M 51 28 A 11 11 0 0 1 69 28" fill="none" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
    <path d="M 43 20 A 21 21 0 0 1 77 20" fill="none" stroke="#1B5E20" stroke-width="3.5" stroke-linecap="round"/>

    <!-- Sunrise -->
    <g fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round">
      <line x1="60" y1="34" x2="60" y2="30"/>
      <line x1="47" y1="39" x2="43" y2="35"/>
      <line x1="73" y1="39" x2="77" y2="35"/>
      <line x1="40" y1="52" x2="35" y2="52"/>
      <line x1="80" y1="52" x2="85" y2="52"/>
    </g>
    <path d="M 44 54 A 16 16 0 0 1 76 54 Z" fill="url(#sunGradD)"/>

    <!-- Houses -->
    <path d="M 36 57 L 52 44 L 68 57 Z" fill="#1B5E20"/>
    <rect x="40" y="57" width="24" height="15" fill="#FFFFFF" stroke="#1B5E20" stroke-width="2"/>
    <rect x="49" y="62" width="6" height="10" rx="1" fill="#1B5E20"/>
    <rect x="43" y="60" width="4" height="4" rx="0.5" fill="#2E7D32"/>

    <path d="M 64 59 L 76 49 L 88 59 Z" fill="#2E7D32"/>
    <rect x="67" y="59" width="18" height="13" fill="#FFFFFF" stroke="#2E7D32" stroke-width="1.5"/>
    <rect x="73" y="64" width="5" height="8" rx="0.5" fill="#2E7D32"/>

    <!-- Fields & Path -->
    <path d="M 8 76 C 25 66, 65 68, 112 76 C 107 97, 87 114, 60 114 C 33 114, 13 97, 8 76 Z" fill="url(#fg1D)"/>
    <path d="M 50 71 C 48 80, 68 85, 58 114 L 66 114 C 76 88, 56 78, 56 71 Z" fill="#FFFFFF" opacity="0.95"/>
    <path d="M 12 82 C 34 72, 54 84, 96 72 C 104 84, 99 97, 86 107 C 72 113, 44 113, 26 102 Z" fill="url(#fg2D)"/>

    <!-- Sprout Leaves -->
    <g transform="translate(60, 96)">
      <path d="M 0 0 C -12 -5, -18 2, -14 10 C -7 10, -1 5, 0 0 Z" fill="#4CAF50" stroke="#1B5E20" stroke-width="1.2"/>
      <path d="M 0 0 C 12 -5, 18 2, 14 10 C 7 10, 1 5, 0 0 Z" fill="#81C784" stroke="#1B5E20" stroke-width="1.2"/>
      <path d="M 0 0 L 0 12" stroke="#1B5E20" stroke-width="2" stroke-linecap="round"/>
    </g>
  </g>

  <!-- Typography -->
  <!-- "GRAMIN" - Bold Dark Green -->
  <text x="68" y="35" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="27" letter-spacing="0.5" fill="#1B5E20">GRAMIN</text>
  
  <!-- "SMART GP" - Sleek Leaf Green Sub-headline -->
  <text x="69" y="52" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="11.5" letter-spacing="3.2" fill="#2E7D32">SMART GP</text>

  <!-- Decorative Leaf Accent next to SMART GP -->
  <g transform="translate(162, 43) scale(0.65)">
    <path d="M 0 10 C 2 3, 8 1, 12 4 C 14 8, 10 13, 5 13 C 2 13, 0 10, 0 10 Z" fill="#2E7D32"/>
    <path d="M 0 10 Q 6 7, 12 4" stroke="#81C784" stroke-width="1" fill="none"/>
  </g>
</svg>"""

# 3. COMPACT HEADER LOGO (Single Line Inline Layout)
HEADER_COMPACT_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 48" width="300" height="48">
  <defs>
    <linearGradient id="bgGradC" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
    <linearGradient id="sunGradC" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
    <linearGradient id="fg1C" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2E7D32"/>
      <stop offset="100%" stop-color="#1B5E20"/>
    </linearGradient>
    <linearGradient id="fg2C" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4CAF50"/>
      <stop offset="100%" stop-color="#2E7D32"/>
    </linearGradient>
  </defs>

  <!-- Left Icon (38x38 at offset x=5, y=5) -->
  <g transform="translate(5, 5) scale(0.3166)">
    <circle cx="60" cy="60" r="55" fill="url(#bgGradC)" stroke="#1B5E20" stroke-width="4"/>
    <circle cx="60" cy="23" r="3.5" fill="#1B5E20"/>
    <path d="M 51 28 A 11 11 0 0 1 69 28" fill="none" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
    <path d="M 43 20 A 21 21 0 0 1 77 20" fill="none" stroke="#1B5E20" stroke-width="3.5" stroke-linecap="round"/>

    <g fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round">
      <line x1="60" y1="34" x2="60" y2="30"/>
      <line x1="47" y1="39" x2="43" y2="35"/>
      <line x1="73" y1="39" x2="77" y2="35"/>
      <line x1="40" y1="52" x2="35" y2="52"/>
      <line x1="80" y1="52" x2="85" y2="52"/>
    </g>
    <path d="M 44 54 A 16 16 0 0 1 76 54 Z" fill="url(#sunGradC)"/>

    <path d="M 36 57 L 52 44 L 68 57 Z" fill="#1B5E20"/>
    <rect x="40" y="57" width="24" height="15" fill="#FFFFFF" stroke="#1B5E20" stroke-width="2"/>
    <rect x="49" y="62" width="6" height="10" rx="1" fill="#1B5E20"/>
    <rect x="43" y="60" width="4" height="4" rx="0.5" fill="#2E7D32"/>

    <path d="M 64 59 L 76 49 L 88 59 Z" fill="#2E7D32"/>
    <rect x="67" y="59" width="18" height="13" fill="#FFFFFF" stroke="#2E7D32" stroke-width="1.5"/>
    <rect x="73" y="64" width="5" height="8" rx="0.5" fill="#2E7D32"/>

    <path d="M 8 76 C 25 66, 65 68, 112 76 C 107 97, 87 114, 60 114 C 33 114, 13 97, 8 76 Z" fill="url(#fg1C)"/>
    <path d="M 50 71 C 48 80, 68 85, 58 114 L 66 114 C 76 88, 56 78, 56 71 Z" fill="#FFFFFF" opacity="0.95"/>
    <path d="M 12 82 C 34 72, 54 84, 96 72 C 104 84, 99 97, 86 107 C 72 113, 44 113, 26 102 Z" fill="url(#fg2C)"/>

    <g transform="translate(60, 96)">
      <path d="M 0 0 C -12 -5, -18 2, -14 10 C -7 10, -1 5, 0 0 Z" fill="#4CAF50" stroke="#1B5E20" stroke-width="1.2"/>
      <path d="M 0 0 C 12 -5, 18 2, 14 10 C 7 10, 1 5, 0 0 Z" fill="#81C784" stroke="#1B5E20" stroke-width="1.2"/>
      <path d="M 0 0 L 0 12" stroke="#1B5E20" stroke-width="2" stroke-linecap="round"/>
    </g>
  </g>

  <!-- Typography Inline -->
  <text x="52" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="22" letter-spacing="0.5" fill="#1B5E20">GRAMIN</text>

  <!-- Dot Separator -->
  <circle cx="152" cy="25" r="3" fill="#2E7D32"/>

  <!-- SMART GP Badge Pill -->
  <rect x="164" y="14" width="84" height="22" rx="11" fill="#EBF6EC" stroke="#2E7D32" stroke-width="1"/>
  <text x="206" y="29" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="10.5" letter-spacing="1.5" fill="#1B5E20" text-anchor="middle">SMART GP</text>
</svg>"""

# 4. WHITE VERSION (For Dark Headers / Dark Mode)
HEADER_HORIZONTAL_WHITE_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" width="320" height="64">
  <!-- Left Circular Icon (52x52 at offset x=6, y=6) -->
  <g transform="translate(6, 6) scale(0.4333)">
    <!-- Circle Frame -->
    <circle cx="60" cy="60" r="55" fill="#08482E" stroke="#FFFFFF" stroke-width="4"/>

    <!-- WiFi Signal -->
    <circle cx="60" cy="23" r="3.5" fill="#FFFFFF"/>
    <path d="M 51 28 A 11 11 0 0 1 69 28" fill="none" stroke="#A7F3D0" stroke-width="3" stroke-linecap="round"/>
    <path d="M 43 20 A 21 21 0 0 1 77 20" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>

    <!-- Sunrise -->
    <g fill="none" stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round">
      <line x1="60" y1="34" x2="60" y2="30"/>
      <line x1="47" y1="39" x2="43" y2="35"/>
      <line x1="73" y1="39" x2="77" y2="35"/>
      <line x1="40" y1="52" x2="35" y2="52"/>
      <line x1="80" y1="52" x2="85" y2="52"/>
    </g>
    <path d="M 44 54 A 16 16 0 0 1 76 54 Z" fill="#FDE68A"/>

    <!-- Houses -->
    <path d="M 36 57 L 52 44 L 68 57 Z" fill="#FFFFFF"/>
    <rect x="40" y="57" width="24" height="15" fill="#08482E" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="49" y="62" width="6" height="10" rx="1" fill="#FFFFFF"/>
    <rect x="43" y="60" width="4" height="4" rx="0.5" fill="#A7F3D0"/>

    <path d="M 64 59 L 76 49 L 88 59 Z" fill="#A7F3D0"/>
    <rect x="67" y="59" width="18" height="13" fill="#08482E" stroke="#A7F3D0" stroke-width="1.5"/>
    <rect x="73" y="64" width="5" height="8" rx="0.5" fill="#A7F3D0"/>

    <!-- Fields & Path -->
    <path d="M 8 76 C 25 66, 65 68, 112 76 C 107 97, 87 114, 60 114 C 33 114, 13 97, 8 76 Z" fill="#059669"/>
    <path d="M 50 71 C 48 80, 68 85, 58 114 L 66 114 C 76 88, 56 78, 56 71 Z" fill="#FFFFFF" opacity="0.95"/>
    <path d="M 12 82 C 34 72, 54 84, 96 72 C 104 84, 99 97, 86 107 C 72 113, 44 113, 26 102 Z" fill="#10B981"/>

    <!-- Sprout Leaves -->
    <g transform="translate(60, 96)">
      <path d="M 0 0 C -12 -5, -18 2, -14 10 C -7 10, -1 5, 0 0 Z" fill="#A7F3D0" stroke="#FFFFFF" stroke-width="1.2"/>
      <path d="M 0 0 C 12 -5, 18 2, 14 10 C 7 10, 1 5, 0 0 Z" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.2"/>
      <path d="M 0 0 L 0 12" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    </g>
  </g>

  <!-- Typography White -->
  <text x="68" y="35" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="27" letter-spacing="0.5" fill="#FFFFFF">GRAMIN</text>
  <text x="69" y="52" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="11.5" letter-spacing="3.2" fill="#A7F3D0">SMART GP</text>

  <!-- Leaf Accent -->
  <g transform="translate(162, 43) scale(0.65)">
    <path d="M 0 10 C 2 3, 8 1, 12 4 C 14 8, 10 13, 5 13 C 2 13, 0 10, 0 10 Z" fill="#A7F3D0"/>
    <path d="M 0 10 Q 6 7, 12 4" stroke="#FFFFFF" stroke-width="1" fill="none"/>
  </g>
</svg>"""

# Save SVGs to public/assets/logo/ & src/assets/logo/
files = {
    "gramin-icon.svg": ICON_SVG,
    "gramin-header-logo.svg": HEADER_HORIZONTAL_DARK_SVG,
    "gramin-header-logo-dark.svg": HEADER_HORIZONTAL_DARK_SVG,
    "gramin-header-logo-compact.svg": HEADER_COMPACT_SVG,
    "gramin-header-logo-white.svg": HEADER_HORIZONTAL_WHITE_SVG
}

for filename, content in files.items():
    pub_path = os.path.join(OUTPUT_DIR, filename)
    src_path = os.path.join(SRC_ASSETS_DIR, filename)
    with open(pub_path, "w", encoding="utf-8") as f:
        f.write(content)
    with open(src_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Saved SVG: {pub_path}")

print("All SVG files generated successfully!")
