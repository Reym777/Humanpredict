content = open('index.html', encoding='utf-8').read()
script = content.split('<script>')[1].split('</script>')[0]
opens = script.count('{')
closes = script.count('}')
print('JS braces: %d/%d - %s' % (opens, closes, 'OK' if opens==closes else 'MISMATCH'))

import re
has_html = bool(re.search('data-i18n="synthesis_title"', content))
print('HTML synthesis card data-i18n: %s' % has_html)

count_synth = len(re.findall(r'synthesis_title:', script))
print('synthesis_title keys in script: %d (expect 7)' % count_synth)

count_work_col_neutral = len(re.findall(r'work_col_neutral', script))
print('work_col_neutral keys in script: %d (expect 8+ including generator call)' % count_work_col_neutral)

count_prem_warn = len(re.findall(r'prem_warn_period_h', script))
print('prem_warn_period_h keys in script: %d (expect 8+ incl all langs)' % count_prem_warn)

# Ensure no hardcoded French in generator functions
gen_section = script.split('function generateWorkPrediction')[1]
bad_fr = re.findall(r'(?:Votre sommeil perturb|sante mentale|dependance signal|horizon d.cennal|Votre situation financi.re dans 10|Carri.re\s*:|Relations\s*:|Cette paix int)', gen_section)
if bad_fr:
    print('REMAINING HARDCODED FR:', bad_fr)
else:
    print('Generator functions: fully translated - no hardcoded French')
