import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

# Remove the Settings block from the render
settings_render = """        {/* Settings Form */}
        <div className="lg:col-span-3 mt-12 border-t border-dark-border pt-12">
          <h2 className="text-2xl font-serif text-white mb-6">Site Settings</h2>
          <ThemeSettingsEditor />
          <h2 className="text-2xl font-serif text-white mb-6 mt-12">About Us Information</h2>
          <AboutSettingsEditor />
        </div>"""

content = content.replace(settings_render, '')

# Remove the function definitions
theme_idx = content.find("function ThemeSettingsEditor() {")
if theme_idx != -1:
    content = content[:theme_idx]

# Add a button to go to settings near the top.
# Let's find "Site Administration" header.
header_search = '<h1 className="text-3xl font-serif text-white tracking-tight">Site Administration</h1>'
header_replace = header_search + """
        <Link to="/settings" className="mt-4 sm:mt-0 flex items-center gap-2 bg-dark-surface-2 hover:bg-dark-border text-white px-4 py-2.5 rounded-xl font-medium transition-colors">
          Site & Brand Settings
        </Link>"""

content = content.replace(header_search, header_replace)

# Wait, the header is flex. Let's find the exact header block.
with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)

