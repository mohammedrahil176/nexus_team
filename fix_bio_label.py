import re
with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

content = content.replace('<label className="block text-sm font-medium text-gray-300">Bio</label>', '<label className="block text-sm font-medium text-gray-300">About Information (Bio)</label>')

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)
