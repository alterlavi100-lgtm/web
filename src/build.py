import re,subprocess,os,shutil
S='/home/claude/site';O='/home/claude/out';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
h=open(S+'/index.html').read()
css=re.findall(r'<link rel="stylesheet" href="([^"]+)">',h);js=re.findall(r'<script src="([^"]+)"></script>',h)
js=[j for j in js if 'lenis' not in j]
open(O+'/a.css','w').write('\n'.join(open(f'{S}/{c}').read() for c in css));open(O+'/a.js','w').write(';\n'.join(open(f'{S}/{j}').read() for j in js))
E='/home/claude/fnt/node_modules/.bin/esbuild'
subprocess.run([E,O+'/a.css','--minify','--outfile='+O+'/all.css'],check=True)
subprocess.run([E,O+'/a.js','--minify-whitespace','--minify-syntax','--charset=utf8','--outfile='+O+'/all.js'],check=True)
os.remove(O+'/a.css');os.remove(O+'/a.js')
h=re.sub(r'(<link rel="stylesheet" href="[^"]+">)+','<link rel="stylesheet" href="all.css"><link rel="preload" href="all.js" as="script">',h,1)
h=re.sub(r'(<script src="[^"]+"></script>\s*)+','<script src="all.js"></script>\n',h,1)
open(O+'/index.html','w').write(h)
for d in os.listdir(S):
    if d not in('index.html','old') and not d.endswith(('.css','.js')): os.symlink(f'{S}/{d}',f'{O}/{d}')
print({f:os.path.getsize(O+'/'+f)//1000 for f in('all.css','all.js','index.html')},css,js)
