import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

# Add link to Settings
old_header = """        <div className="flex items-center gap-3 flex-wrap">
          <button 
            onClick={exportToSheets}"""

new_header = """        <div className="flex items-center gap-3 flex-wrap">
          <Link to="/settings" className="flex items-center gap-2 bg-dark-surface-2 hover:bg-dark-border text-white px-4 py-2.5 rounded-xl font-medium transition-colors">
            Site Settings
          </Link>
          <button 
            onClick={exportToSheets}"""

content = content.replace(old_header, new_header)

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)
