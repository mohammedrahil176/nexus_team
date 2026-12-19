import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

content = content.replace('hover:bg-gray-200', 'hover:bg-dark-border')
content = content.replace('disabled:bg-gray-400', 'disabled:bg-dark-surface-2')
content = content.replace('border border-gray-300 rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-colors', 'w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors')

# There might be standard inputs in Admin.tsx:
content = re.sub(r'px-4 py-2 border border-dark-border rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-colors', 'px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors', content)

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)
