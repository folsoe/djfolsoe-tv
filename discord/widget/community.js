(() => {
  const links = {
    "!discord": ["DISCORD", "Snak med om musikken og mød andre seere", "folsoetv.dk/discord"],
    "!billede": ["SEERBILLEDER", "Del dit eget musikfoto i #seer-billeder", "folsoetv.dk/discord"],
    "!hjemmeside": ["HJEMMESIDEN", "Find shows, playlister og sanghistorier", "folsoetv.dk"],
    "!facebook": ["FACEBOOK", "Følg DJ FOLSOEs side via hjemmesiden", "folsoetv.dk/community/"],
  };
  const host = document.querySelector("#djf-community-card");
  if (!host) return;
  let nextAllowed = 0;
  let priorityUntil = 0;
  let timer;
  const priority = /^(raid|follower|subscriber|cheer|tip|shoutout|request)(?:-|$)/i;
  function hide() { clearTimeout(timer); host.hidden = true; }
  window.addEventListener("onEventReceived", ({detail = {}}) => {
    const {listener, event} = detail;
    if (priority.test(listener || "")) {
      priorityUntil = Date.now() + 20000;
      hide();
      return;
    }
    if (listener !== "message") return;
    const message = event?.data?.text;
    if (typeof message !== "string") return;
    const command = message.trim().toLowerCase();
    if (/^!(?:so|ønske|request|wunsch)(?:\s|$)/.test(command)) {
      priorityUntil = Date.now() + 20000;
      hide();
      return;
    }
    if (!Object.hasOwn(links, command) || Date.now() < Math.max(nextAllowed, priorityUntil)) return;
    const [label, text, address] = links[command];
    host.querySelector("strong").textContent = label;
    host.querySelector("span").textContent = text;
    host.querySelector("small").textContent = address;
    host.hidden = false;
    nextAllowed = Date.now() + 60000;
    timer = setTimeout(hide, 8000);
  });
})();
