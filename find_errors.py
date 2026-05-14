import re

with open('index.html', 'r', encoding='utf-8') as f:
    src = f.read()

m = re.search(r'<script>([\s\S]*?)</script>', src)
script = m.group(1)
script_start_line = src[:m.start(1)].count('\n') + 1

depth = 0
i = 0
last_open = []  # (depth, line)
while i < len(script):
    c = script[i]
    if c in ('"', "'", '`'):
        delim = c
        i += 1
        while i < len(script):
            if script[i] == '\\':
                i += 2
                continue
            if script[i] == delim:
                break
            i += 1
        i += 1
        continue
    if c == '{':
        line = script_start_line + script[:i].count('\n')
        last_open.append((depth, line))
        depth += 1
    elif c == '}':
        depth -= 1
        if last_open:
            last_open.pop()
    i += 1

print(f'Brace balance: {depth} (should be 0)')
if depth != 0 and last_open:
    print(f'Last unclosed brace at line: {last_open[-1][1]}')

    src = f.read()

# Extract script block
block = re.search(r'<script>(.*)</script>', src, re.DOTALL)
if not block:
    print('No script block found')
    exit()
script = block.group(1)
script_html_start = src[:block.start(1)].count('\n') + 1

# Walk line by line, skip comments, find unescaped apostrophes inside single-quoted strings
lines = script.splitlines()
for li, line in enumerate(lines):
    html_line = script_html_start + li
    s = line.strip()
    if not s or s.startswith('//'):
        continue
    # Tokenise: skip double-quoted regions, find single-quoted regions
    i = 0
    while i < len(line):
        ch = line[i]
        if ch == '"':  # skip double-quoted string
            i += 1
            while i < len(line):
                if line[i] == '\\': i += 2; continue
                if line[i] == '"': break
                i += 1
            i += 1
            continue
        if ch == '`':  # skip template literal
            i += 1
            while i < len(line):
                if line[i] == '\\': i += 2; continue
                if line[i] == '`': break
                i += 1
            i += 1
            continue
        if ch == "'":  # single-quoted region
            start = i
            i += 1
            content = ''
            while i < len(line):
                if line[i] == '\\': content += line[i:i+2]; i += 2; continue
                if line[i] == "'": break
                content += line[i]; i += 1
            if i < len(line):
                # Check for apostrophe inside content
                if "'" in content:  # Should not happen after proper escape
                    print(f'html:{html_line}: {s[:100]}')
                i += 1
            else:
                print(f'UNCLOSED QUOTE at html:{html_line}: {s[:100]}')
            continue
        i += 1
print('Scan complete')

