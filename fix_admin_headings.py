import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

content = content.replace('<h3 className="text-lg font-serif text-white mb-4 pb-2 border-b">Founder Information (Left Card)</h3>', '<h3 className="text-xl font-serif text-gold mb-6 border-b border-dark-border pb-3">Founder Profile (Left Card)</h3>')
content = content.replace('<h3 className="text-lg font-serif text-white mb-4 pb-2 border-b">CEO Information (Right Card)</h3>', '<h3 className="text-xl font-serif text-gold mb-6 border-b border-dark-border pb-3">CEO Profile (Right Card)</h3>')

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)
