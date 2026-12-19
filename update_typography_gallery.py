import re

with open('src/pages/Gallery.tsx', 'r') as f:
    content = f.read()

content = content.replace("text-4xl font-extrabold text-white tracking-tight", "text-4xl md:text-5xl font-serif text-white tracking-tight")
content = content.replace("bg-blue-100", "bg-dark-surface-2")
content = content.replace("text-2xl font-bold text-white", "text-2xl font-serif text-white")

with open('src/pages/Gallery.tsx', 'w') as f:
    f.write(content)
