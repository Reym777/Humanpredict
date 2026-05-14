import re

content = open('index.html', encoding='utf-8').read()
script = content.split('<script>')[1].split('</script>')[0]
lines = script.split('\n')

# Find lines where a JS double-quoted string value contains unescaped inner double quotes
# Strategy: parse each line as a single key: "value" pair and check for inner dq
problems = []
for i, line in enumerate(lines, 1):
    stripped = line.strip()
    if stripped.startswith('//') or not stripped:
        continue
    
    # Only lines that start with a single key (no comma before value)
    m = re.match(r'^([\w_]+)\s*:\s*"(.*)"[,]?\s*$', stripped)
    if not m:
        continue
    
    inner = m.group(2)
    # Check for unescaped double quotes in inner content
    # Remove escaped ones first
    inner_no_escaped = inner.replace('\\"', '')
    if '"' in inner_no_escaped:
        problems.append((i, stripped[:120]))

print(f"Real unescaped inner double quotes: {len(problems)}")
for lineno, text in problems:
    print(f"  Script line {lineno}: {text}")
