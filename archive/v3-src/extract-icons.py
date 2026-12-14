import re,sys
lines=open(sys.argv[1],encoding='utf-8').read().split('\n')
idx={}
for i,l in enumerate(lines):
    m=re.match(r'  const (\w+) = (.*)$',l)
    if m: idx[m.group(1)]=i
out=[]
for n in sys.argv[2:]:
    if n not in idx: print('MISSING',n,file=sys.stderr);continue
    i=idx[n];body=lines[i]
    if not body.rstrip().endswith(';'):
        j=i+1
        while not lines[j].startswith('  ];'): body+=lines[j];j+=1
    inner=''
    body=re.sub(r'\s+',' ',body)
    for tag,attrs in re.findall(r'\[\s*"(path|circle|rect|line|polyline|polygon|ellipse)",\s*(\{[^}]*\})\s*\]',body):
        a=re.findall(r'(\w+):\s*"([^"]*)"',attrs)
        inner+='<'+tag+''.join(f' {k}="{v}"' for k,v in a)+'/>'
    kebab=re.sub(r'(?<=[a-z0-9])(?=[A-Z])|(?<=[a-z])(?=[0-9])','-',n).lower()
    out.append(f'<symbol id="i-{kebab}" viewBox="0 0 24 24">{inner}</symbol>')
print(''.join(out))
