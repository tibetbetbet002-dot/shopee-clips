"""เช็กบัญชี ElevenLabs: เครดิตเหลือเท่าไร + รายชื่อเสียงที่ใช้ได้ (ไม่พิมพ์รหัสออกมา)
ใช้: python tools/eleven_check.py"""
import json, os, sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8")
if not os.environ.get("ELEVENLABS_API_KEY"):
    sys.exit("ยังไม่มีรหัส ELEVENLABS_API_KEY ในเครื่อง")
H = {"xi-api-key": os.environ["ELEVENLABS_API_KEY"]}
get = lambda p: json.loads(urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io" + p, headers=H), timeout=60).read())
try:
    s = get("/v1/user/subscription")
    print(f"แผน: {s.get('tier')}  ใช้ไป {s.get('character_count')}/{s.get('character_limit')} ตัวอักษร")
except Exception as e:
    print("อ่านเครดิตไม่ได้ (รหัสอาจไม่มีสิทธิ์อ่านบัญชี):", str(e)[:120])
for v in get("/v1/voices")["voices"]:
    print(v.get("category"), v.get("labels", {}).get("gender", "-"), v["name"], v["voice_id"])
