const ADMIN_CODE = "funlink-admin";
const GIPHY_API_KEY_FALLBACK = "dc6zaTOxFJmzC";

const MOTION_EFFECTS = [
  { id: "random-rotate", label: "Random Rotate" },
  { id: "bounce", label: "Bounce" },
  { id: "zoom", label: "Zoom" },
  { id: "spin", label: "Spin" },
  { id: "floating", label: "Floating" },
  { id: "shake", label: "Shake" },
  { id: "pulse", label: "Pulse" },
  { id: "swing", label: "Swing" },
  { id: "jello", label: "Jello" },
  { id: "drift", label: "Drift" }
];

const OPEN_EFFECTS = [
  { id: "pop", label: "Pop" },
  { id: "flash", label: "Flash" },
  { id: "drop", label: "Drop" },
  { id: "fade", label: "Fade" },
  { id: "swirl", label: "Swirl" },
  { id: "flip", label: "Flip" },
  { id: "zoom", label: "Zoom In" },
  { id: "none", label: "None" }
];

const ALLOWED_MOTION = new Set(MOTION_EFFECTS.map((x) => x.id));
const ALLOWED_OPEN = new Set(OPEN_EFFECTS.map((x) => x.id));

const DEFAULTS = {
  line: "For you",
  mediaType: "emoji",
  mediaSrc: "🖕",
  background: "linear-gradient(135deg, #09090b 0%, #7f1d1d 100%)",
  speed: 1,
  density: 1,
  intensity: 1,
  size: 1,
  tilt: 1,
  fx: ["random-rotate", "bounce"],
  ox: ["pop", "flash"],
  sparkles: true,
  glow: false
};

const EMOJI_DB = [
  { emoji: "🖕", cat: "Attitude", tags: "middle finger rude savage roast" },
  { emoji: "😎", cat: "Attitude", tags: "cool swag stylish confidence" },
  { emoji: "😏", cat: "Attitude", tags: "smirk tease sarcastic" },
  { emoji: "🔥", cat: "Attitude", tags: "fire lit hot trending" },
  { emoji: "💣", cat: "Chaos", tags: "bomb boom blast" },
  { emoji: "👑", cat: "Attitude", tags: "king queen boss" },
  { emoji: "😈", cat: "Attitude", tags: "devil naughty troll" },
  { emoji: "💥", cat: "Chaos", tags: "explosion burst crash" },
  { emoji: "✌️", cat: "Attitude", tags: "peace victory" },
  { emoji: "🤘", cat: "Attitude", tags: "rock hand metal" },
  { emoji: "💅", cat: "Attitude", tags: "sass nails style" },
  { emoji: "🕶️", cat: "Attitude", tags: "sunglasses cool vibe" },
  { emoji: "😤", cat: "Attitude", tags: "angry proud ego" },
  { emoji: "💯", cat: "Attitude", tags: "perfect hundred true" },
  { emoji: "🤙", cat: "Attitude", tags: "call me bro" },
  { emoji: "🫡", cat: "Attitude", tags: "salute respect" },
  { emoji: "😂", cat: "Laugh", tags: "laugh tears funny joke" },
  { emoji: "🤣", cat: "Laugh", tags: "rolling laugh hilarious" },
  { emoji: "😹", cat: "Laugh", tags: "cat laugh funny" },
  { emoji: "🙃", cat: "Laugh", tags: "upside down weird" },
  { emoji: "😜", cat: "Laugh", tags: "tongue silly prank" },
  { emoji: "🤪", cat: "Laugh", tags: "crazy goofy wild" },
  { emoji: "😆", cat: "Laugh", tags: "grin laugh" },
  { emoji: "😝", cat: "Laugh", tags: "silly tongue fun" },
  { emoji: "🤭", cat: "Laugh", tags: "giggle oops laugh" },
  { emoji: "🫠", cat: "Laugh", tags: "melting awkward" },
  { emoji: "🥴", cat: "Laugh", tags: "woozy funny drunk" },
  { emoji: "🤡", cat: "Laugh", tags: "clown roast joke" },
  { emoji: "👀", cat: "Laugh", tags: "look watch drama" },
  { emoji: "🍿", cat: "Laugh", tags: "popcorn drama gossip" },
  { emoji: "🧨", cat: "Chaos", tags: "dynamite chaos explode" },
  { emoji: "⚡", cat: "Chaos", tags: "lightning fast energy" },
  { emoji: "🌪️", cat: "Chaos", tags: "storm tornado wild" },
  { emoji: "🎯", cat: "Chaos", tags: "target hit focus" },
  { emoji: "🎉", cat: "Chaos", tags: "party celebration confetti" },
  { emoji: "🚀", cat: "Chaos", tags: "rocket launch hype" },
  { emoji: "💫", cat: "Chaos", tags: "sparkle dizzy stars" },
  { emoji: "🌀", cat: "Chaos", tags: "spiral trance spin" },
  { emoji: "🪩", cat: "Chaos", tags: "disco party dance" },
  { emoji: "🎆", cat: "Chaos", tags: "fireworks blast" },
  { emoji: "🎪", cat: "Chaos", tags: "circus wild party" },
  { emoji: "❤️", cat: "Love", tags: "love heart romance" },
  { emoji: "💖", cat: "Love", tags: "sparkle heart cute" },
  { emoji: "💘", cat: "Love", tags: "heart arrow crush" },
  { emoji: "🥰", cat: "Love", tags: "in love sweet" },
  { emoji: "😍", cat: "Love", tags: "heart eyes wow" },
  { emoji: "😘", cat: "Love", tags: "kiss love" },
  { emoji: "💗", cat: "Love", tags: "heart pink" },
  { emoji: "💋", cat: "Love", tags: "lips kiss romance" },
  { emoji: "✨", cat: "Love", tags: "sparkles magic" },
  { emoji: "🫶", cat: "Love", tags: "heart hands" },
  { emoji: "💞", cat: "Love", tags: "hearts together" },
  { emoji: "🥂", cat: "Love", tags: "cheers celebration" }
];

const GIF_SEED = [
  { label: "Party", url: "https://media.giphy.com/media/3o6Zt481isNVuQI1l6/giphy.gif" },
  { label: "Laugh", url: "https://media.giphy.com/media/10JhviFuU2gWD6/giphy.gif" },
  { label: "Mic Drop", url: "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif" },
  { label: "Boom", url: "https://media.giphy.com/media/l0IylOPCNkiqOgMyA/giphy.gif" },
  { label: "Dance", url: "https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif" },
  { label: "Wow", url: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif" },
  { label: "Hype", url: "https://media.giphy.com/media/l0MYC0LajbaPoEADu/giphy.gif" },
  { label: "Win", url: "https://media.giphy.com/media/111ebonMs90YLu/giphy.gif" },
  { label: "Mad", url: "https://media.giphy.com/media/l1J9EdzfOSgfyueLm/giphy.gif" },
  { label: "Crazy", url: "https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif" },
  { label: "Clap", url: "https://media.giphy.com/media/nbvFVPiEiJH6JOGIok/giphy.gif" },
  { label: "Roast", url: "https://media.giphy.com/media/3o85xnoIXebk3xYx4Q/giphy.gif" },
  { label: "Celebrate", url: "https://media.giphy.com/media/3KC2jD2QcBOSc/giphy.gif" },
  { label: "Confetti", url: "https://media.giphy.com/media/26u4cqiYI30juCOGY/giphy.gif" },
  { label: "Dance Floor", url: "https://media.giphy.com/media/3ohzdIuqJoo8QdKlnW/giphy.gif" },
  { label: "Fire Party", url: "https://media.giphy.com/media/3ov9jNziFTMfzSumAw/giphy.gif" }
];

const SPARKLE_EMOJIS = ["✨", "⚡", "🎉", "💥", "💫", "🔥"];

const app = document.getElementById("app");
const cleanPath = window.location.pathname.replace(/\/+$/, "") || "/";
const searchParams = new URLSearchParams(window.location.search);
const hashPayload = (window.location.hash || "").replace(/^#/, "");
const isViewer = /^\/f\/[a-zA-Z0-9_-]{3,}$/.test(cleanPath) || searchParams.has("v") || (cleanPath === "/" && hashPayload);

if (isViewer) {
  renderViewer();
} else {
  renderAdmin();
}

function renderAdmin() {
  app.className = "admin-wrap";
  app.innerHTML = `
    <main class="card">
      <div class="header">
        <h1>FunLink Admin</h1>
        <div class="pill">Live preview + Multi effects</div>
      </div>
      <p class="sub">Pick emojis/GIFs/videos, combine multiple effects, preview instantly, then share a fun link.</p>

      <form id="form" class="grid">
        <section class="section">
          <h2 class="section-title">1) Message + Media</h2>
          <div class="row-2">
            <label>Admin Code
              <input id="adminCode" type="password" placeholder="Enter admin code" required />
            </label>
            <label>Short Text Line
              <input id="line" type="text" maxlength="120" placeholder="Example: for you" required />
            </label>
          </div>
          <div class="row-2">
            <label>Media Type
              <select id="mediaType">
                <option value="emoji">Emoji</option>
                <option value="gif">GIF</option>
                <option value="image">Image</option>
                <option value="short-video">Short Video</option>
              </select>
            </label>
            <label>Media URL or Emoji
              <input id="mediaSrc" type="text" placeholder="Emoji like 🖕 or URL to media" />
            </label>
          </div>
          <div class="row-2">
            <label>Upload Media (optional)
              <input id="mediaFile" type="file" accept="image/*,video/*" />
            </label>
            <label>Background
              <input id="background" type="text" placeholder="#111827 or linear-gradient(...)" />
            </label>
          </div>
          <div class="preview" id="selectionPreview">No media selected</div>
        </section>

        <section class="section">
          <h2 class="section-title">2) Effects + Controls</h2>
          <label>Motion Effects (select multiple)</label>
          <div id="motionFx" class="fx-picks"></div>

          <label>Opening Effects (select multiple)</label>
          <div id="openFx" class="fx-picks"></div>

          <div class="row-3">
            <label>Speed
              <input id="speed" type="range" min="0.6" max="2" step="0.1" value="1" />
              <div class="inline-row"><span>Slow</span><strong id="speedVal">1.0x</strong><span>Fast</span></div>
            </label>
            <label>Density
              <input id="density" type="range" min="0.5" max="2.4" step="0.1" value="1" />
              <div class="inline-row"><span>Less</span><strong id="densityVal">1.0x</strong><span>More</span></div>
            </label>
            <label>Intensity
              <input id="intensity" type="range" min="0.5" max="2.4" step="0.1" value="1" />
              <div class="inline-row"><span>Chill</span><strong id="intensityVal">1.0x</strong><span>Wild</span></div>
            </label>
          </div>

          <div class="row-2">
            <label>Size
              <input id="size" type="range" min="0.6" max="1.8" step="0.1" value="1" />
              <div class="inline-row"><span>Small</span><strong id="sizeVal">1.0x</strong><span>Big</span></div>
            </label>
            <label>Tilt Spread
              <input id="tilt" type="range" min="0.3" max="2.2" step="0.1" value="1" />
              <div class="inline-row"><span>Straight</span><strong id="tiltVal">1.0x</strong><span>Crazy</span></div>
            </label>
          </div>

          <div class="toggle-row">
            <label><input id="sparkles" type="checkbox" checked /> Sparkles overlay</label>
            <label><input id="glow" type="checkbox" /> Glow on media</label>
          </div>
        </section>

        <section class="section">
          <h2 class="section-title">3) Emoji / GIF Keyboard</h2>
          <div class="keyboard-tabs">
            <button class="tab-btn active" id="tabEmoji" type="button">Emoji Keyboard</button>
            <button class="tab-btn" id="tabGif" type="button">GIF Search</button>
          </div>

          <div id="emojiPane">
            <label>Search Emoji
              <input id="emojiSearch" type="text" placeholder="middle, funny, heart, fire..." />
            </label>
            <div class="emoji-cats" id="emojiCats"></div>
            <div class="emoji-grid" id="emojiGrid"></div>
          </div>

          <div id="gifPane" class="hidden">
            <div class="row-2">
              <label>GIF Search
                <input id="gifSearch" type="text" value="party" placeholder="party, roast, dance..." />
              </label>
              <label>Giphy API key (optional)
                <input id="giphyKey" type="text" placeholder="leave empty for demo key" />
              </label>
            </div>
            <div class="row-2">
              <button type="button" id="gifLoadBtn" class="btn-alt">Search GIFs</button>
              <button type="button" id="gifPartyBtn">Load Party GIFs</button>
            </div>
            <div id="gifStatus" class="warn">Loading GIFs...</div>
            <div class="gif-grid" id="gifGrid"></div>
          </div>
        </section>

        <section class="section">
          <h2 class="section-title">4) Live Preview</h2>
          <div id="livePreview" class="preview-stage"></div>
          <div class="tiny-note">Preview updates automatically while you type/select/upload.</div>
        </section>

        <div class="toolbar">
          <button type="button" id="middlePreset" class="btn-danger">Middle Finger Preset</button>
          <button type="button" id="partyPreset" class="btn-alt">Party Preset</button>
          <button type="button" id="surprisePreset" class="btn-ghost">Surprise Me</button>
          <button type="submit">Create FunLink</button>
        </div>
      </form>

      <section id="result" class="result hidden"></section>
      <div class="warn">For shorter links and faster load, prefer media URLs over large file uploads.</div>
    </main>
  `;

  const refs = {
    form: document.getElementById("form"),
    result: document.getElementById("result"),
    line: document.getElementById("line"),
    mediaType: document.getElementById("mediaType"),
    mediaSrc: document.getElementById("mediaSrc"),
    mediaFile: document.getElementById("mediaFile"),
    background: document.getElementById("background"),
    speed: document.getElementById("speed"),
    density: document.getElementById("density"),
    intensity: document.getElementById("intensity"),
    size: document.getElementById("size"),
    tilt: document.getElementById("tilt"),
    sparkles: document.getElementById("sparkles"),
    glow: document.getElementById("glow"),
    selectionPreview: document.getElementById("selectionPreview"),
    livePreview: document.getElementById("livePreview")
  };

  buildEffectPills("motionFx", MOTION_EFFECTS, DEFAULTS.fx, "motionFxInput");
  buildEffectPills("openFx", OPEN_EFFECTS, DEFAULTS.ox, "openFxInput");
  bindSliderValue("speed", "speedVal");
  bindSliderValue("density", "densityVal");
  bindSliderValue("intensity", "intensityVal");
  bindSliderValue("size", "sizeVal");
  bindSliderValue("tilt", "tiltVal");
  setupKeyboard(refs);
  setupPresets(refs);

  refs.line.value = DEFAULTS.line;
  refs.mediaType.value = DEFAULTS.mediaType;
  refs.mediaSrc.value = DEFAULTS.mediaSrc;
  refs.background.value = DEFAULTS.background;

  let previewObjectUrl = "";
  let previewTimer = 0;

  function queuePreview() {
    if (previewTimer) clearTimeout(previewTimer);
    previewTimer = window.setTimeout(async () => {
      try {
        await renderSelectionPreview(refs, previewObjectUrl, (url) => { previewObjectUrl = url; });
        const payload = await buildPayload(refs, false, previewObjectUrl, (url) => { previewObjectUrl = url; });
        renderScene(refs.livePreview, payload, true);
      } catch (err) {
        console.error("Preview error", err);
      }
    }, 60);
  }

  refs.form.addEventListener("input", queuePreview);
  refs.form.addEventListener("change", queuePreview);

  refs.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const adminCode = document.getElementById("adminCode").value.trim();
    if (adminCode !== ADMIN_CODE) {
      setResult(refs.result, "Wrong admin code.", false);
      return;
    }

    try {
      const payload = await buildPayload(refs, true, previewObjectUrl, (url) => { previewObjectUrl = url; });
      if (!payload.ms) {
        setResult(refs.result, "Add media URL, emoji, or upload a file.", false);
        return;
      }

      const id = makeId();
      const encoded = encodePayload(payload);
      const safeLink = `${window.location.origin}/?v=${id}#${encoded}`;
      const prettyLink = `${window.location.origin}/f/${id}#${encoded}`;

      if (safeLink.length > 1900) {
        setResult(refs.result, "Link is too long. Use smaller uploads or media URL.", false);
        return;
      }
      setShareResult(refs.result, safeLink, prettyLink);
    } catch (err) {
      setResult(refs.result, err.message || "Create failed", false);
    }
  });

  queuePreview();
}

function setupKeyboard(refs) {
  const tabEmoji = document.getElementById("tabEmoji");
  const tabGif = document.getElementById("tabGif");
  const emojiPane = document.getElementById("emojiPane");
  const gifPane = document.getElementById("gifPane");
  const emojiCats = document.getElementById("emojiCats");
  const emojiGrid = document.getElementById("emojiGrid");
  const emojiSearch = document.getElementById("emojiSearch");
  const gifGrid = document.getElementById("gifGrid");
  const gifSearch = document.getElementById("gifSearch");
  const gifLoadBtn = document.getElementById("gifLoadBtn");
  const gifPartyBtn = document.getElementById("gifPartyBtn");
  const gifStatus = document.getElementById("gifStatus");
  const giphyKey = document.getElementById("giphyKey");

  let activeCategory = "All";
  let gifs = GIF_SEED.slice();

  const categories = ["All"].concat(Array.from(new Set(EMOJI_DB.map((x) => x.cat))));
  categories.forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `cat-chip${cat === activeCategory ? " active" : ""}`;
    b.textContent = cat;
    b.addEventListener("click", () => {
      activeCategory = cat;
      refreshCategories();
      renderEmoji();
    });
    emojiCats.appendChild(b);
  });

  function refreshCategories() {
    const chips = emojiCats.querySelectorAll(".cat-chip");
    chips.forEach((chip) => {
      chip.classList.toggle("active", chip.textContent === activeCategory);
    });
  }

  function renderEmoji() {
    const term = emojiSearch.value.trim().toLowerCase();
    emojiGrid.innerHTML = "";
    EMOJI_DB.filter((item) => {
      const inCategory = activeCategory === "All" || item.cat === activeCategory;
      const inSearch = !term || item.tags.toLowerCase().includes(term) || item.emoji.includes(term);
      return inCategory && inSearch;
    }).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "emoji-btn";
      btn.textContent = item.emoji;
      btn.addEventListener("click", () => {
        refs.mediaType.value = "emoji";
        refs.mediaSrc.value = item.emoji;
        refs.form.dispatchEvent(new Event("input"));
      });
      emojiGrid.appendChild(btn);
    });
  }

  function renderGifs(list) {
    gifGrid.innerHTML = "";
    list.forEach((gif) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gif-btn";

      const img = document.createElement("img");
      img.src = gif.url;
      img.alt = gif.label;
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";

      const cap = document.createElement("div");
      cap.className = "gif-cap";
      cap.textContent = gif.label;

      btn.appendChild(img);
      btn.appendChild(cap);
      btn.addEventListener("click", () => {
        refs.mediaType.value = "gif";
        refs.mediaSrc.value = gif.url;
        refs.form.dispatchEvent(new Event("input"));
      });

      gifGrid.appendChild(btn);
    });
  }

  async function loadGifs(query) {
    const q = (query || "party").trim() || "party";
    const key = (giphyKey.value || "").trim() || GIPHY_API_KEY_FALLBACK;
    gifStatus.textContent = `Loading GIFs for "${q}"...`;
    try {
      const url = `https://api.giphy.com/v1/gifs/search?api_key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&limit=48&rating=pg-13&lang=en`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("giphy request failed");
      const payload = await response.json();
      const rows = Array.isArray(payload.data) ? payload.data : [];
      gifs = rows.map((item) => {
        const images = item && item.images ? item.images : {};
        const down = images.downsized_medium || {};
        const fixed = images.fixed_width || {};
        const original = images.original || {};
        return {
          label: (item.title || q).slice(0, 42),
          url: down.url || fixed.url || original.url || ""
        };
      }).filter((x) => x.url);
      if (!gifs.length) throw new Error("no gifs");
      renderGifs(gifs);
      gifStatus.textContent = `Loaded ${gifs.length} GIFs for "${q}".`;
    } catch {
      const fallback = GIF_SEED.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
      gifs = fallback.length ? fallback : GIF_SEED.slice();
      renderGifs(gifs);
      gifStatus.textContent = "Could not load from Giphy; showing fallback GIF list.";
    }
  }

  tabEmoji.addEventListener("click", () => {
    tabEmoji.classList.add("active");
    tabGif.classList.remove("active");
    emojiPane.classList.remove("hidden");
    gifPane.classList.add("hidden");
  });

  tabGif.addEventListener("click", () => {
    tabGif.classList.add("active");
    tabEmoji.classList.remove("active");
    gifPane.classList.remove("hidden");
    emojiPane.classList.add("hidden");
  });

  emojiSearch.addEventListener("input", renderEmoji);
  gifLoadBtn.addEventListener("click", () => loadGifs(gifSearch.value));
  gifPartyBtn.addEventListener("click", () => {
    gifSearch.value = "party";
    loadGifs("party");
  });
  gifSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      loadGifs(gifSearch.value);
    }
  });

  renderEmoji();
  renderGifs(gifs);
  loadGifs("party");
}
function setupPresets(refs) {
  document.getElementById("middlePreset").addEventListener("click", () => {
    refs.line.value = "For you";
    refs.mediaType.value = "emoji";
    refs.mediaSrc.value = "🖕";
    refs.background.value = "linear-gradient(135deg, #09090b 0%, #7f1d1d 100%)";
    refs.speed.value = "1.2";
    refs.density.value = "1.6";
    refs.intensity.value = "1.5";
    refs.size.value = "1.1";
    refs.tilt.value = "1.5";
    refs.sparkles.checked = true;
    refs.glow.checked = false;
    setCheckedValues("motionFx", ["random-rotate", "shake", "pulse"]);
    setCheckedValues("openFx", ["pop", "flash", "swirl"]);
    refreshSliderLabels();
    refs.form.dispatchEvent(new Event("input"));
  });

  document.getElementById("partyPreset").addEventListener("click", () => {
    refs.line.value = "Party mode";
    refs.mediaType.value = "gif";
    refs.mediaSrc.value = GIF_SEED[0].url;
    refs.background.value = "linear-gradient(140deg, #111827 0%, #1d4ed8 55%, #14532d 100%)";
    refs.speed.value = "1.3";
    refs.density.value = "1.4";
    refs.intensity.value = "1.3";
    refs.size.value = "1.1";
    refs.tilt.value = "1.1";
    refs.sparkles.checked = true;
    refs.glow.checked = true;
    setCheckedValues("motionFx", ["spin", "floating", "zoom"]);
    setCheckedValues("openFx", ["flash", "drop", "flip"]);
    refreshSliderLabels();
    refs.form.dispatchEvent(new Event("input"));
  });

  document.getElementById("surprisePreset").addEventListener("click", () => {
    const randomEmoji = EMOJI_DB[Math.floor(Math.random() * EMOJI_DB.length)].emoji;
    refs.line.value = "Surprise drop";
    refs.mediaType.value = "emoji";
    refs.mediaSrc.value = randomEmoji;
    refs.background.value = randomGradient();
    refs.speed.value = (0.8 + Math.random() * 0.9).toFixed(1);
    refs.density.value = (0.9 + Math.random() * 1.1).toFixed(1);
    refs.intensity.value = (0.8 + Math.random() * 1.2).toFixed(1);
    refs.size.value = (0.8 + Math.random() * 0.8).toFixed(1);
    refs.tilt.value = (0.8 + Math.random() * 1.2).toFixed(1);
    refs.sparkles.checked = Math.random() > 0.3;
    refs.glow.checked = Math.random() > 0.5;
    const fx = shuffle(MOTION_EFFECTS.map((x) => x.id)).slice(0, 3);
    const ox = shuffle(OPEN_EFFECTS.map((x) => x.id)).slice(0, 3);
    setCheckedValues("motionFx", fx);
    setCheckedValues("openFx", ox);
    refreshSliderLabels();
    refs.form.dispatchEvent(new Event("input"));
  });
}

function renderViewer() {
  app.className = "viewer";
  app.innerHTML = `<div class="status" id="status">Loading FunLink...</div>`;
  const status = document.getElementById("status");
  const token = (window.location.hash || "").replace(/^#/, "");
  if (!token) {
    status.textContent = "Missing fun data in this link.";
    return;
  }

  let payload;
  try {
    payload = decodePayload(token);
  } catch {
    status.textContent = "Invalid or corrupted fun link.";
    return;
  }

  const normalized = normalizePayload(payload);
  app.innerHTML = "";
  renderScene(app, normalized, false);
}

async function buildPayload(refs, forShare, previewObjectUrl, setPreviewUrl) {
  const mediaType = refs.mediaType.value;
  const text = refs.line.value.trim().slice(0, 120);
  if (!text) throw new Error("Text line is required.");

  let mediaSrc = refs.mediaSrc.value.trim();
  const file = refs.mediaFile.files[0];

  if (file) {
    if (forShare) {
      if (file.size > 320 * 1024) {
        throw new Error("Upload too large for frontend-only link. Keep it <= 320KB.");
      }
      mediaSrc = await fileToDataUrl(file);
    } else {
      if (previewObjectUrl) {
        mediaSrc = previewObjectUrl;
      } else {
        const objectUrl = URL.createObjectURL(file);
        setPreviewUrl(objectUrl);
        mediaSrc = objectUrl;
      }
    }
  }

  if (mediaType === "emoji" && !mediaSrc) mediaSrc = "🖕";
  const effects = sanitizeList(getCheckedValues("motionFx"), ALLOWED_MOTION, DEFAULTS.fx);
  const opening = sanitizeList(getCheckedValues("openFx"), ALLOWED_OPEN, DEFAULTS.ox);

  return {
    l: text,
    mt: mediaType,
    ms: mediaSrc,
    b: refs.background.value.trim() || DEFAULTS.background,
    sp: clampNum(refs.speed.value, 0.6, 2.4, 1),
    dn: clampNum(refs.density.value, 0.5, 2.4, 1),
    it: clampNum(refs.intensity.value, 0.5, 2.4, 1),
    sz: clampNum(refs.size.value, 0.6, 1.8, 1),
    tl: clampNum(refs.tilt.value, 0.3, 2.2, 1),
    fx: effects,
    ox: opening,
    sk: Boolean(refs.sparkles.checked),
    gl: Boolean(refs.glow.checked)
  };
}

async function renderSelectionPreview(refs, previewObjectUrl, setPreviewUrl) {
  refs.selectionPreview.innerHTML = "";
  const type = refs.mediaType.value;
  const src = refs.mediaSrc.value.trim();
  const file = refs.mediaFile.files[0];

  if (file) {
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = objectUrl;
      video.muted = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      refs.selectionPreview.appendChild(video);
      return;
    }
    const img = document.createElement("img");
    img.src = objectUrl;
    img.alt = "preview";
    refs.selectionPreview.appendChild(img);
    return;
  }

  if (previewObjectUrl) {
    URL.revokeObjectURL(previewObjectUrl);
    setPreviewUrl("");
  }

  if (!src) {
    refs.selectionPreview.textContent = "No media selected";
    return;
  }

  if (type === "emoji") {
    const span = document.createElement("span");
    span.textContent = src;
    refs.selectionPreview.appendChild(span);
    return;
  }

  if (type === "short-video") {
    const video = document.createElement("video");
    video.src = src;
    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    refs.selectionPreview.appendChild(video);
    return;
  }

  const img = document.createElement("img");
  img.src = src;
  img.alt = "preview";
  refs.selectionPreview.appendChild(img);
}

function renderScene(container, payload, previewMode) {
  const data = normalizePayload(payload);
  container.style.background = data.b;
  if (!previewMode) document.body.style.background = data.b;
  container.innerHTML = "";

  const title = document.createElement("h1");
  title.className = "title";
  title.textContent = data.l;
  container.appendChild(title);

  const base = data.mt === "emoji" ? 24 : data.mt === "short-video" ? 8 : 12;
  const count = Math.max(3, Math.min(previewMode ? 22 : 60, Math.round(base * data.dn * (previewMode ? 0.45 : 1))));
  const widthMin = previewMode ? 8 : 4;
  const widthMax = previewMode ? 92 : 94;
  const topMin = previewMode ? 18 : 14;
  const topMax = previewMode ? 88 : 92;

  const openList = data.ox.filter((x) => x !== "flash");
  for (let i = 0; i < count; i += 1) {
    const item = document.createElement("div");
    item.className = "item";
    const rot = rand(-38 * data.tl * data.it, 38 * data.tl * data.it);
    const scale = data.sz * rand(0.82, 1.18);
    item.style.left = `${rand(widthMin, widthMax)}%`;
    item.style.top = `${rand(topMin, topMax)}%`;
    item.style.transform = `translate(-50%, -50%) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(2)})`;

    const entry = document.createElement("div");
    const openChoice = openList.length ? openList[Math.floor(Math.random() * openList.length)] : "none";
    entry.className = `entry open-${openChoice}`;
    entry.style.setProperty("--open-dur", `${(rand(0.42, 0.95) / data.sp).toFixed(2)}s`);

    const mediaNode = createMediaNode(data.mt, data.ms, previewMode);
    const chosenEffects = pickEffects(data.fx, 3);
    const stacked = stackMotionEffects(mediaNode, chosenEffects, data);
    if (data.gl) stacked.classList.add("glow");

    entry.appendChild(stacked);
    item.appendChild(entry);
    container.appendChild(item);
  }

  if (data.sk) addSparkles(container, previewMode ? 12 : 28);
  if (data.ox.includes("flash")) {
    const overlay = document.createElement("div");
    overlay.className = "flash-overlay";
    container.appendChild(overlay);
  }
}

function createMediaNode(type, src, previewMode) {
  if (type === "emoji") {
    const span = document.createElement("span");
    span.className = "media-emoji";
    span.textContent = src || "🖕";
    return span;
  }

  if (type === "short-video") {
    const video = document.createElement("video");
    video.className = "media-video";
    video.src = src;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = previewMode ? "none" : "metadata";
    return video;
  }

  const img = document.createElement("img");
  img.className = "media-image";
  img.src = src;
  img.alt = "fun media";
  img.loading = previewMode ? "lazy" : "eager";
  img.decoding = "async";
  return img;
}

function stackMotionEffects(mediaNode, effects, payload) {
  let node = mediaNode;
  const list = effects.length ? effects : DEFAULTS.fx;
  for (let i = 0; i < list.length; i += 1) {
    const fx = list[i];
    const wrapper = document.createElement("div");
    wrapper.className = "motion-wrap";
    wrapper.style.setProperty("--intensity", String(payload.it));
    const cfg = motionConfig(fx);
    const duration = (cfg.base / payload.sp) * rand(0.88, 1.12);
    wrapper.style.animation = `${cfg.key} ${duration.toFixed(2)}s ${cfg.timing} ${rand(0, 1.2).toFixed(2)}s infinite`;
    wrapper.appendChild(node);
    node = wrapper;
  }
  return node;
}

function motionConfig(effect) {
  switch (effect) {
    case "random-rotate": return { key: "mRotate", base: 2.2, timing: "ease-in-out" };
    case "bounce": return { key: "mBounce", base: 2.0, timing: "ease-in-out" };
    case "zoom": return { key: "mZoom", base: 2.2, timing: "ease-in-out" };
    case "spin": return { key: "mSpin", base: 2.8, timing: "linear" };
    case "floating": return { key: "mFloat", base: 3.1, timing: "ease-in-out" };
    case "shake": return { key: "mShake", base: 0.42, timing: "ease-in-out" };
    case "pulse": return { key: "mPulse", base: 1.6, timing: "ease-in-out" };
    case "swing": return { key: "mSwing", base: 1.9, timing: "ease-in-out" };
    case "jello": return { key: "mJello", base: 1.7, timing: "ease-in-out" };
    case "drift": return { key: "mDrift", base: 3.6, timing: "ease-in-out" };
    default: return { key: "mFloat", base: 3.0, timing: "ease-in-out" };
  }
}
function addSparkles(container, count) {
  const layer = document.createElement("div");
  layer.className = "sparkle-layer";
  for (let i = 0; i < count; i += 1) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = SPARKLE_EMOJIS[Math.floor(Math.random() * SPARKLE_EMOJIS.length)];
    s.style.left = `${rand(0, 98)}%`;
    s.style.top = `${rand(20, 95)}%`;
    s.style.animationDelay = `${rand(0, 1.6).toFixed(2)}s`;
    s.style.animationDuration = `${rand(1.8, 3.4).toFixed(2)}s`;
    s.style.fontSize = `${rand(0.8, 1.4).toFixed(2)}rem`;
    layer.appendChild(s);
  }
  container.appendChild(layer);
}

function setShareResult(resultEl, safeLink, prettyLink) {
  resultEl.classList.remove("hidden");
  resultEl.style.borderColor = "rgba(34,197,94,.45)";
  resultEl.style.background = "rgba(34,197,94,.12)";
  resultEl.innerHTML = `
    <div class="share-box">
      <div class="share-line">
        <div class="share-title">Share this (works everywhere)</div>
        <input class="share-url" id="safeUrl" readonly value="${escapeHtml(safeLink)}" />
        <div class="share-actions">
          <button type="button" data-copy="safeUrl">Copy Link</button>
          <button type="button" class="btn-ghost" data-open="${escapeHtml(safeLink)}">Open</button>
        </div>
      </div>
      <div class="share-line">
        <div class="share-title">Pretty link (needs Netlify SPA redirect)</div>
        <input class="share-url" id="prettyUrl" readonly value="${escapeHtml(prettyLink)}" />
        <div class="share-actions">
          <button type="button" data-copy="prettyUrl">Copy Pretty Link</button>
          <button type="button" class="btn-ghost" data-open="${escapeHtml(prettyLink)}">Open</button>
        </div>
      </div>
    </div>
  `;

  resultEl.querySelectorAll("button[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.getAttribute("data-copy");
      const target = document.getElementById(id);
      const value = target ? target.value : "";
      const ok = await copyText(value);
      button.textContent = ok ? "Copied" : "Copy failed";
      window.setTimeout(() => {
        button.textContent = id === "safeUrl" ? "Copy Link" : "Copy Pretty Link";
      }, 1200);
    });
  });

  resultEl.querySelectorAll("button[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const href = button.getAttribute("data-open");
      if (href) window.open(href, "_blank", "noopener,noreferrer");
    });
  });
}

function setResult(resultEl, message, ok) {
  resultEl.classList.remove("hidden");
  resultEl.style.borderColor = ok ? "rgba(34,197,94,.45)" : "rgba(244,63,94,.5)";
  resultEl.style.background = ok ? "rgba(34,197,94,.12)" : "rgba(244,63,94,.14)";
  resultEl.textContent = message;
}

function buildEffectPills(containerId, items, selected, inputClass) {
  const box = document.getElementById(containerId);
  box.innerHTML = "";
  items.forEach((item) => {
    const label = document.createElement("label");
    label.className = "fx-pill";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = item.id;
    input.className = inputClass;
    input.checked = selected.includes(item.id);
    const span = document.createElement("span");
    span.textContent = item.label;
    label.appendChild(input);
    label.appendChild(span);
    syncFxPill(label, input.checked);
    input.addEventListener("change", () => syncFxPill(label, input.checked));
    box.appendChild(label);
  });
}

function syncFxPill(label, active) {
  if (label) label.classList.toggle("active", Boolean(active));
}

function getCheckedValues(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return [];
  return Array.from(container.querySelectorAll("input[type='checkbox']:checked")).map((x) => x.value);
}

function setCheckedValues(containerId, values) {
  const wanted = new Set(values);
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.checked = wanted.has(input.value);
    syncFxPill(input.closest(".fx-pill"), input.checked);
  });
}

function normalizePayload(raw) {
  const mediaType = sanitizeMediaType(raw.mt);
  const motion = sanitizeList(Array.isArray(raw.fx) ? raw.fx : [raw.a], ALLOWED_MOTION, DEFAULTS.fx);
  const openingSource = Array.isArray(raw.ox) ? raw.ox : [raw.oe];
  const opening = sanitizeList(openingSource, ALLOWED_OPEN, DEFAULTS.ox);
  return {
    l: String(raw.l || DEFAULTS.line).slice(0, 120),
    mt: mediaType,
    ms: String(raw.ms || DEFAULTS.mediaSrc).slice(0, 20000),
    b: String(raw.b || DEFAULTS.background).slice(0, 220),
    sp: clampNum(raw.sp, 0.6, 2.4, DEFAULTS.speed),
    dn: clampNum(raw.dn, 0.5, 2.4, DEFAULTS.density),
    it: clampNum(raw.it, 0.5, 2.4, DEFAULTS.intensity),
    sz: clampNum(raw.sz, 0.6, 1.8, DEFAULTS.size),
    tl: clampNum(raw.tl, 0.3, 2.2, DEFAULTS.tilt),
    fx: motion,
    ox: opening,
    sk: typeof raw.sk === "boolean" ? raw.sk : DEFAULTS.sparkles,
    gl: typeof raw.gl === "boolean" ? raw.gl : DEFAULTS.glow
  };
}

function sanitizeMediaType(type) {
  return (type === "emoji" || type === "gif" || type === "image" || type === "short-video") ? type : "emoji";
}

function sanitizeList(values, allowedSet, fallback) {
  const list = Array.isArray(values) ? values : [];
  const clean = list.filter((x) => allowedSet.has(x));
  return clean.length ? clean : fallback.slice();
}

function pickEffects(list, maxCount) {
  const source = list.length ? list.slice() : DEFAULTS.fx.slice();
  const n = Math.min(maxCount, source.length);
  return shuffle(source).slice(0, n);
}

function bindSliderValue(sliderId, outputId) {
  const slider = document.getElementById(sliderId);
  const output = document.getElementById(outputId);
  if (!slider || !output) return;
  const sync = () => {
    output.textContent = `${Number(slider.value).toFixed(1)}x`;
  };
  slider.addEventListener("input", sync);
  sync();
}

function refreshSliderLabels() {
  ["speed", "density", "intensity", "size", "tilt"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.dispatchEvent(new Event("input"));
  });
}

function randomGradient() {
  const colors = [
    ["#111827", "#1d4ed8", "#14532d"],
    ["#09090b", "#7f1d1d", "#3f0f46"],
    ["#0f172a", "#0b3b66", "#134e4a"],
    ["#1e1b4b", "#7c2d12", "#164e63"]
  ];
  const pick = colors[Math.floor(Math.random() * colors.length)];
  return `linear-gradient(140deg, ${pick[0]} 0%, ${pick[1]} 50%, ${pick[2]} 100%)`;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

async function copyText(value) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "true");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return Boolean(ok);
  } catch {
    return false;
  }
}

function makeId() {
  return Math.random().toString(36).slice(2, 8);
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function clampNum(value, min, max, fallback) {
  const n = Number(value);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function shuffle(arr) {
  const clone = arr.slice();
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = clone[i];
    clone[i] = clone[j];
    clone[j] = tmp;
  }
  return clone;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;");
}

function encodePayload(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodePayload(token) {
  const base = token.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base + "===".slice((base.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}
