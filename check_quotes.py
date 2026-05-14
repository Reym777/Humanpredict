import re

content = open('index.html', encoding='utf-8').read()

# Extract the zh block (between zh: { and the next top-level language key or end)
# Find script tag
script = content.split('<script>')[1].split('</script>')[0]
lines = script.split('\n')

# Find lines in i18n where value string contains unescaped double quotes internally
# Pattern: key: "...stuff with "quoted" stuff..."
problems = []
for i, line in enumerate(lines, 1):
    stripped = line.strip()
    if stripped.startswith('//') or not stripped:
        continue
    # Match key: "value" pattern
    m = re.match(r'^[\w_]+\s*:\s*"(.*)"[,]?$', stripped)
    if m:
        inner = m.group(1)
        # Check for unescaped double quotes in the inner content
        # Look for " not preceded by backslash
        inner_dq = re.findall(r'(?<!\\)"', inner)
        if inner_dq:
            problems.append((i, stripped[:120]))

print(f"Lines with unescaped inner double quotes: {len(problems)}")
for lineno, text in problems:
    print(f"  Script line {lineno}: {text}")
