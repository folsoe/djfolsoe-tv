# DJ FOLSOE – links og billeddeling

Opret eller genbrug disse Discord-kanaler: start-her, showkalender, seer-billeder, musikønsker, ugens-spørgsmål og efter-showet. Giv medlemsrollen lov til at se kanalen, sende beskeder og vedhæfte filer i seer-billeder. Hold velkomst og kalender skrivebeskyttet for medlemmer. Test upload med en almindelig medlemsrolle.

Velkomsttekst: Velkommen til DJ FOLSOE! Find næste udsendelse i #showkalender. Del din egen vinyl, koncertbillet eller dit lyttehjørne i #seer-billeder, og fortæl gerne hvilket nummer der hører til. Del kun dine egne billeder. Vi spørger dig først, hvis vi vil vise et billede uden for Discord.

## Twitch-chatbot

Tilføj kommandoerne som offentlige svar i den eksisterende chatbot. Brug 60 sekunders global cooldown pr. kommando, hvis chatbotten tilbyder det. Kontrollér først om navnene findes.

| Kommando | Svar |
|---|---|
| !hjemmeside | Shows, Spotify-playlister og sanghistorier: https://folsoetv.dk/ |
| !discord | Kom ind i DJ FOLSOEs Discord: https://folsoetv.dk/discord/ |
| !facebook | Følg DJ FOLSOEs Facebook-side: https://www.facebook.com/profile.php?id=61550472850742 |
| !billede | Del dit eget musikfoto i #seer-billeder på Discord: https://folsoetv.dk/discord/ |

## Aktivering

1. Giv den godkendte Discord-bot Create Invite i velkomstkanalen. Gem botnøglen i GitHub Actions-secret DISCORD_BOT_TOKEN og kanal-id i variablen DISCORD_CHANNEL_ID.
2. Gem en særskilt GitHub-token med Contents: Read and write begrænset til dette repo i DISCORD_PAGES_PUSH_TOKEN. Den skal kunne skrive til Pages-kildegrenen. Standardjobtokenets commits starter ikke en Pages-build med grenpublicering.
3. Efter merge: kontrollér at /discord/ omdirigerer. Kør Renew Discord invite manuelt for at teste eksisterende opslag. Afprøv derefter en kontrolleret fornyelse i en separat klon/testgren med en kortlivet invitation, og kontrollér efter en rigtig opdatering, at Pages viser den nye placering.
4. Afprøv hver Twitch-kommando i chatten og bekræft, at alle Discord-henvisninger bruger hjemmesideadressen.

Deltagerbilleder bliver på Discord; der er ingen automatisk videresendelse.
