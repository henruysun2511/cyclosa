import base64, io, json, sys
sys.path.insert(0, str(__import__('pathlib').Path(__file__).resolve().parents[2]))
from qa_lib import *
from PIL import Image, ImageDraw

H = {'X-Internal-API-Key': 'cyclosa-internal-ai-secret-key-2026'}

def data_uri(img):
    buf = io.BytesIO()
    img.save(buf, format='JPEG', quality=92)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

# simple synthetic "face-like" image
img = Image.new('RGB', (480, 640), (200, 190, 180))
d = ImageDraw.Draw(img)
d.ellipse((120, 100, 360, 400), fill=(224, 172, 140))
d.ellipse((175, 190, 215, 225), fill=(255, 255, 255))
d.ellipse((265, 190, 305, 225), fill=(255, 255, 255))
d.ellipse((188, 202, 203, 217), fill=(30, 30, 30))
d.ellipse((278, 202, 293, 217), fill=(30, 30, 30))
d.arc((200, 260, 280, 320), 20, 160, fill=(120, 40, 40), width=6)

for name, payload in [
    ('blank', Image.new('RGB', (480, 640), (128, 128, 128))),
    ('synth', img),
]:
    r = requests.post('http://127.0.0.1:8000/api/v1/attendance/face/enroll',
                      headers=H, json={'employee_id': '00000000-0000-0000-0000-000000000999',
                                       'image_base64': data_uri(payload)}, timeout=30)
    print(name, r.status_code, r.text[:600])
