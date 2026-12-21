"""Local, review-gated Real-ESRGAN processing. Never publishes candidates automatically.

Usage: python scripts/enhance-assets.py prepare|run|compare
Requires Pillow, numpy, and the official portable NCNN Vulkan release in qa/super-resolution.
Originals, models and full-size comparisons stay in ignored qa/enhanced.
"""
from pathlib import Path
import hashlib
import json
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
WORK = ROOT / 'qa/enhanced'
SOURCE = ROOT / 'qa/source-upgrade'
LANCZOS = Image.Resampling.LANCZOS

def save_json(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding='utf-8')

def prepare():
    jobs = []
    def add(target, source, kind='photo'):
        target = 'images/' + target
        source = Path(source)
        im = Image.open(source)
        if max(im.size) >= 2048 and kind == 'photo':
            return
        key = target.replace('/', '__').rsplit('.', 1)[0]
        frozen=WORK/'sources'/(key+source.suffix)
        if not frozen.exists(): frozen.write_bytes(source.read_bytes())
        job = dict(key=key, target=target, source=str(frozen), kind=kind,
                   source_size=list(im.size), source_sha256=hashlib.sha256(source.read_bytes()).hexdigest())
        jobs.append(job)
        (WORK / 'originals' / target).parent.mkdir(parents=True, exist_ok=True)
        original = WORK / 'originals' / target
        if not original.exists():
            original.write_bytes((PUBLIC / target).read_bytes())
        # The network only sees RGB; original alpha is restored after processing.
        im.convert('RGB').save(WORK / 'input' / (key + '.png'))
    for d in ['input', 'raw', 'candidates', 'comparisons', 'originals', 'sources']:
        (WORK / d).mkdir(parents=True, exist_ok=True)
    for dest, src in [('about-us','about'),('access-installation','access'),('home-automation','home-automation'),('security-system','security'),('solar-equipment','solar')]:
        add('company/'+dest+'.webp', SOURCE/(src+'-original.jpg'))
    for x in json.loads((SOURCE/'results.json').read_text(encoding='utf-8')):
        add('projects/'+Path(x['file']).stem+'.webp', SOURCE/x['file'])
    for dest, match in json.loads((SOURCE/'generated-matches.json').read_text(encoding='utf-8')).items():
        add('services/'+dest, match[1], 'illustration')
    add('camera-entrance.webp',PUBLIC/'images/camera-entrance.png','illustration')
    add('source/installation-video.webp', PUBLIC/'images/source/installation-video.webp')
    for i in range(1,9):
        add(f'clients/client-{i}.webp',PUBLIC/f'images/clients/client-{i}.png','logo')
    for name in ['cp-plus-official-transparent.png','hiview-official.png']:
        add('partners/'+name,PUBLIC/'images/partners'/name,'logo')
    add('aits-logo-review.webp',PUBLIC/'images/aits-logo-transparent.png','logo')
    save_json(WORK/'manifest.json',jobs)
    print(f'{len(jobs)} candidates prepared',flush=True)

def candidate(job):
    src=Image.open(job['source']).convert('RGBA')
    size=tuple(round(v*2048/max(src.size)) for v in src.size)
    base=src.convert('RGB').resize(size,LANCZOS)
    sr=Image.open(WORK/'raw'/(job['key']+'.png')).convert('RGB').resize(size,LANCZOS)
    # Retain original texture and reduce the network's tendency to over-smooth.
    strength=0.55 if job['kind']=='photo' or '/services/' in job['target'] else 0.75
    if job['kind']=='logo': strength=0.30
    result=Image.blend(base,sr,strength)
    if job['target']=='images/company/about-us.webp':
        # Protect the small documentary faces from neural reconstruction entirely.
        mask=Image.new('L',src.size,0)
        draw=ImageDraw.Draw(mask)
        for box in [(63,15,143,130),(165,14,243,123),(455,20,542,150),(550,10,637,140),(70,300,130,370)]:
            draw.ellipse(box,fill=255)
        mask=mask.filter(ImageFilter.GaussianBlur(6)).resize(size,LANCZOS)
        faithful=base.filter(ImageFilter.UnsharpMask(radius=1.1,percent=65,threshold=3))
        result=Image.composite(faithful,result,mask)
    protected_faces={
        'images/projects/home-soi44-2.webp':[(.29,.43,.51,.68)],
        'images/projects/school-classroom-1.webp':[(.68,.36,.79,.49),(.82,.36,.92,.49)],
        'images/projects/building-lopburi-2.webp':[(.47,.08,.55,.19),(.37,.34,.43,.42)],
        'images/projects/industrial-factory-2.webp':[(.10,.59,.15,.66)],
        'images/source/installation-video.webp':[(.26,.03,.45,.55)],
    }
    if job['target'] in protected_faces:
        mask=Image.new('L',src.size,0)
        draw=ImageDraw.Draw(mask)
        for x1,y1,x2,y2 in protected_faces[job['target']]:
            draw.ellipse((int(x1*src.width),int(y1*src.height),int(x2*src.width),int(y2*src.height)),fill=255)
        mask=mask.filter(ImageFilter.GaussianBlur(6)).resize(size,LANCZOS)
        result=Image.composite(base.filter(ImageFilter.UnsharpMask(radius=1.1,percent=65,threshold=3)),result,mask)
    if job['target']=='images/services/cctv-rental.webp':
        # The model can turn the egg-crate foam into cubes: preserve the source texture.
        mask=Image.new('L',src.size,0)
        ImageDraw.Draw(mask).rectangle((int(.16*src.width),int(.30*src.height),int(.57*src.width),int(.63*src.height)),fill=255)
        mask=mask.filter(ImageFilter.GaussianBlur(8)).resize(size,LANCZOS)
        result=Image.composite(base.filter(ImageFilter.UnsharpMask(radius=.8,percent=45,threshold=3)),result,mask)
    if job['target']=='images/services/smart-home.webp':
        # Retain the original matte wall grain; the model introduces tonal patches here.
        mask=Image.new('L',src.size,0)
        draw=ImageDraw.Draw(mask)
        for x1,y1,x2,y2 in [(.26,0,.86,.20),(.26,.74,.86,1),(.26,.20,.32,.74),(.79,.20,.86,.74)]:
            draw.rectangle((int(x1*src.width),int(y1*src.height),int(x2*src.width),int(y2*src.height)),fill=255)
        mask=mask.filter(ImageFilter.GaussianBlur(8)).resize(size,LANCZOS)
        result=Image.composite(base.filter(ImageFilter.UnsharpMask(radius=.8,percent=45,threshold=3)),result,mask)
    if job['kind']=='logo':
        result.putalpha(src.getchannel('A').resize(size,LANCZOS).filter(ImageFilter.UnsharpMask(radius=.75,percent=45,threshold=2)))
    dest=WORK/'candidates'/job['target']
    dest.parent.mkdir(parents=True,exist_ok=True)
    if dest.suffix=='.webp':
        result.save(dest,lossless=job['kind']=='logo',quality=90,method=6)
    else: result.save(dest,optimize=True)
    job['output_size']=list(size)
    job['output_bytes']=dest.stat().st_size
    job['neural_blend']=strength
    job['status']='awaiting visual review'

def run():
    jobs=json.loads((WORK/'manifest.json').read_text(encoding='utf-8'))
    exe=ROOT/'qa/super-resolution/realesrgan-ncnn-vulkan.exe'
    for i,j in enumerate(jobs):
        out=WORK/'raw'/(j['key']+'.png')
        if not out.exists():
            print(f"{i+1}/{len(jobs)} {j['target']}",flush=True)
            with (WORK/(j['key']+'.log')).open('w') as log:
                subprocess.run([str(exe),'-i',str(WORK/'input'/(j['key']+'.png')),'-o',str(out),'-m',str(exe.parent/'models'),'-n','realesrgan-x4plus','-s','4','-t','128','-j','1:1:1','-g','0'],stdout=log,stderr=log,check=True)
        candidate(j)
        save_json(WORK/'manifest.json',jobs)
    print('All candidates ready for visual review',flush=True)

def compare():
    jobs=json.loads((WORK/'manifest.json').read_text(encoding='utf-8'))
    jobs=[j for j in jobs if (WORK/'candidates'/j['target']).exists()]
    for start in range(0,len(jobs),4):
        sheet=Image.new('RGB',(1440,4*430),'#24272b')
        draw=ImageDraw.Draw(sheet)
        for row,j in enumerate(jobs[start:start+4]):
            for col,p in enumerate([Path(j['source']),WORK/'candidates'/j['target']]):
                im=Image.open(p).convert('RGBA')
                ratio=min(700/im.width,390/im.height)
                im=im.resize((round(im.width*ratio),round(im.height*ratio)),LANCZOS)
                x=col*720+(720-im.width)//2;y=row*430+30
                sheet.paste(im,(x,y),im)
            draw.text((10,row*430+8),j['target']+' | original (left) / enhanced (right)',fill='white')
        sheet.save(WORK/'comparisons'/f'batch-{start//4+1:02}.jpg',quality=92)
    print('Comparison sheets created')

def detail():
    jobs=json.loads((WORK/'manifest.json').read_text(encoding='utf-8'))
    jobs=[j for j in jobs if (WORK/'candidates'/j['target']).exists()]
    for start in range(0,len(jobs),4):
        sheet=Image.new('RGB',(1280,4*360),'#24272b')
        draw=ImageDraw.Draw(sheet)
        for row,j in enumerate(jobs[start:start+4]):
            after=Image.open(WORK/'candidates'/j['target']).convert('RGBA')
            before=Image.open(j['source']).convert('RGBA').resize(after.size,LANCZOS)
            # Central equipment detail at 1:1 output pixels, alongside original enlargement.
            x=max(0,(after.width-620)//2);y=max(0,(after.height-320)//2)
            box=(x,y,min(after.width,x+620),min(after.height,y+320))
            for col,im in enumerate([before,after]):
                crop=im.crop(box)
                sheet.paste(crop,(col*640+10,row*360+30),crop)
            draw.text((10,row*360+8),j['target']+' | original enlarged / AI candidate, 1:1 crop',fill='white')
        sheet.save(WORK/'comparisons'/f'detail-{start//4+1:02}.jpg',quality=95)
    print('Detail sheets created')

def accept():
    """Only explicit per-file approvals in the local review ledger can publish assets."""
    jobs=json.loads((WORK/'manifest.json').read_text(encoding='utf-8'))
    approved=json.loads((WORK/'approved.json').read_text(encoding='utf-8'))
    responsive={}
    records=[]
    for j in jobs:
        if j['target'] not in approved:
            continue
        candidate_path=WORK/'candidates'/j['target']
        im=Image.open(candidate_path)
        assert max(im.size)>=2048
        assert abs(im.width*j['source_size'][1]/j['source_size'][0]-im.height)<=1
        unchanged=(PUBLIC/j['target']).read_bytes()==candidate_path.read_bytes()
        (PUBLIC/j['target']).write_bytes(candidate_path.read_bytes())
        widths=sorted(set([min(im.width,w) for w in ([256,512,1024,im.width] if j['kind']=='logo' else [768,1280,im.width])]))
        responsive[j['target']]=widths
        for w in widths:
            name=j['target'].removeprefix('images/').rsplit('.',1)[0].replace('/','-')
            dest=PUBLIC/'images/responsive'/f'{name}-{w}.webp'
            dest.parent.mkdir(parents=True,exist_ok=True)
            if unchanged and dest.exists() and Image.open(dest).width==w:
                continue
            derivative=im.resize((w,round(im.height*w/im.width)),LANCZOS)
            derivative.save(dest,quality=88,lossless=j['kind']=='logo',method=6)
        records.append({k:j[k] for k in ['target','source_size','source_sha256','output_size','output_bytes','neural_blend']})
        records[-1]['review']=approved[j['target']]
    save_json(ROOT/'src/content/enhanced-assets.json',responsive)
    save_json(ROOT.parent/'docs/IMAGE_ENHANCEMENT_RESULTS.json',{
        'model':'Real-ESRGAN realesrgan-x4plus, official NCNN Vulkan 20220424 release',
        'release':'https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0',
        'release_sha256':hashlib.sha256((ROOT/'qa/upscaler-full.zip').read_bytes()).hexdigest(),
        'model_sha256':hashlib.sha256((ROOT/'qa/super-resolution/models/realesrgan-x4plus.bin').read_bytes()).hexdigest(),
        'face_reconstruction':False,'threshold':'2048 pixels on longest edge',
        'notes':'Conservative blend with original pixels; visible small face regions protected from neural reconstruction; original logo alpha resized and lightly edge-sharpened. Rental foam and smart-home wall grain protected from model artifacts. Upscaling does not recover factual detail absent from the source.',
        'accepted':records,'not_accepted':[j['target'] for j in jobs if j['target'] not in approved]})
    print(f'{len(records)} reviewed assets installed with responsive derivatives')

if __name__=='__main__':
    {'prepare':prepare,'run':run,'compare':compare,'detail':detail,'accept':accept}[sys.argv[1]]()
