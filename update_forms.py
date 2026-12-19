import re

with open('src/pages/CreateId.tsx', 'r') as f:
    content = f.read()

content = content.replace("Create Portfolio ID", "Create ID")

with open('src/pages/CreateId.tsx', 'w') as f:
    f.write(content)

with open('src/pages/Registration.tsx', 'r') as f:
    content = f.read()

content = content.replace("Editing Suite", "Registration")
content = content.replace("Shape your calling card.", "Complete Your Profile")
content = content.replace("digital identity card", "digital ID card")
content = content.replace("Shaping Identity...", "Submitting...")
content = content.replace("Finalize Details", "Submit Registration")

with open('src/pages/Registration.tsx', 'w') as f:
    f.write(content)
