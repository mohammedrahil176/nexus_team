import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

content = content.replace("import { AuthProvider } from './AuthContext';", "import { AuthProvider } from './AuthContext';\nimport { ThemeProvider } from './ThemeProvider';")
content = content.replace("<AuthProvider>", "<AuthProvider>\n      <ThemeProvider>")
content = content.replace("</AuthProvider>", "</ThemeProvider>\n    </AuthProvider>")

with open('src/App.tsx', 'w') as f:
    f.write(content)
