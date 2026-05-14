import re

content = open('index.html', encoding='utf-8').read()
script = content.split('<script>')[1].split('</script>')[0]

# Extract the ZH block
zh_start = script.find('zh: {')
zh_end = script.find('\n        },\n', zh_start)  # end of zh block
zh_block = script[zh_start:zh_end]

lines_before_zh = script[:zh_start].count('\n')
zh_lines = zh_block.split('\n')

print(f"ZH block: {len(zh_lines)} lines starting at script line {lines_before_zh + 1}")

# Find lines with inner double quotes (truly problematic)
for i, line in enumerate(zh_lines):
    stripped = line.strip()
    if not stripped or stripped.startswith('//'):
        continue
    
    # Find colon to separate key from value
    m = re.match(r'^([\w_]+)\s*:\s*"', stripped)
    if not m:
        continue
    
    # Get everything after the opening quote
    key_end = stripped.index('"') + 1
    rest = stripped[key_end:]
    
    # Walk through rest to find matching closing quote (ignore escaped \")
    j = 0
    while j < len(rest):
        if rest[j] == '\\':
            j += 2  # skip escaped char
            continue
        if rest[j] == '"':
            # This is the closing quote - everything after should only be , or whitespace
            after = rest[j+1:].strip().rstrip(',').strip()
            if after:
                # There's more content after closing quote - maybe a second value
                pass
            # Nothing problematic found in this key
            break
        j += 1
    else:
        # Never found closing quote = string is unterminated
        print(f"  ZH line {i+1} (script line {lines_before_zh+i+1}): UNTERMINATED - {stripped[:100]}")

# Also check: search for lines containing ASCII " after a non-escaped position mid-value
# by looking for Chinese chars adjacent to ASCII "
for i, line in enumerate(zh_lines):
    # Look for: chinese char followed by " or " followed by chinese char (mid-string)
    matches = re.findall(r'[\u4e00-\u9fff]"[\u4e00-\u9fff]|"[\u4e00-\u9fff].*"[\u4e00-\u9fff]', line)
    if matches:
        print(f"  ZH line {i+1}: INNER QUOTES - {line.strip()[:120]}")
