# Script Python tạo link mời cưới cá nhân hóa - Lễ Vu Quy Dương Hoa & Nguyễn Mạnh
# Cách dùng:
#   python generate-links.py "Anh Nam, Chị Lan, Bạn Tuấn"
# Hoặc chạy không tham số để xem ví dụ.

import sys
import urllib.parse
import os

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

def generate(input_text, base_url):
    if not input_text:
        print('Cách dùng: python generate-links.py "Tên 1, Tên 2" "https://ten-mien-cua-ban/"')
        return
    if not base_url:
        print('Thiếu URL website. Truyền URL ở tham số cuối hoặc đặt biến THIEP_BASE_URL.')
        return
    parsed = urllib.parse.urlsplit(base_url)
    path = parsed.path or '/'
    if not path.endswith('/') and not path.lower().endswith('/index.html'):
        path += '/'
    base_url = urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, path, '', ''))
    import re
    names = list(dict.fromkeys(s.strip() for s in re.split(r'[\n,]+', input_text) if s.strip()))
    print(f"\n=== TẠO THÀNH CÔNG {len(names)} LINK MỜI CƯỚI (LỄ VU QUY) ===\n")
    for i, name in enumerate(names, 1):
        url = f"{base_url}?guest={urllib.parse.quote(name)}"
        print(f"{i}. {name}:")
        print(f"   {url}\n")

if __name__ == '__main__':
    args = sys.argv[1:]
    base_url = os.environ.get('THIEP_BASE_URL') or (args[-1] if len(args) > 1 else None)
    names = ' '.join(args[:-1] if base_url == (args[-1] if args else None) else args)
    generate(names, base_url)
