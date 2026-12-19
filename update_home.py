import re

with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

# Header replacements
content = content.replace("Your Signature, Refined", "Nexus Team")
content = content.replace("Digital identity, in its finest form.", "Meet Our Team")
content = content.replace("A considered practice built around clear ideas, crafted details, and enduring visual character.", "We are a group of passionate individuals working together to build amazing products and solve complex problems.")

# Card replacements
content = content.replace("Sterling Studio", "Nexus Team")
content = content.replace("Private Member", "Team Member")

# Empty state replacements
content = content.replace("No portfolio members added yet.", "No team members added yet.")

with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)
