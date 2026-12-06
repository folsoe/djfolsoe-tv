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

# Publish audience-language versions after the existing Danish rules.
rules_messages_path = f"/channels/{verified_rules['id']}/messages"
recent_rules = call("GET", rules_messages_path + "?limit=50")
for language, translation in [["en","## 🎧 Welcome to DJ FOLSOE’s Discord\nThis is a place to share music, talk games and enjoy good company. Everyone should feel welcome to chat, geek out and have a laugh.\n\n**🤝 How we look after the community**\n• Keep it friendly in text and voice channels. Respect other people’s boundaries, even when you disagree.\n• Follow the moderators’ instructions. If you disagree with a moderation decision, raise it privately with the team.\n• Share your own music photos in #seer-billeder. Ask permission before sharing someone else’s photos or showing them outside Discord.\n\n**⛔ What isn’t allowed**\n• Spam, repeated messages or promotion without the moderation team’s permission.\n• Nudity, sexual imagery, harassment, and racist or sexist remarks.\n• Sharing other people’s private information, such as full names, phone numbers and addresses. This also applies to national ID numbers, passwords and private payment details.\n\n**🛡️ Moderation**\nModerators may remove content, issue a timeout, kick a member or ban them for repeated or serious violations. Sharing someone else’s private or sensitive information can result in an immediate ban.\n\nIf you’re unsure, ask a moderator. Enjoy the music and make yourself at home!"],["de","## 🎧 Willkommen auf dem Discord-Server von DJ FOLSOE!\nHier treffen wir uns, um über Musik und Games zu reden und eine gute Zeit miteinander zu verbringen. Alle sollen sich wohlfühlen und mitreden, fachsimpeln und lachen können.\n\n**🤝 So gehen wir miteinander um**\n• Bleib in Text- und Sprachkanälen freundlich. Respektiere die Grenzen anderer, auch wenn ihr unterschiedlicher Meinung seid.\n• Halte dich an die Anweisungen des Moderationsteams. Wenn du mit einer Entscheidung nicht einverstanden bist, sprich das Team privat darauf an.\n• Teile deine eigenen Musikfotos in #seer-billeder. Frag vorher um Erlaubnis, wenn du Fotos anderer Personen teilen oder außerhalb von Discord zeigen möchtest.\n\n**⛔ Was hier keinen Platz hat**\n• Spam, wiederholte Nachrichten und Werbung ohne Absprache mit dem Moderationsteam.\n• Nacktbilder, sexuelle Bildinhalte, Belästigung sowie rassistische oder sexistische Äußerungen.\n• Die Weitergabe privater Daten anderer Personen, etwa vollständiger Namen, Telefonnummern oder Anschriften. Auch Personenkennnummern, Passwörter und private Zahlungsdaten dürfen nicht geteilt werden.\n\n**🛡️ Moderation**\nDas Team kann Inhalte entfernen, eine vorübergehende Sperre verhängen oder Mitglieder bei wiederholten oder schweren Verstößen vom Server entfernen oder dauerhaft sperren. Wer private oder sensible Daten anderer Personen weitergibt, kann sofort gesperrt werden.\n\nWenn du unsicher bist, frag das Moderationsteam. Viel Spaß und gute Musik!"]]:
    if not any(message["content"] == translation for message in recent_rules):
        sent = call("POST", rules_messages_path, {"content": translation, "allowed_mentions": {"parse": []}})
        print(f"Published rules {language}: {sent['id']} in {verified_rules['id']}")
    else:
        print(f"Rules {language} already present in {verified_rules['id']}")

# Keep the existing audience photo channel and update only its topic.
photo_channel = next(c for c in call("GET", path) if c["type"] == 0 and c["name"] == "seer-billeder")
photo_topic = "📸 DA · Del stort og småt fra dit liv lige nu. Et billede eller en kort video og gerne en linje om øjeblikket. Vi spørger dig, før vi viser dit bidrag på stream.\n📸 EN · Share what’s happening in your life right now, big or small. Post a photo or short video and, if you like, tell us a little about it. We’ll ask before showing it on stream.\n📸 DE · Teile, was du gerade erlebst – ob groß oder klein. Poste ein Foto oder kurzes Video und erzähl gern etwas dazu. Bevor wir deinen Beitrag im Stream zeigen, fragen wir dich."
if photo_channel.get("topic") != photo_topic:
    photo_channel = call("PATCH", f"/channels/{photo_channel['id']}", {"topic": photo_topic})
if photo_channel.get("topic") != photo_topic:
    raise SystemExit("Discord did not confirm the trilingual photo channel topic.")
print(f"Verified trilingual seer-billeder topic: {photo_channel['id']}")

# Keep a single introductory post per audience language and channel.
channel_guides = {"showkalender":[["da","## 🗓️ Showkalender · Hvornår ses vi?\nHer samler vi de faste udsendelser, ekstra shows og eventuelle ændringer. Alle tider er dansk tid. Ved flytninger og aflysninger er det den konkrete annoncering og det aktuelle Twitch-program, der gælder.\n\n🎧 **Tirsdag 18.30–21.30 · Trance Tuesday**  \nMelodisk trance, lange opbygninger og plads til både klassikere og nyere fund.\n🪩 **Torsdag 19.00–22.00 · Classic Dance #90 #00**  \nKlubmusik fra 90’erne og 00’erne. Her får de lange mix, eurodance og Clubland plads til at folde sig ud.\n📻 **Søndag 08.00–12.00 · Retro Hits**  \nFire timer med danske og internationale favoritter fra slutningen af 70’erne, 80’erne og de tidlige 90’ere.\n\n✨ Weekend og andre pop-up-shows annonceres, når de er på plads. Kig i programmet, før du sætter tid af, og åbn selve Twitch-kanalen, når showet begynder.\n\n▶️ https://www.twitch.tv/djfolsoe/schedule\n🌐 https://folsoetv.dk/"],["en","## 🗓️ Show calendar · When are we on?\nThis is where you’ll find the regular shows, extra streams and schedule changes. All times are Copenhagen time. If a show moves or is cancelled, check the announcement and the current Twitch schedule for the latest information.\n\n🎧 **Tuesday 18:30–21:30 · Trance Tuesday**  \nMelodic trance, long builds, classics and newer discoveries.\n🪩 **Thursday 19:00–22:00 · Classic Dance #90 #00**  \nClub music from the ’90s and ’00s, with room for extended mixes, Eurodance and Clubland.\n📻 **Sunday 08:00–12:00 · Retro Hits**  \nFour hours of Danish and international favourites from the late ’70s, the ’80s and the early ’90s.\n\n✨ Weekend and other pop-up shows are announced once they’re confirmed. Check the schedule before setting time aside, then head to Twitch when the show starts.\n\n▶️ https://www.twitch.tv/djfolsoe/schedule\n🌐 https://folsoetv.dk/"],["de","## 🗓️ Sendeplan · Wann sehen wir uns?\nHier findest du die regelmäßigen Sendungen, zusätzliche Streams und Programmänderungen. Alle Zeiten gelten für Kopenhagen. Bei einer Verschiebung oder Absage sind die jeweilige Ankündigung und der aktuelle Twitch-Sendeplan maßgeblich.\n\n🎧 **Dienstag, 18:30–21:30 Uhr · Trance Tuesday**  \nMelodischer Trance mit langen Spannungsbögen, Klassikern und neueren Entdeckungen.\n🪩 **Donnerstag, 19:00–22:00 Uhr · Classic Dance #90 #00**  \nClubmusik aus den 90ern und 2000ern mit langen Mixen, Eurodance und Clubland.\n📻 **Sonntag, 08:00–12:00 Uhr · Retro Hits**  \nVier Stunden dänische und internationale Favoriten aus den späten 70ern, den 80ern und den frühen 90ern.\n\n✨ Weekend und andere spontane Shows kündigen wir an, sobald sie feststehen. Schau vorher in den Plan und komm zum Sendestart auf Twitch vorbei.\n\n▶️ https://www.twitch.tv/djfolsoe/schedule\n🌐 https://folsoetv.dk/"]],"musikønsker":[["da","## 🎵 Musikønsker · Hvad vil du gerne høre?\nHer kan du foreslå et nummer til et kommende show. Det må gerne være noget, vi sjældent hører, en sang med en god historie eller en bestemt klubversion, du husker fra dansegulvet.\n\n📝 **Sådan gør du**\n• Skriv **kunstner – titel**. Tilføj versionen, hvis den betyder noget.\n• Nævn gerne showet, du forbinder den med: Trance Tuesday, Classic Dance eller Retro Hits.\n• Skriv eventuelt én linje om sangen. Hvor hørte du den første gang? Vækker den et bestemt minde?\n\n💿 **Eksempel:** “Kunstner – Titel (Extended Mix) · Classic Dance. Det var nummeret, der fik os op af stolene.”\n\nÉt ønske pr. besked gør det nemmere at svare og tale om nummeret. DJ FOLSOE vælger ud fra showets tema og tid, så et ønske er en idé til programmet. Vil du snakke videre om nummeret, så svar gerne i tråden."],["en","## 🎵 Song requests · What would you like to hear?\nSuggest a track for a future show. It could be a forgotten favourite, a song with a good story behind it, or a particular club mix you remember from the dance floor.\n\n📝 **How to make a request**\n• Write **artist – track title**. Include the version if it matters.\n• Mention the show you have in mind: Trance Tuesday, Classic Dance or Retro Hits.\n• If you like, add a line about the song. Where did you first hear it? Does it bring back a particular memory?\n\n💿 **Example:** “Artist – Track (Extended Mix) · Classic Dance. This was the one that always got us on our feet.”\n\nOne request per message makes it easier to reply and discuss each track. DJ FOLSOE chooses requests that fit the show’s theme and running time. Feel free to carry on the conversation in a thread."],["de","## 🎵 Musikwünsche · Was würdest du gern hören?\nHier kannst du einen Titel für eine kommende Sendung vorschlagen. Vielleicht einen vergessenen Lieblingstitel, einen Song mit einer guten Geschichte oder genau den Clubmix, den du noch von der Tanzfläche kennst.\n\n📝 **So geht’s**\n• Schreib **Interpret – Titel**. Gib die Version an, wenn sie dir wichtig ist.\n• Schreib gern dazu, zu welcher Sendung der Titel passt: Trance Tuesday, Classic Dance oder Retro Hits.\n• Wenn du magst, erzähl kurz etwas zum Song. Wo hast du ihn zum ersten Mal gehört? Welche Erinnerung verbindest du damit?\n\n💿 **Beispiel:** „Interpret – Titel (Extended Mix) · Classic Dance. Bei dem Stück hat es uns nie auf den Stühlen gehalten.“\n\nMit einem Wunsch pro Nachricht können wir leichter antworten und über den einzelnen Titel sprechen. DJ FOLSOE wählt aus, was zum Thema und in die Sendezeit passt. Im Thread könnt ihr euch gern weiter über den Titel austauschen."]],"efter-showet":[["da","## 💬 Efter showet · Snakken fortsætter her\nStreamen er slut, men du må gerne blive hængende. Her kan vi følge op på det, der skete i chatten, og høre, hvad andre tog med sig fra udsendelsen.\n\n🎧 **Hvilket nummer blev hængende?** Skriv titlen, eller beskriv hvor i showet du hørte det, hvis du ikke kender den.\n💭 **Kom du i tanke om noget?** Del et musikminde, en oplevelse fra aftenen eller noget, en anden i chatten fik dig til at tænke på.\n🤝 **Sig tak eller giv feedback.** Fortæl hvad der fungerede for dig, eller hvad du gerne ville høre mere af næste gang. En kort besked er rigeligt.\n🎙️ **Har du lyst til at snakke videre?** Kig ind i **Snakke kanalen**, eller svar her i dit eget tempo.\n\nVil du dele et billede eller en video fra dit liv, så brug #seer-billeder. Det er også hyggeligt bare at læse med. Tak fordi du var en del af showet!"],["en","## 💬 After the show · Keep the conversation going\nThe stream has ended, but you’re welcome to stick around. This is where we pick up conversations from chat and hear what others took away from the show.\n\n🎧 **Which track stuck with you?** Share the title, or describe where you heard it in the set if you don’t know its name.\n💭 **Did it bring something to mind?** Share a music memory, a moment from the evening or something someone in chat got you thinking about.\n🤝 **Say thanks or share feedback.** Tell us what worked for you or what you’d like to hear more of next time. A short message is plenty.\n🎙️ **Fancy a chat?** Drop into the **Snakke kanalen** voice channel, or reply here whenever it suits you.\n\nFor photos or short videos from your life, use #seer-billeder. You’re welcome to just read along, too. Thanks for being part of the show!"],["de","## 💬 Nach der Sendung · Hier reden wir weiter\nDer Stream ist vorbei, aber du kannst gern noch bleiben. Hier setzen wir Gespräche aus dem Chat fort und erzählen uns, was uns von der Sendung in Erinnerung geblieben ist.\n\n🎧 **Welcher Titel ist dir im Kopf geblieben?** Nenn den Song oder beschreib, an welcher Stelle im Set du ihn gehört hast, falls du den Namen nicht kennst.\n💭 **Hat dich etwas an früher erinnert?** Teil eine Musikerinnerung, einen Moment des Abends oder einen Gedanken, auf den dich jemand im Chat gebracht hat.\n🤝 **Sag Danke oder gib uns Feedback.** Was hat dir gefallen? Wovon würdest du beim nächsten Mal gern mehr hören? Ein paar Worte reichen.\n🎙️ **Lust, weiterzuplaudern?** Komm in den Sprachkanal **Snakke kanalen** oder antworte hier, wann es dir passt.\n\nFotos und kurze Videos aus deinem Leben kannst du in #seer-billeder teilen. Du kannst auch einfach mitlesen. Schön, dass du bei der Sendung dabei warst!"]]}
guide_channels = {c["name"]: c for c in call("GET", path) if c["type"] == 0}
for channel_name, guide_versions in channel_guides.items():
    guide_id = guide_channels[channel_name]["id"]
    guide_path = f"/channels/{guide_id}/messages"
    recent_guides = call("GET", guide_path + "?limit=50")
    for language, guide in guide_versions:
        if not any(message["content"] == guide for message in recent_guides):
            sent = call("POST", guide_path, {"content": guide, "allowed_mentions": {"parse": []}})
            print(f"Published guide {channel_name} {language}: {sent['id']} in {guide_id}")
        else:
            print(f"Guide {channel_name} {language} already present in {guide_id}")
