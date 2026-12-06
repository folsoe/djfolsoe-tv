# DJ FOLSOE community commands

Use the existing StreamElements chatbot. Add these commands once per channel, all viewers, with a 60-second global cooldown on each.

| Command | Response |
|---|---|
| !discord | Kom ind i DJ FOLSOEs Discord: https://folsoetv.dk/discord/ |
| !billede | Del dit eget musikfoto i #seer-billeder: https://folsoetv.dk/discord/ |
| !hjemmeside | Shows, musikfortællinger og playlister: https://folsoetv.dk/ |
| !facebook | Find DJ FOLSOEs Facebook-side: https://www.facebook.com/profile.php?id=61550472850742 |

Create a separate Custom Widget in a copy of the working overlay and paste each of the three companion files into its matching tab. Keep the widget in the approved promo region. The widget listens to StreamElements chat, displays a silent card for eight seconds and uses one shared cooldown. Verify each command, ordinary chat, raid interruption and music request interruption in the test overlay first. The suppression period is a local fallback; for production, the installed event queue must also be tested before activation. Do not duplicate existing chatbot replies. No bot secrets or raw photo uploads are used.
