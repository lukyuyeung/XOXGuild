"""Bundle the staged race page, including all signup artwork, into one request."""
import base64, re, sys, json
from pathlib import Path

folder = Path(sys.argv[1])
src = (folder / 'race.html').read_text()
def asset(name):
    ext = name.split('.')[-1]
    return "data:image/"+ext+";base64,"+base64.b64encode((folder/name).read_bytes()).decode()

def css(m):
    return "<style>"+(folder/m[1]).read_text()+"</style>"

src = re.sub(r'<link rel="stylesheet" href="([^"?]+)(?:\?[^"]+)?"\s*/?>',css,src)
scripts=[]
def collect(m):
    scripts.append((folder/m[1]).read_text())
    return ''
src = re.sub(r'<script (?:defer )?src="([^"?]+)(?:\?[^"]+)?"></script>',collect,src)
images = {p.name:asset(p.name) for p in folder.glob('fast-*.webp') if p.name not in ('fast-reward-1.webp','fast-gift-0.webp')}
src = src.replace('href="xox.png"','href="'+asset('xox.png')+'"')
src = src.replace('src="fast-logo.webp"', 'src="'+images['fast-logo.webp']+'"')
code = '<script>const embeddedPoster='+json.dumps(images)+'</script>'
for js in scripts:
    if "function guest()" in js:
        js="const posterAsset = path => embeddedPoster[path] || path;\n"+js
        for name in ['fast-logo.webp','fast-tree.webp','fast-gift-${i}.webp','fast-perk-${i}.webp']:
            js=js.replace('src="'+name+'"','src="${posterAsset(`'+name+'`)}"')
    code+='<script>'+js.replace('</script>',r'<\/script>')+'\n</script>'
src=src.replace('</body>',code+'</body>')
(folder/'race.html').write_text(re.sub(r"[ \t]+$", "", src, flags=re.M))
