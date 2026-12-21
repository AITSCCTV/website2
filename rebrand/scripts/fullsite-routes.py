"""Validate every exported page, language equivalent, internal destination and media path."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor
import json
from html.parser import HTMLParser
class PageParser(HTMLParser):
 def __init__(self,html):
  super().__init__();self.tags=[];self.title="";self.in_title=False;self.feed(html)
 def handle_starttag(self,tag,attrs):
  self.tags.append((tag,dict(attrs)));self.in_title=self.in_title or tag=="title"
 def handle_endtag(self,tag):
  if tag=="title":self.in_title=False
 def handle_data(self,data):
  if self.in_title:self.title+=data
root=Path('out'); origin='http://127.0.0.1:3102'; errors=[];rows=[];titles=set();descriptions=set()
pages=[p for p in root.rglob('index.html') if '404' not in p.parts and '_not-found' not in p.parts]
assert pages, "Run from rebrand after building the site"
def check(p):
 path=p.relative_to(root).parent.as_posix();path='' if path=='.' else path+'/'
 url=origin+'/website2/'+path
 with urlopen(url) as response:
  assert response.status==200,url
 soup=PageParser(p.read_text(encoding='utf-8'))
 assert sum(tag=='h1' for tag,_ in soup.tags)==1,url
 meta={a.get('name'):a.get('content') for tag,a in soup.tags if tag=='meta'}
 assert meta.get('description'),('Missing description',str(p))
 title=soup.title;description=meta['description']
 assert 'noindex' in meta['robots'],url
 assert next(a['href'] for tag,a in soup.tags if tag=='link' and a.get('rel')=='canonical')=='https://aitscctv.github.io/website2/'+path,url
 langs={a['hreflang'] for tag,a in soup.tags if tag=='link' and 'hreflang' in a}
 assert {'th','en','zh-Hans','x-default'}<=langs,(url,langs)
 ids={a['id'] for _,a in soup.tags if 'id' in a}
 for tag,e in soup.tags:
  if tag not in ('a','img','link'):continue
  target=e.get('href',e.get('src',''));u=urlparse(target)
  if u.netloc not in ('','aitscctv.github.io'):continue
  target=unquote(u.path)
  if target.startswith('/website2/'):
   file=root/target.removeprefix('/website2/')
   if target.endswith('/'):file=file/'index.html'
   assert file.exists(),(url,target)
  if u.fragment and not u.path:assert u.fragment in ids,(url,u.fragment)
 return {'path':'/website2/'+path,'title':title,'description':description}
with ThreadPoolExecutor(max_workers=6) as pool:
 for result in pool.map(check,pages):
  assert result['title'] not in titles,('duplicate title',result['path'])
  assert result['description'] not in descriptions,('duplicate description',result['path'])
  titles.add(result['title']);descriptions.add(result['description']);rows.append(result)
Path('qa/fullsite').mkdir(parents=True,exist_ok=True)
Path('qa/fullsite/routes.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'{len(rows)} exported routes passed HTTP, metadata, links, assets and language checks.')
