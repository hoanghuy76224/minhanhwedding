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
base_config = (root/'config.js').read_text(encoding='utf-8')
photo_paths = sorted(set(re.findall(r'assets/images/[\w.-]+\.webp', base_config)))
embedded_photos = {path: data_uri(root/path) for path in photo_paths}
core_js = '\n'.join((root/p).read_text(encoding='utf-8') for p in ['assets/js/shared.js','assets/js/cygne.js','assets/js/cloud.js','assets/js/app.js'])
favicon_uri = data_uri(root/'assets/images/cy-swan.webp')

def build_variant(out_rel, title, canonical_url, override_js='', badge=True):
    js = 'const embeddedPhotos=' + json.dumps(embedded_photos) + ';\n' + base_config + '\n' + override_js + '\n' + core_js
    js = js.replace('</script', '<\\/script')
    html = (
        '<!doctype html><html lang="vi"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        f'<title>{title}</title>'
        '<meta name="description" content="03.01.2027 · Trân trọng kính mời">'
        '<meta name="theme-color" content="#D8AEB5">'
        '<meta property="og:type" content="website">'
        f'<meta property="og:title" content="{title}">'
        '<meta property="og:description" content="03.01.2027 · Trân trọng kính mời">'
        '<meta property="og:image" content="https://minhanhwedding.khunglongcon.com/og.jpg?v=3">'
        '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
        f'<meta property="og:url" content="{canonical_url}">'
        f''
        f'<link rel="icon" href="{favicon_uri}">'
        f'<style>{css}</style></head><body><main id="app"></main>'
        '<div id="toast" class="toast" role="status"></div>'
        '<noscript>Vui lòng bật JavaScript để mở thiệp.</noscript>'
        f'<script>{js}</script></body></html>'
    )
    if not badge:
        html = html.replace('<div class="preview-badge" aria-label="Bản xem thử">Bản xem thử</div>', '')
    out_path = root / out_rel
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding='utf-8')
    print(f'Built {out_rel}: {len(html.encode())} bytes')

bride_override = """
window.WEDDING_CONFIG.guestSide = 'gai';
window.WEDDING_CONFIG.giftOn = true;
window.WEDDING_CONFIG.gifts = [{label:'Mừng cưới Nhà gái',bank:'VietinBank',account:'105873282350',holder:'HOANG THI MINH',qrImage:'assets/images/qr-nhagai.webp'}];
window.WEDDING_CONFIG.timeline = [
  {time:'09:00',title:'Lễ Vu Quy'},
  {time:'10:45',title:'Đón khách'},
  {time:'11:15',title:'Khai tiệc'}
];
window.WEDDING_CONFIG.cy.thanks = 'Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi. Minh Anh & Minh Đức cùng hai bên gia đình trân trọng cảm ơn và hân hạnh đón tiếp!';
"""

build_variant('index.html', 'Thiệp Cưới Minh Đức &amp; Minh Anh', 'https://minhanhwedding.khunglongcon.com/')
build_variant('nhatrai/index.html', 'Thiệp Cưới Minh Đức &amp; Minh Anh', 'https://minhanhwedding.khunglongcon.com/nhatrai', badge=False)
bride_override += "embeddedPhotos['assets/images/qr-nhagai.webp']=" + json.dumps(data_uri(root/'assets/images/qr-nhagai.webp')) + ";\n"

build_variant('nhagai/index.html', 'Thiệp Cưới Minh Anh &amp; Minh Đức', 'https://minhanhwedding.khunglongcon.com/nhagai', bride_override)

manifest=[]
for p in sorted((root/'assets').rglob('*')):
    if p.is_file() and p.suffix in ['.webp','.ttf']:
        manifest.append({'path':p.relative_to(root).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
(root/'assets/manifest.json').write_text(json.dumps({'assets':manifest},ensure_ascii=False,indent=2),encoding='utf-8')
