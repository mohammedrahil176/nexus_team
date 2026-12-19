import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

content = content.replace('text-2xl font-bold text-white', 'text-2xl font-serif text-white')
content = content.replace('text-lg font-bold text-white', 'text-lg font-serif text-white')
content = content.replace('text-xl font-bold text-white', 'text-xl font-serif text-white')
content = content.replace('text-3xl font-bold text-white', 'text-3xl font-serif text-white')
content = content.replace('font-bold text-white', 'font-serif text-white')
content = content.replace('text-gray-500 mb-8', 'text-gray-400 font-light mb-8')

# Also fix bg-red-100 / bg-green-100 if any, just to look a bit better
content = content.replace('bg-red-100', 'bg-red-900/30')
content = content.replace('text-red-600', 'text-red-400')
content = content.replace('bg-red-50', 'bg-red-900/20')
content = content.replace('text-red-800', 'text-red-300')
content = content.replace('bg-green-100', 'bg-green-900/30')
content = content.replace('text-green-600', 'text-green-400')
content = content.replace('bg-green-50', 'bg-green-900/20')
content = content.replace('text-green-800', 'text-green-300')

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)
