import re

with open('src/pages/Settings.tsx', 'r') as f:
    content = f.read()

old_block = """        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Texture / Grid Color</label>
          <div className="flex items-center gap-3">
            <input type="text" value={data.texture || ''} onChange={e => setData({...data, texture: e.target.value})} placeholder="e.g. rgba(255, 255, 255, 0.03)" className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
          <p className="text-xs text-gray-500 mt-1">Supports rgba, hex, etc. (e.g., rgba(255, 255, 255, 0.05))</p>
        </div>"""

new_block = """        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Texture / Grid Color</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.texture?.length === 7 ? data.texture : '#ffffff'} onChange={e => setData({...data, texture: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.texture || ''} onChange={e => setData({...data, texture: e.target.value})} placeholder="e.g. #ffffff" className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>"""

content = content.replace(old_block, new_block)

with open('src/pages/Settings.tsx', 'w') as f:
    f.write(content)

