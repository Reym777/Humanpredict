import re

content = open('index.html', encoding='utf-8').read()
script = content.split('<script>')[1].split('</script>')[0]
lines = script.split('\n')

# Find lines where a SINGLE key: "value" has inner double quotes
# Only match lines with EXACTLY one key: "value" (not multiple on one line)
problems = []
for i, line in enumerate(lines, 1):
    stripped = line.strip()
    if not stripped or stripped.startswith('//') or stripped.startswith('*'):
        continue
    
    # Match single key: "value" (nothing else on the line except optional comma)
    m = re.match(r'^([\w_]+)\s*:\s*"(.+)"[,]?\s*$', stripped)
    if not m:
        continue
    
    key = m.group(1)
    inner = m.group(2)
    
    # Remove escaped quotes
    inner_clean = re.sub(r'\\"', '', inner)
    # Remove HTML attributes with escaped quotes like class=\"...\"
    inner_clean = re.sub(r'\\\"', '', inner_clean)
    
    if '"' in inner_clean:
        problems.append((i, key, stripped[:120]))

print(f"Real inner double-quote problems: {len(problems)}")
for lineno, key, text in problems:
    print(f"  Line {lineno} [{key}]: {text}")
