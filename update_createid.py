import re

with open('src/pages/CreateId.tsx', 'r') as f:
    content = f.read()

# Make labels uppercase gold
content = re.sub(r'text-sm font-medium text-gray-700', r'text-xs font-bold tracking-[0.15em] uppercase text-gold', content)

# Input styles
content = re.sub(r'w-full px-4 py-3 border border-dark-border rounded-2xl focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-white bg-dark-bg', r'w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors', content)

# Other input style variant
content = re.sub(r'w-full px-4 py-2 border border-dark-border rounded-2xl focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors text-white', r'w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors', content)
content = re.sub(r'w-full px-4 py-2 pl-10 border border-dark-border rounded-2xl focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors text-white', r'w-full px-4 py-3 pl-10 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors', content)

# Header
content = re.sub(r'<h1 className="text-3xl font-extrabold text-white">Create ID</h1>', r'<h1 className="text-3xl font-serif font-bold text-white">Create Portfolio ID</h1>', content)

with open('src/pages/CreateId.tsx', 'w') as f:
    f.write(content)
