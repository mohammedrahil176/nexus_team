import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

import_settings = "import Settings from './pages/Settings';\n"
if "import Settings" not in content:
    content = content.replace("import Admin from './pages/Admin';", "import Admin from './pages/Admin';\n" + import_settings)

route_settings = '<Route path="/settings" element={<Settings />} />\n'
if "/settings" not in content:
    content = content.replace('<Route path="/admin" element={<Admin />} />', '<Route path="/admin" element={<Admin />} />\n                ' + route_settings)

with open('src/App.tsx', 'w') as f:
    f.write(content)
