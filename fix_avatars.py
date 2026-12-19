import re

with open('src/pages/About.tsx', 'r') as f:
    content = f.read()

content = content.replace("bg-gradient-to-br from-blue-400 to-blue-600", "bg-dark-bg")
content = content.replace("bg-gradient-to-br from-purple-400 to-purple-600", "bg-dark-bg")
content = content.replace("text-white text-4xl font-bold", "text-gold text-4xl font-serif")

with open('src/pages/About.tsx', 'w') as f:
    f.write(content)
