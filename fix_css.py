import re

with open('src/index.css', 'r') as f:
    content = f.read()

content = content.replace("--color-dark-border: #333333;", "--color-dark-border: #333333;\n  --color-texture: rgba(255, 255, 255, 0.03);")
content = content.replace("rgba(255, 255, 255, 0.03)", "var(--color-texture)")

with open('src/index.css', 'w') as f:
    f.write(content)

