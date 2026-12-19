import re

# Update About.tsx
with open('src/pages/About.tsx', 'r') as f:
    content = f.read()

content = content.replace("bg-white", "bg-dark-surface")
content = content.replace("border-gray-200", "border-dark-border")
content = content.replace("border-white", "border-gold")
content = content.replace("bg-blue-100", "bg-dark-bg")
content = content.replace("bg-blue-50", "bg-dark-surface-2")
content = content.replace("text-blue-700", "text-gold")
content = content.replace("bg-purple-100", "bg-dark-bg")
content = content.replace("bg-purple-50", "bg-dark-surface-2")
content = content.replace("text-purple-700", "text-gold")
content = content.replace("text-gray-900", "text-white")
content = content.replace("text-gray-600", "text-gray-400")
content = content.replace("text-gray-500", "text-gray-400")
content = content.replace("text-4xl font-extrabold text-white tracking-tight", "text-4xl md:text-5xl font-serif text-white tracking-tight")
content = content.replace("text-2xl font-bold text-white", "text-2xl font-serif text-white")

with open('src/pages/About.tsx', 'w') as f:
    f.write(content)

# Update Contact.tsx
with open('src/pages/Contact.tsx', 'r') as f:
    content = f.read()

content = content.replace("bg-white", "bg-dark-surface")
content = content.replace("bg-gray-50", "bg-dark-surface-2")
content = content.replace("border-gray-200", "border-dark-border")
content = content.replace("border-gray-100", "border-dark-border")
content = content.replace("text-gray-900", "text-white")
content = content.replace("text-gray-600", "text-gray-400")
content = content.replace("text-gray-500", "text-gray-400")

content = content.replace("bg-blue-50", "bg-dark-bg")
content = content.replace("text-blue-600", "text-gold")
content = content.replace("hover:text-blue-600", "hover:text-gold")

content = content.replace("bg-green-50", "bg-dark-bg")
content = content.replace("text-green-600", "text-gold")

content = content.replace("bg-gray-900 text-white", "bg-white text-black")
content = content.replace("hover:bg-gray-800", "hover:bg-gray-200")

content = content.replace("text-4xl font-extrabold text-white tracking-tight", "text-4xl md:text-5xl font-serif text-white tracking-tight")
content = content.replace("text-2xl font-bold text-white", "text-2xl font-serif text-white")
content = content.replace("text-xl font-bold text-white", "text-xl font-serif text-white")

with open('src/pages/Contact.tsx', 'w') as f:
    f.write(content)

