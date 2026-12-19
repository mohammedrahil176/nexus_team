with open('src/index.css', 'r') as f:
    content = f.read()

content = content.replace(
    "--color-dark-border: #333333;",
    "--color-dark-border: #333333;\n  --color-text-main: #f5f5f5;"
)
content = content.replace("color: #f5f5f5;", "color: var(--color-text-main);")

with open('src/index.css', 'w') as f:
    f.write(content)

with open('src/ThemeProvider.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    "if (data.texture) root.style.setProperty('--color-texture', data.texture);",
    "if (data.texture) root.style.setProperty('--color-texture', data.texture);\n          if (data.textColor) root.style.setProperty('--color-text-main', data.textColor);"
)

with open('src/ThemeProvider.tsx', 'w') as f:
    f.write(content)

with open('src/pages/Settings.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    "texture: 'rgba(255, 255, 255, 0.03)'",
    "texture: 'rgba(255, 255, 255, 0.03)',\n    textColor: '#f5f5f5'"
)

content = content.replace(
    "document.documentElement.style.setProperty('--color-texture', data.texture);",
    "document.documentElement.style.setProperty('--color-texture', data.texture);\n      document.documentElement.style.setProperty('--color-text-main', data.textColor);"
)

new_block = """        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Text Color</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.textColor?.length === 7 ? data.textColor : '#f5f5f5'} onChange={e => setData({...data, textColor: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.textColor || ''} onChange={e => setData({...data, textColor: e.target.value})} placeholder="e.g. #f5f5f5" className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end">"""

content = content.replace("</div>\n      <div className=\"mt-6 flex justify-end\">", new_block)

with open('src/pages/Settings.tsx', 'w') as f:
    f.write(content)
