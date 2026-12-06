import json
import os
import urllib.request

GUILD = "1349447892292603964"
API = "https://discord.com/api/v10"
TOKEN = os.environ.get("DISCORD_BOT_TOKEN")
if not TOKEN:
    raise SystemExit("Missing DISCORD_BOT_TOKEN.")

def call(method, path, payload=None):
    data = None if payload is None else json.dumps(payload).encode()
    headers = {"Authorization": "Bot " + TOKEN, "Content-Type": "application/json",
               "User-Agent": "DJFolsoeCommunitySetup/1.0"}
    request = urllib.request.Request(API + path, data=data, headers=headers, method=method)
    with urllib.request.urlopen(request, timeout=20) as response:
        return json.load(response)

guild = call("GET", f"/guilds/{GUILD}")
if guild["id"] != GUILD:
    raise SystemExit("Unexpected Discord server.")
path = f"/guilds/{GUILD}/channels"
channels = call("GET", path)
category = next((c for c in channels if c["type"] == 4 and c["name"] == "DJ FOLSOE FÆLLESSKAB"), None)
if category is None:
    category = call("POST", path, {"name": "DJ FOLSOE FÆLLESSKAB", "type": 4})

topics = {
    "start-her": "Velkommen! Shows og playlister på https://folsoetv.dk. Se #showkalender og del dit musikminde i #seer-billeder.",
    "showkalender": "Trance tirsdag 18.30–21.30, Classic Dance torsdag 19–22 og Retro søndag 08–12. Følg med på https://twitch.tv/djfolsoe.",
    "seer-billeder": "Del et foto du selv har taget af vinyl, CD, koncertbillet eller lyttehjørne. Fortæl hvilken sang der hører til. Videre deling aftales først.",
    "musikønsker": "Skriv kunstner og titel, og fortæl gerne hvorfor nummeret betyder noget.",
    "ugens-spørgsmål": "Hvilken sang sender dig direkte tilbage til dit første dansegulv?",
    "efter-showet": "Del dit yndlingsøjeblik, eller find ugens playlister på https://folsoetv.dk.",
}
for name, topic in topics.items():
    existing = [c for c in channels if c["type"] == 0 and c["name"] == name]
    if existing:
        print(f"Existing #{name}; settings preserved")
        continue
    payload = {"name": name, "type": 0, "parent_id": category["id"], "topic": topic}
    if name == "seer-billeder":
        payload["rate_limit_per_user"] = 15
    channel = call("POST", path, payload)
    print(f"Created #{name} ({channel['id']})")

# Voice rooms are independent of the existing general channel.
voice_category = next((c for c in channels if c["type"] == 4 and c["name"] == "DJ FOLSOE TALE"), None)
if voice_category is None:
    voice_category = call("POST", path, {"name": "DJ FOLSOE TALE", "type": 4})

for name in ("Snakke kanalen", "Gaming snak", "Small talk", "DJ & Gaming · Kun inviterede"):
    if any(c["type"] == 2 and c["name"].casefold() == name.casefold() for c in channels):
        print(f"Existing voice room: {name}; settings preserved")
        continue
    restricted = name == "DJ & Gaming · Kun inviterede"
    view = 1 << 10
    connect = 1 << 20
    speak = 1 << 21
    everyone = {"id": GUILD, "type": 0}
    everyone.update({"allow": "0", "deny": str(view | connect)} if restricted
                    else {"allow": str(view | connect | speak), "deny": "0"})
    room = call("POST", path, {"name": name, "type": 2, "parent_id": voice_category["id"],
                              "permission_overwrites": [everyone]})
    print(f"Created voice room: {name} ({room['id']})")
