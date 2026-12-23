"""Keep internal production notes out of exported customer-facing pages."""
from html.parser import HTMLParser
from pathlib import Path
import re


class CustomerText(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.skip = 0
        self.parts = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style'):
            self.skip += 1
        if tag == 'meta':
            attrs = dict(attrs)
            if attrs.get('name') == 'description' or attrs.get('property') in ('og:title', 'og:description'):
                self.parts.append(attrs.get('content', ''))

    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


internal = re.compile(
    r'pending|placeholder|website review preview|review-site information|'
    r'Get a Free Quote|Free site check|2-year camera|1-year service warranty|two-year warranty|Sentinel_|'
    r'company approval required|await(?:ing)? .{0,30}approval|'
    r'confirm (?:model|product|equipment)-specific terms|'
    r'เว็บไซต์สำหรับตรวจแบบ|ข้อมูลเว็บไซต์สำหรับตรวจแบบ|รอรีวิวลูกค้า|'
    r'รอการอนุมัติจากบริษัท|审核网站说明|网站审核预览|待公司审核确认|审核占位内容',
    re.I,
)
pages = [p for p in Path('out').rglob('index.html') if not {'404', '_not-found'} & set(p.parts)]
assert pages, 'Build the website before auditing customer copy.'
for page in pages:
    text = ' '.join(CustomerText(page.read_text(encoding='utf-8')).parts)
    match = internal.search(text)
    assert not match, f'{page}: internal wording found: {match.group()}'
print(f'Customer-facing copy audit passed for {len(pages)} exported pages.')
