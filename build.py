"""Build the single-file invitation from its editable source and local assets."""
from pathlib import Path
import base64,re,json,hashlib
from PIL import Image,ImageDraw,ImageFont,ImageOps

root=Path(__file__).resolve().parent
def data_uri(p):
    mime={'.webp':'image/webp','.jpg':'image/jpeg','.ttf':'font/ttf'}[p.suffix]
    return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode()
def embed_css(p):
    s=p.read_text(encoding='utf-8')
    def sub(m):
        u=m.group(1).strip('"\' ')
        if u.startswith(('data:','https:','#')):return m.group(0)
        return 'url("'+data_uri((p.parent/u).resolve())+'")'
    return re.sub(r'url\(([^)]+)\)',sub,s)

# Social preview (1200x630) uses the landscape couple photo (bride & groom at sunset).
og_src = root/'raw_photos/DNG_0608.JPG'
if not og_src.exists():
    og_src = root/'assets/images/photo-01.webp'
og_img = ImageOps.exif_transpose(Image.open(og_src)).convert('RGB')
og_img = ImageOps.fit(og_img, (1200, 630), method=Image.Resampling.LANCZOS, centering=(0.5, 0.42))
og_img.save(root/'og.jpg', quality=90, optimize=True)

css='\n'.join(embed_css(root/'assets/css'/f) for f in ['fonts.css','base.css','cygne.css','personal.css'])
js='\n'.join((root/p).read_text(encoding='utf-8') for p in ['config.js','assets/js/shared.js','assets/js/cygne.js','assets/js/cloud.js','assets/js/app.js'])
# Resolve the configured wedding photos inside the standalone invitation.
config = (root/'config.js').read_text(encoding='utf-8')
photo_paths = sorted(set(re.findall(r'assets/images/[\w.-]+\.webp', config)))
embedded_photos = {path: data_uri(root/path) for path in photo_paths}
js = 'const embeddedPhotos=' + json.dumps(embedded_photos) + ';\n' + js
js=js.replace('</script','<\\/script')
html='''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Thiệp Cưới Minh Đức &amp; Minh Anh</title><meta name="description" content="03.01.2027 · Trân trọng kính mời"><meta name="theme-color" content="#8FAAC4"><meta property="og:type" content="website"><meta property="og:title" content="Thiệp Cưới Minh Đức &amp; Minh Anh"><meta property="og:description" content="03.01.2027 · Trân trọng kính mời"><meta property="og:image" content="https://minhanhwedding.khunglongcon.com/og.jpg?v=2"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="https://minhanhwedding.khunglongcon.com/"><link rel="canonical" href="https://minhanhwedding.khunglongcon.com/"><link rel="icon" href="'''+data_uri(root/'assets/images/cy-swan.webp')+'''">
<style>'''+css+'''</style></head><body><main id="app"></main><div id="toast" class="toast" role="status"></div><noscript>Vui lòng bật JavaScript để mở thiệp.</noscript><script>'''+js+'''</script></body></html>'''
# Publish metadata using the custom wedding domain.
(root/'index.html').write_text(html,encoding='utf-8')
manifest=[]
for p in sorted((root/'assets').rglob('*')):
    if p.is_file() and p.suffix in ['.webp','.ttf']:
        manifest.append({'path':p.relative_to(root).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
(root/'assets/manifest.json').write_text(json.dumps({'assets':manifest},ensure_ascii=False,indent=2),encoding='utf-8')
print('Built index.html:',len(html.encode()),'bytes; embedded images and fonts.')
