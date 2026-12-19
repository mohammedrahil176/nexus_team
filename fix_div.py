import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

bad_string = """                      </select>
                    </div>
                    </div>"""

good_string = """                      </select>
                    </div>"""

content = content.replace(bad_string, good_string)

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)

