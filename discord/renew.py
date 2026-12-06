import datetime as dt
import json
import os
from pathlib import Path
import re
import urllib.error
import urllib.request

API = "https://discord.com/api/v10"
GUILD = "1349447892292603964"
PAGE = Path(__file__).with_name("index.html")
TOKEN = os.environ["DISCORD_BOT_TOKEN"]
CHANNEL = os.environ["DISCORD_CHANNEL_ID"]
if not TOKEN or not CHANNEL.isdecimal():
    raise SystemExit("Set the Discord bot secret and welcome channel ID.")

def request(path, payload=None):
    headers = {"User-Agent": "DJFolsoeInviteRenewal/1.0"}
    body = None
    if payload is not None:
        headers.update(Authorization="Bot " + TOKEN, **{"Content-Type": "application/json"})
        body = json.dumps(payload).encode()
    with urllib.request.urlopen(urllib.request.Request(API + path, body, headers), timeout=20) as response:
        return json.load(response)

def inspect(code):
    return request(f"/invites/{code}?with_expiration=true")

page = PAGE.read_text(encoding="utf-8")
code = re.search(r"https://discord\.gg/([A-Za-z0-9-]+)", page)[1]
try:
    invite = inspect(code)
except urllib.error.HTTPError as error:
    if error.code != 404:
        raise
    invite = None
if invite:
    if invite["guild"]["id"] != GUILD:
        raise SystemExit("The current invitation points to the wrong server.")
    expiry = invite.get("expires_at")
    if not expiry or dt.datetime.fromisoformat(expiry) > dt.datetime.now(dt.timezone.utc) + dt.timedelta(days=2):
        raise SystemExit(0)

created = request(f"/channels/{CHANNEL}/invites", {"max_age": 604800, "max_uses": 0, "unique": True, "temporary": False})
new_code = created["code"]
if not re.fullmatch(r"[A-Za-z0-9-]+", new_code):
    raise SystemExit("Unexpected invitation code.")
verified = inspect(new_code)
if verified["guild"]["id"] != GUILD or verified["channel"]["id"] != CHANNEL:
    raise SystemExit("The new invitation points to the wrong destination.")
PAGE.write_text(page.replace("https://discord.gg/" + code, "https://discord.gg/" + new_code), encoding="utf-8")
