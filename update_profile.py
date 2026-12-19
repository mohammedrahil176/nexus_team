import re

with open('src/pages/Profile.tsx', 'r') as f:
    content = f.read()

# Find the main return
search = "return (\n    <div className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${fontClass}`}>\n      <Link"
replace = """return (
    <div 
      className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${fontClass}`}
      style={member.themeColor ? { '--color-gold': member.themeColor, '--color-gold-hover': member.themeColor } as React.CSSProperties : undefined}
    >
      <Link"""

content = content.replace(search, replace)

# Wait, if `themeColor` is an empty string, it will be falsy, which is good.

with open('src/pages/Profile.tsx', 'w') as f:
    f.write(content)

