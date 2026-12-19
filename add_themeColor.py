import re

with open('src/types.ts', 'r') as f:
    content = f.read()
if 'themeColor?: string;' not in content:
    content = content.replace('fontFamily?: string;', 'fontFamily?: string;\n  themeColor?: string;')
    with open('src/types.ts', 'w') as f:
        f.write(content)

with open('src/db/schema.ts', 'r') as f:
    content = f.read()
if "themeColor: text('themeColor').default('')," not in content:
    content = content.replace("fontFamily: text('fontFamily').default('sans'),", "fontFamily: text('fontFamily').default('sans'),\n  themeColor: text('themeColor').default(''),")
    with open('src/db/schema.ts', 'w') as f:
        f.write(content)

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

# Add themeColor to emptyMember
content = content.replace("fontFamily: 'sans',", "fontFamily: 'sans',\n  themeColor: '',")

# Add themeColor input in the form, right after fontFamily
color_input = """                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">ID Accent Color (Optional)</label>
                      <div className="flex items-center gap-3">
                        <input 
                          type="color" 
                          value={formData.themeColor || '#c8a97e'} 
                          onChange={e => setFormData({...formData, themeColor: e.target.value})}
                          className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" 
                        />
                        <input 
                          type="text" 
                          placeholder="e.g. #c8a97e"
                          value={formData.themeColor || ''} 
                          onChange={e => setFormData({...formData, themeColor: e.target.value})}
                          className="w-full px-4 py-2 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" 
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Leave empty to use the global site gold color.</p>
                    </div>
"""
if "ID Accent Color" not in content:
    # find where fontFamily is
    font_block = """                      </select>
                    </div>"""
    idx = content.find(font_block)
    if idx != -1:
        content = content[:idx + len(font_block)] + "\n" + color_input + content[idx + len(font_block):]
        with open('src/pages/Admin.tsx', 'w') as f:
            f.write(content)
