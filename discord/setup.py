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
        return None if response.status == 204 else json.load(response)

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

for name in ("Snakke kanalen", "Gaming snak", "Small talk"):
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

# A dedicated rules channel keeps the notice in view without member replies.
rules_channel = next((c for c in channels if c["type"] == 0 and c["name"] == "regler"), None)
if rules_channel is None:
    bot = call("GET", "/users/@me")
    send = 1 << 11
    rules_channel = call("POST", path, {
        "name": "regler", "type": 0, "parent_id": category["id"],
        "topic": "Læs DJ FOLSOEs fællesskabsregler, før du deltager.",
        "permission_overwrites": [
            {"id": GUILD, "type": 0, "allow": "0", "deny": str(send)},
            {"id": bot["id"], "type": 1, "allow": str(send), "deny": "0"},
        ],
    })
    message = call("POST", f"/channels/{rules_channel['id']}/messages", {
        "content": "# Velkommen hos DJ FOLSOE 🎧\n\nHer mødes vi om musikken, spillene og det gode selskab. Der skal være plads til at snakke, nørde og grine sammen.\n\n**Sådan passer vi på fællesskabet**\n• Hold en ordentlig tone i både tekst og tale. Respektér andres grænser, også når I er uenige.\n• Følg moderatorernes anvisninger. Tag en uenighed med modteamet privat.\n• Del egne musikbilleder i #seer-billeder. Spørg først, hvis du vil dele andres billeder eller vise dem uden for Discord.\n\n**Det hører ikke hjemme her**\n• Spam, gentagne beskeder og reklame uden aftale med modteamet.\n• Nøgenhed, seksuelt billedmateriale, chikane og racistiske eller sexistiske kommentarer.\n• Andres private oplysninger, herunder fulde navne, telefonnumre og adresser, samt CPR-numre, adgangskoder og private betalingsoplysninger.\n\nModteamet kan fjerne indhold, give timeout, fjerne et medlem eller udelukke ved gentagne eller grove brud. Deling af andres private eller følsomme oplysninger kan føre til øjeblikkelig udelukkelse.\n\nEr du i tvivl, så spørg en moderator. God fornøjelse og god musik!", "allowed_mentions": {"parse": []},
    })
    print(f"Posted rules in channel {rules_channel['id']}, message {message['id']}")
else:
    print("Existing #regler preserved; check its current notice before replacing it.")

# Put the rules first without changing the order of the other channels.
current = call("GET", path)
rules = next(c for c in current if c["type"] == 0 and c["name"] == "regler")
parent_id = rules.get("parent_id")
def ordered(items, first_id):
    return sorted(items, key=lambda c: (c["id"] != first_id, c["position"], int(c["id"])))

updates = []
if parent_id:
    categories = ordered([c for c in current if c["type"] == 4], parent_id)
    updates.extend({"id": c["id"], "position": i} for i, c in enumerate(categories))
siblings = ordered([c for c in current if c.get("parent_id") == parent_id and c["type"] in (0, 5, 15, 16)], rules["id"])
updates.extend({"id": c["id"], "position": i} for i, c in enumerate(siblings))
call("PATCH", path, updates)
verified_channels = call("GET", path)
verified_rules = next(c for c in verified_channels if c["id"] == rules["id"])
if verified_rules["position"] != 0:
    raise SystemExit("Discord did not report #regler in position 0.")
print(f"Verified #regler first in its section: {rules['id']}")



# Welcome messages; skip this revision if it has already been posted.
welcome_channel = next(c for c in call("GET", path) if c["type"] == 0 and c["name"] == "start-her")
welcome_path = f"/channels/{welcome_channel['id']}/messages"
welcome_messages = [["da","## 🎧 Velkommen hos DJ FOLSOE!\nDiscord er vores mødested mellem Twitch-udsendelserne. Her kan du lære andre fra chatten at kende, dele noget fra dit liv og hænge ud, også når streamen er slut. Du er lige velkommen til at sige hej med det samme eller tage dig tid til at falde til.\n\n👋 Start med #regler, så du ved, hvordan vi passer på hinanden her.\n🎙️ Hop ind i **Snakke kanalen**, hvis du har lyst til en snak. Du er også velkommen til bare at lytte.\n📷 Del et billede eller en kort video i #seer-billeder. Det kan være et stort øjeblik eller noget helt almindeligt, du gerne vil dele. Fortæl gerne lidt om det. Måske viser jeg dit bidrag på Twitch, hvis du siger ja.\n💬 Efter streamen fortsætter samtalen i #efter-showet. Fortæl, hvad du tog med dig fra showet, eller bare hvordan din dag går.\n\n🎶 På Twitch kan du se og chatte med, når jeg sender. På hjemmesiden finder du mine shows, playlister og sanghistorier, og på Facebook kan du følge med i opslag fra DJ FOLSOE.\n\n▶️ Twitch: https://www.twitch.tv/djfolsoe\n🌐 Hjemmeside: https://folsoetv.dk/\n📘 Facebook: https://www.facebook.com/profile.php?id=61550472850742"],["en","## 🎧 Welcome to DJ FOLSOE’s Discord!\nThis is where we meet between Twitch streams. Get to know people from chat, share a moment from your life, and hang out after the show. Feel free to say hello straight away or take your time getting settled in.\n\n👋 Start with #regler, where you’ll find our community rules.\n🎙️ Drop into the **Snakke kanalen** voice channel for a chat. You’re welcome to listen, too.\n📷 Share a photo or short video in #seer-billeder. It could be a big occasion or a little everyday moment you’d like to share. Tell us a bit about it if you like. With your permission, I might show it on Twitch.\n💬 After the stream, the conversation continues in #efter-showet. Tell us what stuck with you from the show, or just let us know how your day’s going.\n\n🎶 Join the live chat on Twitch, browse my shows, playlists and music stories on the website, and follow DJ FOLSOE on Facebook for updates.\n\n▶️ Twitch: https://www.twitch.tv/djfolsoe\n🌐 Website: https://folsoetv.dk/\n📘 Facebook: https://www.facebook.com/profile.php?id=61550472850742"],["de","## 🎧 Willkommen auf dem Discord-Server von DJ FOLSOE!\nHier treffen wir uns zwischen den Twitch-Streams. Lerne Leute aus dem Chat kennen, teile einen Moment aus deinem Leben und bleib nach der Sendung noch ein bisschen bei uns. Sag gern gleich Hallo oder schau dich erst einmal in Ruhe um.\n\n👋 In #regler findest du die Regeln für unser Miteinander.\n🎙️ Komm zum Plaudern in den Sprachkanal **Snakke kanalen**. Du kannst auch einfach zuhören.\n📷 Teile in #seer-billeder ein eigenes Foto oder kurzes Video. Das kann ein großes Ereignis oder ein kleiner Alltagsmoment sein, den du mit uns teilen möchtest. Erzähl uns gern etwas dazu. Wenn du einverstanden bist, zeige ich deinen Beitrag vielleicht auch auf Twitch.\n💬 Nach dem Stream geht das Gespräch in #efter-showet weiter. Erzähl uns, was dir von der Sendung in Erinnerung geblieben ist oder wie dein Tag läuft.\n\n🎶 Auf Twitch kannst du live zuschauen und im Chat mitreden. Auf der Website findest du meine Shows, Playlists und Geschichten zur Musik. Auf Facebook kannst du DJ FOLSOE folgen.\n\n▶️ Twitch: https://www.twitch.tv/djfolsoe\n🌐 Website: https://folsoetv.dk/\n📘 Facebook: https://www.facebook.com/profile.php?id=61550472850742"]]
recent = call("GET", welcome_path + "?limit=50")
for language, welcome_copy in welcome_messages:
    if not any(message["content"] == welcome_copy for message in recent):
        sent = call("POST", welcome_path, {"content": welcome_copy, "allowed_mentions": {"parse": []}})
        print(f"Published welcome {language}: {sent['id']} in {welcome_channel['id']}")
    else:
        print(f"Welcome {language} already present in {welcome_channel['id']}")
