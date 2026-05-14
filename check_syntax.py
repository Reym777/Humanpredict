content = open('index.html', encoding='utf-8').read()
script = content.split('<script>')[1].split('</script>')[0]
lines = script.split('\n')

# Check for lines with unmatched double quotes
import re
problems = []
for i, line in enumerate(lines, 1):
    stripped = line.strip()
    if stripped.startswith('//'):
        continue
    # Count unescaped double quotes
    dq = len(re.findall(r'(?<!\\)"', stripped))
    if dq % 2 != 0:
        problems.append((i, dq, stripped[:100]))

print(f"Lines with odd double-quote count: {len(problems)}")
for i, dq, text in problems[:30]:
    print(f"  Line {i} ({dq} dq): {text}")
