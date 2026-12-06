const tv = new URLSearchParams(location.search).get("view") === "tv";
document.body.classList.toggle("tv", tv);
const gallery = document.querySelector("#gallery");
const status = document.querySelector("#status");
let firstRead = true;
let queue = [];
const seen = new Set();

function valid(item) {
  return item && typeof item.id === "string" && item.approved === true &&
    typeof item.title === "string" && typeof item.caption === "string" &&
    typeof item.credit === "string" && typeof item.alt === "string" &&
    typeof item.image === "string" &&
    /^\/community\/studio\/media\/[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(item.image) &&
    Number.isFinite(Date.parse(item.approvedAt));
}

function card(item) {
  const article = document.createElement("article");
  const receipt = item.kind === "receipt";
  if (receipt) article.classList.add("receipt");
  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt;
  const details = document.createElement("div");
  if (receipt) {
    const badge = document.createElement("strong");
    badge.className = "receipt-label";
    badge.textContent = "TAK FOR STØTTEN";
    details.append(badge);
  }
  for (const [tag, value] of [["h2", item.title], ["p", item.caption], ["small", item.credit]]) {
    const node = document.createElement(tag);
    node.textContent = value;
    details.append(node);
  }
  article.append(image, details);
  return article;
}

let active = false;
function showNext() {
  if (active || !queue.length || document.hidden) return;
  active = true;
  gallery.replaceChildren(card(queue.shift()));
  setTimeout(() => {
    gallery.replaceChildren();
    active = false;
    showNext();
  }, 8000);
}

async function refresh() {
  try {
    const response = await fetch("./approved.json", {cache: "no-store"});
    if (!response.ok) throw new Error("Feed unavailable");
    const feed = await response.json();
    if (feed.schema !== 1 || !Array.isArray(feed.items)) throw new Error("Invalid feed");
    const items = feed.items.filter(valid).sort((a,b) => Date.parse(b.approvedAt) - Date.parse(a.approvedAt)).slice(0, 24);
    if (!tv) {
      const publicGalleryItems = items.filter(item => item.kind !== "receipt");
      gallery.replaceChildren(...publicGalleryItems.map(card));
      status.textContent = publicGalleryItems.length ? "" : "Der er endnu ingen godkendte billeder.";
    } else {
      const currentIds = new Set(items.map(item => item.id));
      queue = queue.filter(item => currentIds.has(item.id));
      for (const item of items.slice().reverse()) {
        if (!firstRead && !seen.has(item.id)) queue.push(item);
        seen.add(item.id);
      }
      queue = queue.slice(-6);
      showNext();
    }
    firstRead = false;
  } catch {
    if (!tv && !gallery.children.length) status.textContent = "Galleriet kunne ikke indlæses lige nu.";
  }
}
refresh();
setInterval(refresh, tv ? 15000 : 60000);
document.addEventListener("visibilitychange", showNext);
