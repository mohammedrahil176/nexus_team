import re

with open('src/pages/Settings.tsx', 'r') as f:
    content = f.read()

# Add texture to initial state
content = content.replace(
    "darkBorder: '#333333'",
    "darkBorder: '#333333',\n    texture: 'rgba(255, 255, 255, 0.03)'"
)

# Add to handleSave DOM logic
content = content.replace(
    "document.documentElement.style.setProperty('--color-dark-border', data.darkBorder);",
    "document.documentElement.style.setProperty('--color-dark-border', data.darkBorder);\n      document.documentElement.style.setProperty('--color-texture', data.texture);"
)

# Add input field for texture
new_input = """        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Texture / Grid Color</label>
          <div className="flex items-center gap-3">
            <input type="text" value={data.texture || ''} onChange={e => setData({...data, texture: e.target.value})} placeholder="e.g. rgba(255, 255, 255, 0.03)" className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
          <p className="text-xs text-gray-500 mt-1">Supports rgba, hex, etc. (e.g., rgba(255, 255, 255, 0.05))</p>
        </div>
      </div>"""

content = content.replace("</div>\n      <div className=\"mt-6 flex justify-end\">", new_input + "\n      <div className=\"mt-6 flex justify-end\">")

with open('src/pages/Settings.tsx', 'w') as f:
    f.write(content)
