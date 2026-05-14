content = open('index.html', encoding='utf-8').read()
script = content.split('<script>')[1].split('</script>')[0]
lines = script.split('\n')

# Find lines that look like JS object properties (key: "value") but lack a trailing comma
# and are NOT the last property before a closing brace
import re

problems = []
for i in range(len(lines) - 1):
    line = lines[i]
    stripped = line.strip()
    next_stripped = lines[i+1].strip() if i+1 < len(lines) else ''
    
    # Skip comments, blank lines, closing braces/brackets
    if not stripped or stripped.startswith('//') or stripped.startswith('/*') or stripped.startswith('*'):
        continue
    
    # Line looks like an object property value (ends with a string) without comma
    # Pattern: key: "..." or 'key': '...' without trailing comma
    if re.match(r'^[\w_]+\s*:\s*["\']', stripped) or re.match(r'^["\'][\w_]+["\']\s*:\s*["\']', stripped):
        # Value should end with ", or ",  or ], or },  not just " or '
        if re.search(r'["\']$', stripped):  # ends with quote but no comma
            # Check if next line starts a new property (not }, ], or empty)
            if re.match(r'^[\w_"\'\[]', next_stripped):
                problems.append((i+1, stripped[:100], next_stripped[:60]))

print(f"Potential missing commas: {len(problems)}")
for lineno, text, nxt in problems[:30]:
    print(f"  Script line {lineno}: {text}")
    print(f"    Next: {nxt}")
    print()
