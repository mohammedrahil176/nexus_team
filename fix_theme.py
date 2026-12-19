import re

with open('src/ThemeProvider.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    "if (data.darkBorder) root.style.setProperty('--color-dark-border', data.darkBorder);",
    "if (data.darkBorder) root.style.setProperty('--color-dark-border', data.darkBorder);\n          if (data.texture) root.style.setProperty('--color-texture', data.texture);"
)

with open('src/ThemeProvider.tsx', 'w') as f:
    f.write(content)
