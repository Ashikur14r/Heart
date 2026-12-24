/* ============================================================================
   Romantic Cinema — Built From Scratch
   3 Distinct Artworks:
     - Rose      : Realistic velvet blooming rose + veined leaves + dew + side poetry
     - Butterfly : Realistic iridescent swallowtail butterfly + flutter + side poetry
     - Heart     : Iconic typographic word-by-word heart (Shayari / 20 Lang / Silk)
   Audio: Ruposh OST — "Teri Nazron Ke Sadke Main Jaan Waar Dunga" (FAb39v8bkAg)
          trimmed to start at 1:27 (87s) for a 42s chorus loop (+ local MP3 trim).
   ============================================================================ */

(() => {
  "use strict";

  const YT_VIDEO_ID = "FAb39v8bkAg"; // Ruposh OST - Teri Nazron Ke Sadke (Wajhi Farooki)
  const STORAGE_KEY = "romantic_cinema_story_v22";
  try { localStorage.removeItem("romantic_cinema_story_v21"); } catch (_) {}

  // --------------------------------------------------------------------------
  // Palettes, Presets & Phrase Banks
  // --------------------------------------------------------------------------
  const THEMES = {
    crimson: {
      name: "Velvet Red",
      bgTop: "#110409",
      bgBot: "#040104",
      spot: "rgba(175, 22, 56, 0.24)",
      petalDark: [36, 4, 14],
      petalMid: [158, 12, 42],
      petalLight: [228, 36, 76],
      petalRim: [255, 138, 168],
      wingOuter: [18, 6, 14],
      wingMid: [195, 28, 68],
      wingInner: [255, 150, 110],
      wingAccent: "#ffe4b5",
      outline: "#ff4d84",
      outlineGlow: "rgba(255, 46, 109, 0.55)",
      coreRgb: [165, 22, 65],
      edgeRgb: [255, 132, 178],
      spark: "#ffe6ef",
      bokeh: "rgba(255, 165, 190, 0.28)",
    },
    rose: {
      name: "Blush Rose",
      bgTop: "#140610",
      bgBot: "#050206",
      spot: "rgba(215, 78, 135, 0.22)",
      petalDark: [62, 14, 38],
      petalMid: [196, 62, 118],
      petalLight: [246, 126, 172],
      petalRim: [255, 206, 226],
      wingOuter: [26, 10, 24],
      wingMid: [224, 92, 152],
      wingInner: [255, 204, 222],
      wingAccent: "#fff4f8",
      outline: "#ff80b5",
      outlineGlow: "rgba(255, 111, 165, 0.55)",
      coreRgb: [195, 52, 115],
      edgeRgb: [255, 188, 220],
      spark: "#fff2f8",
      bokeh: "rgba(255, 195, 222, 0.28)",
    },
    amethyst: {
      name: "Royal Violet",
      bgTop: "#0c0518",
      bgBot: "#030107",
      spot: "rgba(120, 52, 210, 0.24)",
      petalDark: [28, 8, 56],
      petalMid: [112, 42, 188],
      petalLight: [176, 98, 242],
      petalRim: [232, 192, 255],
      wingOuter: [14, 8, 32],
      wingMid: [72, 118, 238],
      wingInner: [168, 115, 255],
      wingAccent: "#e8f6ff",
      outline: "#cb7aff",
      outlineGlow: "rgba(196, 107, 255, 0.55)",
      coreRgb: [122, 46, 198],
      edgeRgb: [232, 180, 255],
      spark: "#f8ecff",
      bokeh: "rgba(205, 168, 255, 0.28)",
    },
    ember: {
      name: "Sunset Amber",
      bgTop: "#140805",
      bgBot: "#050202",
      spot: "rgba(210, 82, 32, 0.24)",
      petalDark: [54, 14, 6],
      petalMid: [196, 66, 26],
      petalLight: [246, 134, 58],
      petalRim: [255, 216, 152],
      wingOuter: [22, 10, 6],
      wingMid: [228, 98, 24],
      wingInner: [255, 198, 72],
      wingAccent: "#fff6d6",
      outline: "#ff8754",
      outlineGlow: "rgba(255, 123, 71, 0.55)",
      coreRgb: [195, 58, 28],
      edgeRgb: [255, 205, 140],
      spark: "#fff2df",
      bokeh: "rgba(255, 195, 130, 0.28)",
    },
    gold: {
      name: "Champagne",
      bgTop: "#120d05",
      bgBot: "#040301",
      spot: "rgba(195, 145, 48, 0.22)",
      petalDark: [56, 36, 10],
      petalMid: [178, 124, 38],
      petalLight: [236, 192, 96],
      petalRim: [255, 242, 196],
      wingOuter: [24, 18, 8],
      wingMid: [208, 152, 48],
      wingInner: [255, 228, 138],
      wingAccent: "#fffbe8",
      outline: "#f8cc68",
      outlineGlow: "rgba(245, 197, 90, 0.55)",
      coreRgb: [175, 115, 28],
      edgeRgb: [255, 236, 175],
      spark: "#fffbe8",
      bokeh: "rgba(255, 230, 160, 0.28)",
    },
  };

  const SHAPE_META = {
    rose: { label: "Velvet Rose", icon: "🌹", file: "love_rose.py", verb: "blooming velvet rose" },
    butterfly: { label: "Butterfly", icon: "🦋", file: "love_butterfly.py", verb: "painting iridescent butterfly" },
    heart: { label: "Velvet Heart", icon: "❤", file: "love_heart.py", verb: "sculpting velvet heart" },
  };
  const SHAPE_ORDER = ["heart", "rose", "butterfly"];

  const VELVET_LOVE_WORDS = [
    "My Sunshine", "My Love", "Jaan", "Sweetheart", "Meri Duniya",
    "Forever", "My Heart", "Sukoon", "Soulmate", "Always",
    "Beloved", "Hamesha", "My Angel", "Dil Se", "Meri Jaan",
    "Tum Hi Ho", "Only You", "My World",
  ];

  const LANGUAGES_20 = [
    "I love you", "मैं तुमसे प्यार करता हूँ", "Je t'aime", "Te amo", "愛してる",
    "사랑해", "Ich liebe dich", "Ti amo", "Eu te amo", "我爱你",
    "أحبك", "Seni seviyorum", "Я тебя люблю", "Ik hou van jou", "Kocham cię",
    "Σ' αγαπώ", "Jag älskar dig", "Anh yêu em", "Aku cinta kamu", "ฉันรักเธอ",
  ];

  const SHAYARI_LINES = [
    "Teri nazron ke sadke", "Main jaan waar dunga", "Tu jo keh de to",
    "Usko hi haq maan lunga", "Har dhadkan teri", "Tum hi ho",
    "Mohabbat", "Mera ishq", "Sadaa tumhara", "Dil se",
    "Meri jaan", "Hamesha", "Bas tum", "Teri muskaan", "Sukoon ho tum",
  ];

  // Exact 4-line Ruposh OST chorus (.lrc cadence: 6.0s / 5.5s / 6.0s / 6.5s)
  // Can also be millisecond-synced live via Edit Story -> "⏱ Tap-to-Sync Words"
  const DEFAULT_SYNCED_LYRICS = [
    {
      at: 0.75,
      text: "Teri nazron ke sadke, yeh jaan vaar doonga",
      words: [
        [0.75, "Teri"], [1.3, "nazron"], [1.85, "ke"], [2.3, "sadke,"],
        [3.15, "yeh"], [3.7, "jaan"], [4.4, "vaar"], [5.1, "doonga"],
      ],
    },
    {
      at: 6.0,
      text: "Tu jo keh de toh apna jahan vaar doonga",
      words: [
        [6.0, "Tu"], [6.5, "jo"], [7.0, "keh"], [7.5, "de"], [8.0, "toh"],
        [8.7, "apna"], [9.4, "jahan"], [10.1, "vaar"], [10.8, "doonga"],
      ],
    },
    {
      at: 11.5,
      text: "Maine maula se teri meri duniya hai maangi",
      words: [
        [11.5, "Maine"], [12.2, "maula"], [12.9, "se"], [13.5, "teri"],
        [14.2, "meri"], [14.9, "duniya"], [15.7, "hai"], [16.3, "maangi"],
      ],
    },
    {
      at: 17.5,
      text: "Woh jo likh de toh usko hi haq maan loonga",
      words: [
        [17.5, "Woh"], [18.0, "jo"], [18.6, "likh"], [19.2, "de"], [19.7, "toh"],
        [20.4, "usko"], [21.1, "hi"], [21.7, "haq"], [22.4, "maan"], [23.1, "loonga"],
      ],
    },
  ];
  let SYNCED_LYRICS = JSON.parse(JSON.stringify(DEFAULT_SYNCED_LYRICS));

  const SCRIPT_PRESETS = {
    nazron: {
      speakerA: "SHE",
      speakerB: "ME",
      partner: "You",
      lines: [
        "SHE: why do you always look at me like that?",
        "ME: because every time I see you, the whole world goes quiet.",
        "SHE: and what if the noise comes back?",
        "ME: then I’ll hold your hand tighter, until all you hear is us.",
        "SHE: you really carry all of that inside?",
        "ME: see for yourself — I poured every heartbeat into this, just for {partner}.",
      ],
      sidePoem: [
        "In a quiet world at midnight,",
        "every heartbeat calls for {partner}.",
        "Warm as a whispered prayer,",
        "bright as the first star —",
        "through every season and every lifetime,",
        "my heart belongs only to {partner}.",
      ],
      butterflyPoem: [
        "Every time you smile,",
        "butterflies wake inside my heart.",
        "Soft as a whisper,",
        "bright as the night sky —",
        "my favorite place in this world",
        "will always be beside {partner}.",
      ],
      act2Quote: "every word in there… is for me?",
      act3Quote: "every heartbeat in this sky belongs only to {partner}.",
    },
    latenight: {
      speakerA: "SHE",
      speakerB: "ME",
      partner: "You",
      lines: [
        "SHE: what are you making so late at night?",
        "ME: something alive, just for {partner}.",
        "SHE: show me.",
      ],
      sidePoem: [
        "In a quiet room at midnight,",
        "every line led back to {partner}.",
        "Soft as velvet,",
        "bright as the first light.",
      ],
      butterflyPoem: [
        "You walked into my quiet world,",
        "and painted it with color.",
        "Every gentle flutter,",
        "every heartbeat belongs to {partner}.",
      ],
      act2Quote: "it looks so real...",
      act3Quote: "every beat belongs to {partner}.",
    },
    forever: {
      speakerA: "SHE",
      speakerB: "ME",
      partner: "You",
      lines: [
        "SHE: how long will you stay?",
        "ME: as long as these petals keep breathing.",
        "SHE: promise?",
        "ME: every single stroke is yours.",
      ],
      sidePoem: [
        "Not just a moment,",
        "not just a season —",
        "a quiet promise written for {partner},",
        "petal by petal, forever.",
      ],
      butterflyPoem: [
        "Wherever the wind carries us,",
        "my wings will always find {partner}.",
        "Two hearts, one quiet sky,",
        "falling in love all over again.",
      ],
      act2Quote: "it's blooming right in front of me...",
      act3Quote: "made with all my heart, only for {partner}.",
    },
  };

  function makeDefaultState() {
    const p = SCRIPT_PRESETS.nazron;
    return {
      shape: "heart",
      style: "velvet",
      theme: "crimson",
      preset: "nazron",
      partner: p.partner,
      speakerA: p.speakerA,
      speakerB: p.speakerB,
      dialogue: p.lines.slice(),
      sidePoem: p.sidePoem.slice(),
      butterflyPoem: p.butterflyPoem.slice(),
      act2Quote: p.act2Quote,
      act3Quote: p.act3Quote,
      songStart: 115, // 1:55 in Ruposh OST (right where the vocal "Teri nazron ke sadke" begins)
      songDuration: 26, // 26-second synced 4-line chorus loop
      customLyrics: null,
    };
  }

  function loadPersistedState() {
    const base = makeDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        Object.assign(base, saved);
        if (!SHAPE_META[base.shape]) base.shape = "heart";
        if (!THEMES[base.theme]) base.theme = "crimson";
        if (Array.isArray(base.customLyrics) && base.customLyrics.length) {
          SYNCED_LYRICS = base.customLyrics;
        }
      }
    } catch (_) {}
    return base;
  }

  function savePersistedState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          shape: state.shape,
          style: state.style,
          theme: state.theme,
          preset: state.preset,
          partner: state.partner,
          speakerA: state.speakerA,
          speakerB: state.speakerB,
          dialogue: state.dialogue,
          sidePoem: state.sidePoem,
          butterflyPoem: state.butterflyPoem,
          act2Quote: state.act2Quote,
          act3Quote: state.act3Quote,
          songStart: state.songStart,
          songDuration: state.songDuration,
          customLyrics: state.customLyrics,
        })
      );
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // App State
  // --------------------------------------------------------------------------
  const state = Object.assign(loadPersistedState(), {
    act: 1,
    paused: false,
    splitOpen: false,
    elapsed: 0,
    actStartTime: 0,
    act2Duration: 9.2,

    musicOn: true,
    audioMode: "youtube", // "youtube" | "local"
    customAudioUrl: null,
    customAudioName: "",
  });

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("stage-canvas");
  const ctx = canvas.getContext("2d");

  const phaseLabel = document.getElementById("phase-label");
  const act1Overlay = document.getElementById("act1-overlay");
  const bloomPrompt = document.getElementById("bloom-prompt");
  const bloomLabelEl = document.getElementById("bloom-label");
  const dialogueSpeakerEl = document.getElementById("dialogue-speaker");
  const dialogueTextEl = document.getElementById("dialogue-text");
  const captionOverlay = document.getElementById("caption-overlay");
  const captionSpeakerEl = document.getElementById("caption-speaker");
  const captionQuoteEl = document.getElementById("caption-quote");
  const captionSubEl = document.getElementById("caption-sub");

  const sidePoemOverlay = document.getElementById("side-poem-overlay");
  const sidePoemKicker = document.getElementById("side-poem-kicker");
  const sidePoemLinesEl = document.getElementById("side-poem-lines");
  const sidePoemSign = document.getElementById("side-poem-sign");

  const btnShapeCycle = document.getElementById("btn-shape-cycle");
  const shapePillIcon = document.getElementById("shape-pill-icon");
  const shapePillText = document.getElementById("shape-pill-text");
  const btnSound = document.getElementById("btn-sound");
  const soundIcon = document.getElementById("sound-icon");
  const soundLabel = document.getElementById("sound-label");
  const bgAudio = document.getElementById("bg-audio");

  const btnSkipIntro = document.getElementById("btn-skip-intro");
  const btnReplay = document.getElementById("btn-replay");
  const btnPlayPause = document.getElementById("btn-playpause");
  const playPauseIco = document.getElementById("playpause-ico");
  const playPauseLbl = document.getElementById("playpause-lbl");
  const btnSplit = document.getElementById("btn-split");
  const splitLbl = document.getElementById("split-lbl");
  const btnStory = document.getElementById("btn-story");
  const btnExportModal = document.getElementById("btn-export-modal");
  const dockPyName = document.getElementById("dock-py-name");

  const codePane = document.getElementById("code-pane");
  const codeFilename = document.getElementById("code-filename");
  const liveCodeView = document.getElementById("live-code-view");
  const terminalLog = document.getElementById("terminal-log");
  const btnPaneExport = document.getElementById("btn-pane-export");

  const storyModal = document.getElementById("story-modal");
  const btnCloseStory = document.getElementById("btn-close-story");
  const btnCancelStory = document.getElementById("btn-cancel-story");
  const btnResetStory = document.getElementById("btn-reset-story");
  const btnSaveStory = document.getElementById("btn-save-story");
  const heartStyleGroup = document.getElementById("heart-style-group");
  const inpPartner = document.getElementById("inp-partner");
  const inpSpeakerA = document.getElementById("inp-speaker-a");
  const inpSpeakerB = document.getElementById("inp-speaker-b");
  const inpDialogue = document.getElementById("inp-dialogue");
  const inpSidePoem = document.getElementById("inp-side-poem");
  const inpClosingQuote = document.getElementById("inp-closing-quote");
  const inpSongStart = document.getElementById("inp-song-start");
  const inpSongDur = document.getElementById("inp-song-dur");
  const inpAudioFile = document.getElementById("inp-audio-file");
  const songStatusText = document.getElementById("song-status-text");
  const btnResetAudio = document.getElementById("btn-reset-audio");
  const btnOpenSync = document.getElementById("btn-open-sync");
  const syncModal = document.getElementById("sync-modal");
  const btnCloseSync = document.getElementById("btn-close-sync");
  const btnSyncStart = document.getElementById("btn-sync-start");
  const btnSyncTap = document.getElementById("btn-sync-tap");
  const btnSyncCopy = document.getElementById("btn-sync-copy");
  const btnSyncApply = document.getElementById("btn-sync-apply");
  const syncProgressEl = document.getElementById("sync-progress");
  const syncCurrentWordEl = document.getElementById("sync-current-word");
  const syncNextWordEl = document.getElementById("sync-next-word");

  const codeModal = document.getElementById("code-modal");
  const codeModalTitle = document.getElementById("code-modal-title");
  const modalCodeContent = document.getElementById("modal-code-content");
  const btnCloseCode = document.getElementById("btn-close-code");
  const btnCopyPy = document.getElementById("btn-copy-py");
  const btnDownloadPy = document.getElementById("btn-download-py");

  // --------------------------------------------------------------------------
  // Trimmed Song Audio Engine — Ruposh OST starting at 1:53 (113s) for 37s
  // Mobile-ready: playsinline=1, in-viewport 2x2px host, pre-cued, synchronous tap unlock
  // --------------------------------------------------------------------------
  let ytPlayer = null;
  let ytReady = false;
  let ytApiRequested = false;
  let pendingPlayYT = true;
  let ytActuallyPlaying = false;

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  function loadYouTubeAPI() {
    if (ytApiRequested) return;
    ytApiRequested = true;
    window.onYouTubeIframeAPIReady = () => {
      const origin = window.location.protocol.startsWith("http") ? window.location.origin : undefined;
      ytPlayer = new window.YT.Player("yt-player", {
        height: "200",
        width: "200",
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          playsinline: 1,
          enablejsapi: 1,
          start: state.songStart,
          rel: 0,
          modestbranding: 1,
          ...(origin ? { origin } : {}),
        },
        events: {
          onReady: () => {
            ytReady = true;
            // Request lowest video quality ("small") so audio loads fast with minimal bandwidth on mobile
            if (ytPlayer.setPlaybackQuality) ytPlayer.setPlaybackQuality("small");
            if (ytPlayer.cueVideoById) {
              ytPlayer.cueVideoById({
                videoId: YT_VIDEO_ID,
                startSeconds: state.songStart,
                endSeconds: state.songStart + state.songDuration,
                suggestedQuality: "small",
              });
            }
            if (state.act >= 2 && state.musicOn && state.audioMode === "youtube") {
              playTrimmedYouTube(false);
            }
            updateAudioUI();
          },
          onStateChange: (ev) => {
            if (ev.data === 1) {
              ytActuallyPlaying = true;
              if (ytPlayer.setPlaybackQuality) ytPlayer.setPlaybackQuality("small");
              updateAudioUI();
            } else if (ev.data === 2 || ev.data === -1) {
              ytActuallyPlaying = false;
              updateAudioUI();
            } else if (ev.data === 3 && state.musicOn && state.act >= 2) {
              // Buffering on slow network: keep playback requested so it resumes automatically
              setTimeout(() => {
                if (state.musicOn && state.act >= 2 && ytReady && ytPlayer && !ytActuallyPlaying) {
                  ytPlayer.playVideo();
                }
              }, 1200);
            }
            if (ev.data === 0 && state.musicOn && state.audioMode === "youtube") {
              playTrimmedYouTube(false);
            }
          },
        },
      });
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function playTrimmedYouTube(syncOnly = false) {
    if (!ytReady || !ytPlayer) return;
    ytPlayer.unMute();
    ytPlayer.setVolume(90);
    if (syncOnly) {
      ytPlayer.seekTo(state.songStart, true);
      ytPlayer.playVideo();
      return;
    }
    if (ytPlayer.loadVideoById) {
      ytPlayer.loadVideoById({
        videoId: YT_VIDEO_ID,
        startSeconds: state.songStart,
        endSeconds: state.songStart + state.songDuration,
        suggestedQuality: "small",
      });
    } else {
      ytPlayer.seekTo(state.songStart, true);
      ytPlayer.playVideo();
    }
  }

  // Keep both YouTube and Local MP3 seamlessly trimmed to [songStart, songStart + songDuration]
  setInterval(() => {
    if (!state.musicOn) return;
    const endSec = state.songStart + state.songDuration;
    if (state.audioMode === "youtube" && ytReady && ytActuallyPlaying && ytPlayer && ytPlayer.getCurrentTime) {
      const cur = ytPlayer.getCurrentTime();
      if (cur < state.songStart - 1.5 || cur >= endSec) {
        ytPlayer.seekTo(state.songStart, true);
      }
    } else if (state.audioMode === "local" && !bgAudio.paused) {
      if (bgAudio.currentTime >= endSec || bgAudio.currentTime < state.songStart - 0.5) {
        bgAudio.currentTime = state.songStart;
      }
    }
  }, 400);

  function updateAudioUI() {
    const startLbl = fmtSec(state.songStart);
    const localPlaying = state.audioMode === "local" && !bgAudio.paused;
    const isActuallyPlaying = state.audioMode === "local" ? localPlaying : ytActuallyPlaying;

    if (state.musicOn && isActuallyPlaying) {
      btnSound.classList.add("active");
      soundIcon.textContent = "🔊";
      soundLabel.textContent =
        state.audioMode === "local" && state.customAudioName
          ? `${state.customAudioName.slice(0, 16)} (${startLbl})`
          : `Playing: Teri Nazron (${startLbl})`;
    } else if (state.musicOn && !isActuallyPlaying) {
      btnSound.classList.add("active");
      soundIcon.textContent = "🎵";
      soundLabel.textContent = `Tap for Song (${startLbl})`;
    } else {
      btnSound.classList.remove("active");
      soundIcon.textContent = "🔇";
      soundLabel.textContent =
        state.audioMode === "local" && state.customAudioName
          ? `Play: ${state.customAudioName.slice(0, 14)}`
          : "Play: Teri Nazron";
    }
  }

  function toggleMusic() {
    const isActuallyPlaying = state.audioMode === "local" ? !bgAudio.paused : ytActuallyPlaying;
    if (state.musicOn && !isActuallyPlaying) {
      if (state.audioMode === "local" && state.customAudioUrl) {
        bgAudio.currentTime = state.songStart;
        bgAudio.play().catch(() => {});
      } else if (ytReady && ytPlayer) {
        playTrimmedYouTube(true);
      }
      updateAudioUI();
      return;
    }

    state.musicOn = !state.musicOn;
    if (state.musicOn) {
      if (state.audioMode === "local" && state.customAudioUrl) {
        if (ytReady && ytPlayer && ytPlayer.pauseVideo) ytPlayer.pauseVideo();
        bgAudio.currentTime = state.songStart;
        bgAudio.play().catch(() => {});
      } else {
        bgAudio.pause();
        if (!ytApiRequested) {
          pendingPlayYT = true;
          loadYouTubeAPI();
        } else if (ytReady && ytPlayer) {
          playTrimmedYouTube(true);
        } else {
          pendingPlayYT = true;
        }
      }
    } else {
      pendingPlayYT = false;
      ytActuallyPlaying = false;
      bgAudio.pause();
      if (ytReady && ytPlayer && ytPlayer.pauseVideo) {
        ytPlayer.pauseVideo();
      }
    }
    updateAudioUI();
  }

  // Load YouTube player immediately so audio pre-buffers during Act I before the Rose appears
  loadYouTubeAPI();

  // Mobile-friendly autoplay unlock: only unlocks audio once Act II (Rose/Artwork) has started
  function unlockAutoplayOnce(e) {
    if (!state.musicOn || state.act < 2) return;
    if (e && e.target && btnSound.contains(e.target)) return;
    if (state.audioMode === "youtube" && !ytActuallyPlaying && ytReady && ytPlayer) {
      playTrimmedYouTube(true);
    } else if (state.audioMode === "local" && state.customAudioUrl && bgAudio.paused) {
      bgAudio.currentTime = state.songStart;
      bgAudio.play().catch(() => {});
    }
  }
  window.addEventListener("touchend", unlockAutoplayOnce, { passive: true });
  window.addEventListener("click", unlockAutoplayOnce, { passive: true });
  window.addEventListener("keydown", unlockAutoplayOnce, { passive: true });

  // --------------------------------------------------------------------------
  // Math & Color Helpers
  // --------------------------------------------------------------------------
  let W = 0;
  let H = 0;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function easeOutCubic(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }
  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    const c1 = 1.45;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function rgbStr(arr, alpha = 1) {
    return `rgba(${Math.round(arr[0])}, ${Math.round(arr[1])}, ${Math.round(arr[2])}, ${alpha})`;
  }
  function mixRgb(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }
  function formatQuote(tpl) {
    return String(tpl || "").replace(/\{partner\}/gi, state.partner.trim() || "you");
  }

  function hasSidePoem() {
    return state.shape === "rose" || state.shape === "butterfly";
  }

  function getStageCenter() {
    // Shift Rose & Butterfly gracefully left-of-center on desktop, or upper-center on mobile portrait
    const wide = W >= 760;
    const cx = hasSidePoem() && wide ? W * 0.275 : W * 0.50;
    const cy = hasSidePoem() && !wide ? H * 0.34 : H * 0.455;
    const size = hasSidePoem()
      ? (wide ? Math.min(W * 0.205, H * 0.29) : Math.min(W * 0.31, H * 0.19))
      : Math.min(W * 0.36, H * 0.32);
    return { cx, cy, size };
  }

  // --------------------------------------------------------------------------
  // Side Poetry Overlay Builder & Progressive Reveal
  // --------------------------------------------------------------------------
  let sideLineEls = [];

  function getActiveSidePoem() {
    if (state.shape === "butterfly") {
      return state.butterflyPoem && state.butterflyPoem.length
        ? state.butterflyPoem
        : SCRIPT_PRESETS.nazron.butterflyPoem;
    }
    return state.sidePoem && state.sidePoem.length
      ? state.sidePoem
      : SCRIPT_PRESETS.nazron.sidePoem;
  }

  function rebuildSidePoemDOM() {
    sidePoemLinesEl.innerHTML = "";
    sideLineEls = [];
    if (state.shape === "rose") {
      // On Velvet Rose: show ONLY the live time-synced song lyrics beside the rose (no extra text!)
      sidePoemKicker.textContent = "♪ TERI NAZRON KE SADKE";
      sidePoemSign.textContent = "";
      sidePoemSign.classList.remove("visible");
      SYNCED_LYRICS.forEach(() => {
        const div = document.createElement("div");
        div.className = "side-poem-line";
        div.textContent = "";
        sidePoemLinesEl.appendChild(div);
        sideLineEls.push(div);
      });
      return;
    }

    const lines = getActiveSidePoem();
    sidePoemKicker.textContent = `LOVE NOTE · FOR ${(state.partner || "YOU").toUpperCase()}`;
    sidePoemSign.textContent = `— ${state.speakerB || "ME"}`;
    sidePoemSign.classList.remove("visible");

    lines.forEach((raw, idx) => {
      const div = document.createElement("div");
      div.className = "side-poem-line" + (idx === 0 || idx === 1 ? " highlight" : "");
      div.textContent = formatQuote(raw);
      sidePoemLinesEl.appendChild(div);
      sideLineEls.push(div);
    });
  }

  function updateSidePoemReveal(progress) {
    if (!hasSidePoem() || state.act === 1) {
      sidePoemOverlay.classList.add("hidden");
      return;
    }
    sidePoemOverlay.classList.remove("hidden");

    if (state.shape === "rose") {
      // Reveal each WORD at the exact timestamp it is sung — wait while audio is buffering!
      const rel = getSongRelativeSeconds();
      if (rel < 0 || rel < SYNCED_LYRICS[0].at) {
        sideLineEls.forEach((el) => {
          el.textContent = "";
          el.classList.remove("visible", "highlight");
        });
        return;
      }
      let activeIdx = 0;
      for (let i = SYNCED_LYRICS.length - 1; i >= 0; i--) {
        if (rel >= SYNCED_LYRICS[i].at) {
          activeIdx = i;
          break;
        }
      }
      sideLineEls.forEach((el, i) => {
        const item = SYNCED_LYRICS[i];
        if (i < activeIdx) {
          el.textContent = item.text;
          el.classList.add("visible");
          el.classList.remove("highlight");
        } else if (i === activeIdx) {
          const shown = item.words
            .filter(([wTime]) => rel >= wTime)
            .map(([, word]) => word);
          el.textContent = shown.join(" ");
          el.classList.toggle("visible", shown.length > 0);
          el.classList.add("highlight");
        } else {
          el.textContent = "";
          el.classList.remove("visible", "highlight");
        }
      });
      return;
    }

    const n = sideLineEls.length;
    for (let i = 0; i < n; i++) {
      const thresh = 0.14 + (i / Math.max(1, n)) * 0.66;
      sideLineEls[i].classList.toggle("visible", progress >= thresh || state.act === 3);
    }
    sidePoemSign.classList.toggle("visible", progress >= 0.86 || state.act === 3);
  }

  // --------------------------------------------------------------------------
  // Scene Data Builders
  // --------------------------------------------------------------------------
  let rosePetals = [];
  let fallingPetals = [];
  let bokehParticles = [];
  let heartOutline = [];
  let heartWords = [];
  let heartSilkChords = [];

  function heartPt(t, cx, cy, size) {
    const s = size / 16.5;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return [cx + x * s, cy + y * s];
  }

  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function buildSceneData() {
    const { cx, cy, size } = getStageCenter();

    // 1) Realistic Velvet Rose Petal Whorls (34 petals)
    rosePetals = [];
    const goldenAngle = 2.39996323;
    const totalPetals = 34;
    for (let i = 0; i < totalPetals; i++) {
      const norm = i / (totalPetals - 1);
      const angle = i * goldenAngle + 0.4;
      const dist = lerp(size * 0.46, size * 0.03, Math.pow(norm, 0.85));
      const pLen = lerp(size * 0.66, size * 0.16, Math.pow(norm, 0.92));
      const pWid = lerp(size * 0.60, size * 0.15, Math.pow(norm, 0.90));
      const curl = lerp(0.28, 0.08, norm);
      const tStart = 0.24 + norm * 0.56;
      const tEnd = Math.min(0.97, tStart + 0.16);
      rosePetals.push({
        angle, dist, pLen, pWid, curl, norm, tStart, tEnd,
        hasDew: i === 6 || i === 14 || i === 21 || i === 27,
      });
    }

    fallingPetals = Array.from({ length: 7 }, (_, idx) => ({
      x: cx + (Math.random() - 0.5) * W * 0.65,
      y: -40 - idx * 95,
      vx: -10 + Math.random() * 20,
      vy: 18 + Math.random() * 16,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.8,
      scale: 0.45 + Math.random() * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
    }));

    bokehParticles = Array.from({ length: 42 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.2 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 9,
      vy: -5 - Math.random() * 10,
      ph: Math.random() * Math.PI * 2,
      soft: Math.random() > 0.45,
    }));

    // 2) Heart Geometry & Word Packing (always centered with clean clearance above caption)
    const hcx = W * 0.50;
    const hcy = H * 0.425;
    const hsize = Math.min(W * 0.34, H * 0.295);

    heartOutline = [];
    for (let i = 0; i <= 220; i++) {
      heartOutline.push(heartPt((i / 220) * Math.PI * 2, hcx, hcy, hsize));
    }

    heartSilkChords = [];
    for (let i = 0; i < 130; i++) {
      const aIdx = Math.floor((i / 130) * 220);
      const bIdx = Math.floor((((i * 2) % 130) / 130) * 220);
      heartSilkChords.push({ p1: heartOutline[aIdx], p2: heartOutline[bIdx], t: i / 130 });
    }

    heartWords = [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [px, py] of heartOutline) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    const bank =
      state.style === "velvet"
        ? VELVET_LOVE_WORDS
        : state.style === "poetry"
        ? SHAYARI_LINES
        : LANGUAGES_20;
    const fontSize = Math.max(9.5, Math.min(13.2, hsize * 0.062));
    const rowStep = fontSize * 1.48;
    const padX = fontSize * 0.75;
    ctx.save();
    ctx.font = `500 ${fontSize}px ${getComputedStyle(document.body).getPropertyValue("--font-sans")}`;
    let phraseIdx = 0;
    const hCenterY = (minY + maxY) * 0.5;
    const maxR = Math.max(maxX - minX, maxY - minY) * 0.52;
    for (let y = minY + rowStep * 0.6; y < maxY - rowStep * 0.35; y += rowStep) {
      let x = minX + 6;
      while (x < maxX - 10) {
        if (!pointInPoly(x, y, heartOutline)) {
          x += 6;
          continue;
        }
        const phrase = bank[phraseIdx % bank.length];
        const w = ctx.measureText(phrase).width;
        if (pointInPoly(x + w * 0.5, y, heartOutline) && pointInPoly(x + w, y, heartOutline)) {
          const dist = Math.hypot(x + w * 0.5 - hcx, y - hCenterY) / Math.max(1, maxR);
          heartWords.push({ text: phrase, x, y, w, fontSize, radial: clamp(dist, 0, 1), shimmerPhase: Math.random() * 100 });
          phraseIdx++;
          x += w + padX;
        } else {
          const swText = state.style === "languages" ? "أحبك" : "Jaan";
          const sw = ctx.measureText(swText).width;
          if (pointInPoly(x + sw, y, heartOutline)) {
            const dist = Math.hypot(x + sw * 0.5 - hcx, y - hCenterY) / Math.max(1, maxR);
            heartWords.push({ text: swText, x, y, w: sw, fontSize, radial: clamp(dist, 0, 1), shimmerPhase: Math.random() * 100 });
            x += sw + padX;
          } else {
            x += 8;
          }
        }
      }
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // ARTWORK 1: REALISTIC VELVET BLOOMING ROSE
  // --------------------------------------------------------------------------
  function drawRealisticLeaf(x, y, angle, len, wid, growFrac) {
    if (growFrac <= 0.01) return;
    const g = easeOutCubic(growFrac);
    const L = len * g;
    const Wd = wid * g;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    const grad = ctx.createLinearGradient(0, -Wd * 0.6, L, Wd * 0.6);
    grad.addColorStop(0, "#0b2416");
    grad.addColorStop(0.45, "#194d2f");
    grad.addColorStop(0.82, "#2f784a");
    grad.addColorStop(1, "#4aa068");

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(L * 0.28, -Wd * 0.85, L * 0.72, -Wd * 0.72, L, 0);
    ctx.bezierCurveTo(L * 0.72, Wd * 0.72, L * 0.28, Wd * 0.85, 0, 0);
    ctx.closePath();

    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 10;
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(110, 195, 138, 0.35)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(L * 0.5, -Wd * 0.04, L * 0.94, 0);
    for (let v = 1; v <= 4; v++) {
      const vx = L * (v * 0.18);
      const vy = Wd * (0.38 - v * 0.05);
      ctx.moveTo(vx, 0);
      ctx.quadraticCurveTo(vx + L * 0.08, -vy * 0.5, vx + L * 0.15, -vy);
      ctx.moveTo(vx, 0);
      ctx.quadraticCurveTo(vx + L * 0.08, vy * 0.5, vx + L * 0.15, vy);
    }
    ctx.strokeStyle = "rgba(145, 220, 165, 0.28)";
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  function drawVelvetPetal(bx, by, p, growFrac, theme) {
    if (growFrac <= 0.01) return;
    const g = easeOutBack(growFrac);
    const L = p.pLen * g;
    const Wd = p.pWid * g;

    ctx.save();
    ctx.translate(bx + Math.cos(p.angle) * p.dist * g, by + Math.sin(p.angle) * p.dist * g);
    ctx.rotate(p.angle + Math.PI / 2);

    ctx.beginPath();
    ctx.moveTo(0, L * 0.22);
    ctx.bezierCurveTo(-Wd * 0.68, L * 0.06, -Wd * 0.72, -L * 0.62, -Wd * 0.22, -L * 0.88);
    ctx.quadraticCurveTo(0, -L * (0.98 - p.curl * 0.15), Wd * 0.22, -L * 0.88);
    ctx.bezierCurveTo(Wd * 0.72, -L * 0.62, Wd * 0.68, L * 0.06, 0, L * 0.22);
    ctx.closePath();

    ctx.shadowColor = "rgba(8, 0, 4, 0.72)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;

    const dark = mixRgb(theme.petalDark, [10, 0, 4], 0.25 * p.norm);
    const mid = mixRgb(theme.petalMid, theme.petalDark, 0.22 * p.norm);
    const light = mixRgb(theme.petalLight, theme.petalMid, 0.15 * p.norm);
    const rim = theme.petalRim;

    const grad = ctx.createRadialGradient(0, L * 0.18, L * 0.04, 0, -L * 0.45, L * 1.08);
    grad.addColorStop(0.0, rgbStr(dark, 0.98));
    grad.addColorStop(0.36, rgbStr(mid, 0.98));
    grad.addColorStop(0.76, rgbStr(light, 0.98));
    grad.addColorStop(0.96, rgbStr(rim, 0.92));
    grad.addColorStop(1.0, rgbStr(rim, 0.78));

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = rgbStr(rim, 0.42);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    for (let v = -2; v <= 2; v++) {
      ctx.moveTo(0, L * 0.14);
      ctx.quadraticCurveTo(v * Wd * 0.14, -L * 0.35, v * Wd * 0.22, -L * 0.76);
    }
    ctx.strokeStyle = rgbStr(dark, 0.18);
    ctx.lineWidth = 0.75;
    ctx.stroke();

    if (p.hasDew && growFrac > 0.75) {
      const dx = Wd * 0.16;
      const dy = -L * 0.48;
      const dr = Math.max(2.2, L * 0.045);
      const dewGrad = ctx.createRadialGradient(dx - dr * 0.3, dy - dr * 0.3, dr * 0.1, dx, dy, dr);
      dewGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      dewGrad.addColorStop(0.45, "rgba(255, 215, 230, 0.35)");
      dewGrad.addColorStop(1, "rgba(40, 0, 15, 0.35)");
      ctx.fillStyle = dewGrad;
      ctx.beginPath();
      ctx.ellipse(dx, dy, dr * 0.9, dr * 1.15, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRealisticRose(progress, theme, dt) {
    const { cx, cy, size } = getStageCenter();
    const bloomY = cy - size * 0.22;
    const sway = state.act === 3 ? Math.sin(state.elapsed * 1.1) * 0.025 : 0;

    ctx.save();
    ctx.translate(cx, bloomY + size * 1.25);
    ctx.rotate(sway);
    ctx.translate(-cx, -(bloomY + size * 1.25));

    const stemFrac = clamp(progress / 0.20, 0, 1);
    if (stemFrac > 0.01) {
      const steps = 40;
      const maxI = Math.floor(steps * easeOutCubic(stemFrac));
      const p0 = [cx - size * 0.08, bloomY + size * 1.48];
      const p1 = [cx - size * 0.16, bloomY + size * 1.05];
      const p2 = [cx + size * 0.10, bloomY + size * 0.65];
      const p3 = [cx, bloomY + size * 0.22];

      const stemGrad = ctx.createLinearGradient(cx - 10, bloomY, cx + 10, bloomY);
      stemGrad.addColorStop(0, "#0b2416");
      stemGrad.addColorStop(0.45, "#235e3a");
      stemGrad.addColorStop(0.8, "#41915b");
      stemGrad.addColorStop(1, "#0f2e1b");

      ctx.beginPath();
      for (let i = 0; i <= maxI; i++) {
        const u = i / steps;
        const inv = 1 - u;
        const sx = inv ** 3 * p0[0] + 3 * inv ** 2 * u * p1[0] + 3 * inv * u ** 2 * p2[0] + u ** 3 * p3[0];
        const sy = inv ** 3 * p0[1] + 3 * inv ** 2 * u * p1[1] + 3 * inv * u ** 2 * p2[1] + u ** 3 * p3[1];
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = stemGrad;
      ctx.lineWidth = Math.max(4, size * 0.042);
      ctx.lineCap = "round";
      ctx.stroke();
    }

    drawRealisticLeaf(cx - size * 0.02, bloomY + size * 0.78, -0.42, size * 0.62, size * 0.26, (progress - 0.12) / 0.18);
    drawRealisticLeaf(cx - size * 0.06, bloomY + size * 0.96, Math.PI + 0.38, size * 0.58, size * 0.24, (progress - 0.17) / 0.18);
    drawRealisticLeaf(cx + size * 0.01, bloomY + size * 0.54, -0.78, size * 0.38, size * 0.16, (progress - 0.21) / 0.16);

    const sepalFrac = clamp((progress - 0.20) / 0.12, 0, 1);
    if (sepalFrac > 0.01) {
      for (let s = 0; s < 5; s++) {
        const ang = (s / 5) * Math.PI * 2 + 0.3;
        drawRealisticLeaf(cx, bloomY, ang, size * 0.68, size * 0.14, sepalFrac);
      }
    }

    const bloomGlow = clamp((progress - 0.25) / 0.55, 0, 1);
    if (bloomGlow > 0.01) {
      const halo = ctx.createRadialGradient(cx, bloomY, size * 0.05, cx, bloomY, size * 1.15);
      halo.addColorStop(0, rgbStr(theme.petalLight, 0.26 * bloomGlow));
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, bloomY, size * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const p of rosePetals) {
      const pf = clamp((progress - p.tStart) / Math.max(0.01, p.tEnd - p.tStart), 0, 1);
      if (pf > 0.01) drawVelvetPetal(cx, bloomY, p, pf, theme);
    }

    const coreFrac = clamp((progress - 0.78) / 0.21, 0, 1);
    if (coreFrac > 0.01) {
      ctx.save();
      ctx.translate(cx, bloomY);
      ctx.beginPath();
      const maxTurns = 2.6 * easeOutCubic(coreFrac);
      for (let i = 0; i <= 90; i++) {
        const u = i / 90;
        const a = u * Math.PI * 2 * maxTurns;
        const r = size * 0.14 * u;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.strokeStyle = rgbStr(theme.petalRim, 0.55 * coreFrac);
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    if (state.act === 3 || progress > 0.85) {
      const alpha = state.act === 3 ? 0.78 : clamp((progress - 0.85) / 0.15, 0, 1) * 0.78;
      for (const fp of fallingPetals) {
        if (!state.paused) {
          fp.y += fp.vy * dt;
          fp.x += (fp.vx + Math.sin(state.elapsed * 1.4 + fp.swayPhase) * 14) * dt;
          fp.rot += fp.vrot * dt;
          if (fp.y > H + 40) {
            fp.y = -30;
            fp.x = cx + (Math.random() - 0.5) * W * 0.65;
          }
        }
        ctx.save();
        ctx.translate(fp.x, fp.y);
        ctx.rotate(fp.rot);
        ctx.scale(fp.scale, fp.scale * (0.65 + 0.35 * Math.sin(state.elapsed * 2 + fp.swayPhase)));
        ctx.globalAlpha = alpha;
        const pg = ctx.createRadialGradient(0, 4, 2, 0, -10, 24);
        pg.addColorStop(0, rgbStr(theme.petalDark, 0.95));
        pg.addColorStop(0.6, rgbStr(theme.petalMid, 0.95));
        pg.addColorStop(1, rgbStr(theme.petalRim, 0.9));
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.bezierCurveTo(-14, 4, -15, -14, 0, -18);
        ctx.bezierCurveTo(15, -14, 14, 4, 0, 10);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // --------------------------------------------------------------------------
  // ARTWORK 2: REALISTIC IRIDESCENT SWALLOWTAIL BUTTERFLY
  // --------------------------------------------------------------------------
  function drawWingSide(side, cx, cy, size, wingFrac, veinFrac, spotFrac, flutter, theme) {
    if (wingFrac <= 0.01) return;
    const g = easeOutCubic(wingFrac);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(side * flutter * g, g);

    ctx.beginPath();
    ctx.moveTo(0, -size * 0.14);
    ctx.bezierCurveTo(size * 0.34, -size * 0.88, size * 1.18, -size * 0.96, size * 1.14, -size * 0.28);
    ctx.bezierCurveTo(size * 1.08, size * 0.06, size * 0.58, size * 0.16, 0, size * 0.04);
    ctx.closePath();

    const fg = ctx.createRadialGradient(size * 0.18, -size * 0.16, size * 0.04, size * 0.55, -size * 0.38, size * 0.95);
    fg.addColorStop(0.0, rgbStr(theme.wingInner, 0.96));
    fg.addColorStop(0.48, rgbStr(theme.wingMid, 0.96));
    fg.addColorStop(0.84, rgbStr(theme.wingOuter, 0.98));
    fg.addColorStop(1.0, "rgba(10, 4, 12, 0.98)");

    ctx.shadowColor = rgbStr(theme.wingMid, 0.45);
    ctx.shadowBlur = 20;
    ctx.fillStyle = fg;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.moveTo(0, size * 0.02);
    ctx.bezierCurveTo(size * 0.62, size * 0.08, size * 0.92, size * 0.36, size * 0.72, size * 0.70);
    ctx.quadraticCurveTo(size * 0.62, size * 0.96, size * 0.50, size * 1.02);
    ctx.quadraticCurveTo(size * 0.48, size * 0.82, size * 0.38, size * 0.76);
    ctx.bezierCurveTo(size * 0.18, size * 0.74, size * 0.04, size * 0.44, 0, size * 0.20);
    ctx.closePath();

    const hg = ctx.createRadialGradient(size * 0.16, size * 0.22, size * 0.04, size * 0.38, size * 0.45, size * 0.80);
    hg.addColorStop(0.0, rgbStr(theme.wingInner, 0.95));
    hg.addColorStop(0.45, rgbStr(theme.wingMid, 0.96));
    hg.addColorStop(0.84, rgbStr(theme.wingOuter, 0.98));
    hg.addColorStop(1.0, "rgba(10, 4, 12, 0.98)");
    ctx.fillStyle = hg;
    ctx.fill();

    if (veinFrac > 0.01) {
      const vf = easeOutCubic(veinFrac);
      ctx.save();
      ctx.strokeStyle = `rgba(12, 4, 10, ${0.78 * vf})`;
      ctx.lineWidth = 2.1;
      ctx.lineCap = "round";
      const veins = [
        [[0, -0.10], [0.46, -0.52], [1.02, -0.58]],
        [[0, -0.06], [0.52, -0.32], [1.06, -0.34]],
        [[0, -0.02], [0.54, -0.12], [0.98, -0.10]],
        [[0, 0.02], [0.46, 0.06], [0.76, 0.06]],
        [[0, 0.06], [0.42, 0.24], [0.72, 0.46]],
        [[0, 0.10], [0.34, 0.40], [0.54, 0.74]],
        [[0, 0.14], [0.22, 0.46], [0.32, 0.70]],
      ];
      for (const v of veins) {
        ctx.beginPath();
        ctx.moveTo(v[0][0] * size, v[0][1] * size);
        ctx.quadraticCurveTo(
          lerp(v[0][0], v[1][0], vf) * size,
          lerp(v[0][1], v[1][1], vf) * size,
          lerp(v[0][0], v[2][0], vf) * size,
          lerp(v[0][1], v[2][1], vf) * size
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    if (spotFrac > 0.01) {
      const sf = easeOutCubic(spotFrac);
      const spots = [
        [0.98, -0.44, 0.036], [0.96, -0.26, 0.032], [0.88, -0.10, 0.028],
        [0.72, 0.36, 0.030], [0.64, 0.54, 0.032], [0.48, 0.68, 0.026],
      ];
      ctx.fillStyle = theme.wingAccent;
      ctx.globalAlpha = 0.85 * sf;
      for (const [sx, sy, sr] of spots) {
        ctx.beginPath();
        ctx.ellipse(sx * size, sy * size, sr * size, sr * size * 0.75, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 0.9 * sf;
      ctx.fillStyle = "rgba(18, 6, 20, 0.85)";
      ctx.beginPath();
      ctx.arc(size * 0.40, size * 0.42, size * 0.085, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = theme.wingAccent;
      ctx.beginPath();
      ctx.arc(size * 0.40, size * 0.42, size * 0.042, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawRealisticButterfly(progress, theme) {
    const { cx, cy, size } = getStageCenter();
    const flutter = state.act === 3 ? 0.82 + 0.18 * Math.cos(state.elapsed * 2.9) : 1.0;
    const hoverY = state.act === 3 ? Math.sin(state.elapsed * 1.9) * 7 : 0;
    const by = cy + hoverY;

    const wingFrac = clamp((progress - 0.14) / 0.46, 0, 1);
    const veinFrac = clamp((progress - 0.48) / 0.28, 0, 1);
    const spotFrac = clamp((progress - 0.70) / 0.25, 0, 1);

    drawWingSide(-1, cx, by, size, wingFrac, veinFrac, spotFrac, flutter, theme);
    drawWingSide(1, cx, by, size, wingFrac, veinFrac, spotFrac, flutter, theme);

    const bodyFrac = clamp(progress / 0.18, 0, 1);
    if (bodyFrac > 0.01) {
      const bf = easeOutCubic(bodyFrac);
      ctx.save();
      ctx.translate(cx, by);
      const bodyGrad = ctx.createLinearGradient(-8, -size * 0.2, 8, size * 0.4);
      bodyGrad.addColorStop(0, "#2f2230");
      bodyGrad.addColorStop(0.5, "#150e17");
      bodyGrad.addColorStop(1, "#09050b");
      ctx.fillStyle = bodyGrad;

      ctx.beginPath();
      ctx.ellipse(0, -size * 0.08, size * 0.048 * bf, size * 0.14 * bf, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, size * 0.20, size * 0.036 * bf, size * 0.24 * bf, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -size * 0.23, size * 0.042 * bf, 0, Math.PI * 2);
      ctx.fill();

      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * size * 0.015, -size * 0.25);
        ctx.quadraticCurveTo(s * size * 0.14 * bf, -size * 0.48 * bf, s * size * 0.26 * bf, -size * 0.54 * bf);
        ctx.strokeStyle = "rgba(220, 195, 215, 0.72)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = theme.wingAccent;
        ctx.beginPath();
        ctx.arc(s * size * 0.26 * bf, -size * 0.54 * bf, 2.4 * bf, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // ARTWORK 3: ENHANCED CINEMATIC WORD HEART (72 BPM Ripple + Embers + Double Aura)
  // --------------------------------------------------------------------------
  function drawMiniHeart(x, y, s, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 0.5, -s * 0.15, -s * 0.95, s * 0.25, 0, s * 0.95);
    ctx.bezierCurveTo(s * 0.95, s * 0.25, s * 0.5, -s * 0.15, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawTypographicHeart(progress, theme) {
    const cx = W * 0.50;
    const cy = H * 0.425;
    const hsize = Math.min(W * 0.34, H * 0.295);

    let pulseScale = 1.0;
    let beatEnergy = 0.0;
    let ripplePhase = 0.0;
    if (state.act === 3) {
      const beatCycle = (state.elapsed * (72 / 60)) % 1.0;
      const b1 = Math.exp(-Math.pow((beatCycle - 0.14) / 0.065, 2));
      const b2 = Math.exp(-Math.pow((beatCycle - 0.30) / 0.075, 2)) * 0.58;
      beatEnergy = b1 + b2;
      pulseScale = 1.0 + beatEnergy * 0.028;
      ripplePhase = beatCycle;
    }

    // 1) Expanding 72 BPM Heartbeat Aura Ripple in Act III
    if (state.act === 3 && heartOutline.length > 2) {
      const ripScale = 1.0 + ripplePhase * 0.22;
      const ripAlpha = Math.max(0, (1 - ripplePhase) * 0.28);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(ripScale, ripScale);
      ctx.translate(-cx, -cy);
      ctx.beginPath();
      ctx.moveTo(heartOutline[0][0], heartOutline[0][1]);
      for (let i = 1; i < heartOutline.length; i++) ctx.lineTo(heartOutline[i][0], heartOutline[i][1]);
      ctx.strokeStyle = theme.outline;
      ctx.globalAlpha = ripAlpha;
      ctx.lineWidth = 1.4;
      ctx.shadowColor = theme.outlineGlow;
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.restore();
    }

    // 2) Rising Tiny Glowing Heart Embers in Act III
    if (state.act === 3 || progress > 0.78) {
      const vis = state.act === 3 ? 1.0 : clamp((progress - 0.78) / 0.22, 0, 1);
      for (let i = 0; i < 12; i++) {
        const seed = i * 1.73;
        const cycle = (state.elapsed * (0.14 + (i % 4) * 0.03) + seed) % 1.0;
        const ex = cx + Math.sin(seed * 4.2 + cycle * 3.0) * hsize * 0.95;
        const ey = cy + hsize * 0.55 - cycle * hsize * 1.85;
        const ea = Math.sin(cycle * Math.PI) * 0.55 * vis;
        const es = 4.5 + (i % 3) * 2.2;
        drawMiniHeart(ex, ey, es, theme.outline, ea);
      }
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulseScale, pulseScale);
    ctx.translate(-cx, -cy);

    // 3) Soft Inner Velvet Heart Glow Fill behind text
    const glowFill = clamp((progress - 0.15) / 0.65, 0, 1);
    if (glowFill > 0.01 && heartOutline.length > 2) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(heartOutline[0][0], heartOutline[0][1]);
      for (let i = 1; i < heartOutline.length; i++) ctx.lineTo(heartOutline[i][0], heartOutline[i][1]);
      ctx.closePath();
      const hg = ctx.createRadialGradient(cx, cy, hsize * 0.05, cx, cy, hsize * 1.08);
      hg.addColorStop(0, rgbStr(theme.petalMid, (0.14 + beatEnergy * 0.06) * glowFill));
      hg.addColorStop(0.75, rgbStr(theme.petalDark, 0.24 * glowFill));
      hg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = hg;
      ctx.fill();
      ctx.restore();
    }

    // 4) Double Luminous Contour (outer delicate echo + crisp main outline + spark tip)
    const outFrac = clamp(progress / 0.26, 0, 1);
    const maxIdx = Math.floor((heartOutline.length - 1) * outFrac);
    if (maxIdx > 1) {
      // Faint outer echo outline
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1.055, 1.055);
      ctx.translate(-cx, -cy);
      ctx.beginPath();
      ctx.moveTo(heartOutline[0][0], heartOutline[0][1]);
      for (let i = 1; i <= maxIdx; i++) ctx.lineTo(heartOutline[i][0], heartOutline[i][1]);
      ctx.strokeStyle = theme.outline;
      ctx.globalAlpha = 0.28 + beatEnergy * 0.14;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();

      // Primary glowing contour
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(heartOutline[0][0], heartOutline[0][1]);
      for (let i = 1; i <= maxIdx; i++) ctx.lineTo(heartOutline[i][0], heartOutline[i][1]);
      ctx.strokeStyle = theme.outline;
      ctx.lineWidth = 1.85;
      ctx.shadowColor = theme.outlineGlow;
      ctx.shadowBlur = 16 + beatEnergy * 8;
      ctx.stroke();
      ctx.restore();

      // Active spark tip while tracing outline
      if (outFrac > 0.01 && outFrac < 0.99) {
        const tip = heartOutline[maxIdx];
        ctx.save();
        ctx.fillStyle = theme.spark;
        ctx.shadowColor = theme.outline;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(tip[0], tip[1], 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 5) Fill Content: 3D Sculpted Velvet Ruby Heart (default) OR Word-by-Word
    const fillFrac = clamp((progress - 0.18) / 0.78, 0, 1);
    if (state.style === "velvet" || state.style === "silk") {
      const vf = easeOutCubic(fillFrac);
      if (vf > 0.01 && heartOutline.length > 2) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(heartOutline[0][0], heartOutline[0][1]);
        for (let i = 1; i < heartOutline.length; i++) ctx.lineTo(heartOutline[i][0], heartOutline[i][1]);
        ctx.closePath();

        // Deep sculpted 3D velvet-ruby radial gradient (light source upper-left)
        const vGrad = ctx.createRadialGradient(
          cx - hsize * 0.34,
          cy - hsize * 0.34,
          hsize * 0.04,
          cx + hsize * 0.08,
          cy + hsize * 0.14,
          hsize * 1.28
        );
        vGrad.addColorStop(0.0, rgbStr(theme.petalRim, 0.92 * vf));
        vGrad.addColorStop(0.24, rgbStr(theme.petalLight, 0.96 * vf));
        vGrad.addColorStop(0.62, rgbStr(theme.petalMid, 0.98 * vf));
        vGrad.addColorStop(0.92, rgbStr(theme.petalDark, 0.99 * vf));
        vGrad.addColorStop(1.0, `rgba(12, 2, 8, ${0.98 * vf})`);

        ctx.shadowColor = rgbStr(theme.petalLight, (0.48 + beatEnergy * 0.25) * vf);
        ctx.shadowBlur = 34 + beatEnergy * 16;
        ctx.fillStyle = vGrad;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Clip inside heart for internal 3D light, specular sheen & inner glow
        ctx.clip();

        // Warm breathing core glow from inside the heart
        const coreGlow = ctx.createRadialGradient(cx, cy - hsize * 0.04, 2, cx, cy, hsize * 0.72);
        coreGlow.addColorStop(0, `rgba(255, 225, 235, ${(0.28 + beatEnergy * 0.22) * vf})`);
        coreGlow.addColorStop(0.5, rgbStr(theme.petalLight, 0.18 * vf));
        coreGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = coreGlow;
        ctx.fillRect(cx - hsize * 1.2, cy - hsize * 1.2, hsize * 2.4, hsize * 2.4);

        // Glossy curved specular highlight on upper-left lobe
        ctx.save();
        ctx.translate(cx - hsize * 0.42, cy - hsize * 0.34);
        ctx.rotate(-0.52);
        const specG = ctx.createLinearGradient(0, -hsize * 0.22, 0, hsize * 0.22);
        specG.addColorStop(0, `rgba(255, 245, 250, ${0.52 * vf})`);
        specG.addColorStop(1, "rgba(255, 245, 250, 0)");
        ctx.fillStyle = specG;
        ctx.beginPath();
        ctx.ellipse(0, 0, hsize * 0.28, hsize * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Soft secondary rim reflection on upper-right lobe
        ctx.save();
        ctx.translate(cx + hsize * 0.44, cy - hsize * 0.32);
        ctx.rotate(0.48);
        const specR = ctx.createLinearGradient(0, -hsize * 0.14, 0, hsize * 0.14);
        specR.addColorStop(0, `rgba(255, 230, 242, ${0.26 * vf})`);
        specR.addColorStop(1, "rgba(255, 230, 242, 0)");
        ctx.fillStyle = specR;
        ctx.beginPath();
        ctx.ellipse(0, 0, hsize * 0.20, hsize * 0.075, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Subtle dark bottom-edge ambient occlusion for 3D weight
        const aoGrad = ctx.createRadialGradient(cx, cy - hsize * 0.15, hsize * 0.55, cx, cy, hsize * 1.15);
        aoGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
        aoGrad.addColorStop(1, `rgba(8, 0, 6, ${0.58 * vf})`);
        ctx.fillStyle = aoGrad;
        ctx.fillRect(cx - hsize * 1.2, cy - hsize * 1.2, hsize * 2.4, hsize * 2.4);

        // Soft glowing appearing love words ("My Sunshine", "My Love", "Jaan", etc.) filling inside the 3D Velvet Heart
        const wordFillFrac = clamp((progress - 0.30) / 0.64, 0, 1);
        if (wordFillFrac > 0.01 && heartWords.length > 0) {
          const total = heartWords.length;
          const revFloat = total * wordFillFrac;
          const revCount = Math.min(total, Math.ceil(revFloat));
          const sansFont = getComputedStyle(document.body).getPropertyValue("--font-sans");
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          for (let i = 0; i < revCount; i++) {
            const wd = heartWords[i];
            // Keep a clean elliptical breathing zone around the center "For You / ALWAYS & FOREVER" engraving
            const wordMidX = wd.x + (wd.w || 40) * 0.5;
            const inCenterBox =
              Math.abs(wordMidX - cx) < hsize * 0.48 &&
              Math.abs(wd.y - (cy + hsize * 0.04)) < hsize * 0.24;
            if (inCenterBox) continue;

            const age = revFloat - i;
            const appear = easeOutCubic(clamp(age / 3.8, 0, 1));
            let flash = 0;
            if (state.act === 2 && age < 6) flash = Math.max(0, 1 - age / 6);
            else if (state.act === 3) {
              const sh = Math.sin(state.elapsed * 2.0 + wd.shimmerPhase);
              if (sh > 0.945) flash = (sh - 0.945) / 0.055;
            }
            const alpha = appear * (0.48 + flash * 0.50);
            ctx.font = `${flash > 0.35 ? 600 : 500} ${wd.fontSize * 0.96}px ${sansFont}`;
            ctx.fillStyle = flash > 0.2
              ? `rgba(255, 248, 252, ${alpha})`
              : `rgba(255, 224, 238, ${alpha})`;
            ctx.shadowColor = "rgba(255, 190, 220, 0.6)";
            ctx.shadowBlur = flash > 0.2 ? 12 * flash : 4;
            ctx.fillText(wd.text, wd.x, wd.y + (1 - appear) * 8);
          }
          ctx.shadowBlur = 0;
        }

        ctx.restore();
      }

      // Orbiting golden-rose stardust ribbon wrapping gracefully around the 3D heart
      const orbitFrac = clamp((progress - 0.48) / 0.48, 0, 1);
      if (orbitFrac > 0.01) {
        const of = easeOutCubic(orbitFrac);
        const rot = state.act === 3 ? state.elapsed * 0.45 : 0;
        ctx.save();
        ctx.translate(cx, cy + hsize * 0.02);
        ctx.rotate(-0.24);
        ctx.beginPath();
        const maxA = Math.PI * 2 * of;
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * maxA;
          const ox = Math.cos(a) * hsize * 1.24;
          const oy = Math.sin(a) * hsize * 0.34;
          if (i === 0) ctx.moveTo(ox, oy);
          else ctx.lineTo(ox, oy);
        }
        ctx.strokeStyle = `rgba(255, 224, 185, ${0.34 * of})`;
        ctx.lineWidth = 1.2;
        ctx.shadowColor = theme.outline;
        ctx.shadowBlur = 10;
        ctx.stroke();

        // Twinkling orbiting stardust beads
        for (let k = 0; k < 14; k++) {
          const a = (k / 14) * Math.PI * 2 + rot;
          if (a % (Math.PI * 2) > maxA) continue;
          const ox = Math.cos(a) * hsize * 1.24;
          const oy = Math.sin(a) * hsize * 0.34;
          const sr = 1.4 + (k % 3) * 0.9;
          ctx.fillStyle = "#fff6e5";
          ctx.beginPath();
          ctx.arc(ox, oy, sr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Delicate glowing engraved script across the heart center
      const engFrac = clamp((progress - 0.68) / 0.28, 0, 1);
      if (engFrac > 0.01) {
        const ef = easeOutCubic(engFrac);
        const serifFont = getComputedStyle(document.body).getPropertyValue("--font-serif");
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `italic 500 ${Math.max(15, hsize * 0.135)}px ${serifFont}`;
        ctx.fillStyle = `rgba(255, 244, 248, ${0.92 * ef})`;
        ctx.shadowColor = "rgba(40, 0, 15, 0.75)";
        ctx.shadowBlur = 12;
        ctx.fillText(`For ${state.partner.trim() || "You"}`, cx, cy - hsize * 0.04);

        ctx.font = `500 ${Math.max(9.5, hsize * 0.068)}px ${getComputedStyle(document.body).getPropertyValue("--font-mono")}`;
        ctx.fillStyle = `rgba(255, 222, 234, ${0.72 * ef})`;
        ctx.fillText("ALWAYS & FOREVER", cx, cy + hsize * 0.14);
        ctx.restore();
      }
    } else {
      const total = heartWords.length;
      const revFloat = total * fillFrac;
      const revCount = Math.min(total, Math.ceil(revFloat));
      const sansFont = getComputedStyle(document.body).getPropertyValue("--font-sans");
      ctx.textBaseline = "middle";
      for (let i = 0; i < revCount; i++) {
        const wd = heartWords[i];
        const age = revFloat - i;
        const appear = easeOutCubic(clamp(age / 3.5, 0, 1));
        let r = Math.round(lerp(theme.coreRgb[0], theme.edgeRgb[0], wd.radial));
        let g = Math.round(lerp(theme.coreRgb[1], theme.edgeRgb[1], wd.radial));
        let b = Math.round(lerp(theme.coreRgb[2], theme.edgeRgb[2], wd.radial));
        let flash = 0;
        if (state.act === 2 && age < 6) flash = Math.max(0, 1 - age / 6);
        else if (state.act === 3) {
          const sh = Math.sin(state.elapsed * 2.1 + wd.shimmerPhase);
          if (sh > 0.955) flash = (sh - 0.955) / 0.045;
        }
        if (flash > 0.02) {
          r = Math.round(lerp(r, 255, flash * 0.92));
          g = Math.round(lerp(g, 242, flash * 0.92));
          b = Math.round(lerp(b, 250, flash * 0.92));
          ctx.shadowColor = theme.outline;
          ctx.shadowBlur = 12 * flash;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.font = `${flash > 0.35 ? 600 : 500} ${wd.fontSize}px ${sansFont}`;
        ctx.fillStyle = `rgba(${r},${g},${b},${appear * 0.94})`;
        ctx.fillText(wd.text, wd.x, wd.y + (1 - appear) * 10);
      }
      ctx.shadowBlur = 0;
    }
    ctx.restore();
  }

  // Softly pulsing glowing velvet heart shown during Act 1.5 ("touch my heart")
  function drawWaitingHeart(theme) {
    const cx = W * 0.50;
    const cy = H * 0.455;
    const s = Math.min(W * 0.16, H * 0.14);
    const beatCycle = (state.elapsed * (68 / 60)) % 1.0;
    const b1 = Math.exp(-Math.pow((beatCycle - 0.14) / 0.07, 2));
    const b2 = Math.exp(-Math.pow((beatCycle - 0.30) / 0.08, 2)) * 0.55;
    const pulse = 1.0 + (b1 + b2) * 0.075;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);

    // Warm crimson spotlight halo behind heart
    const halo = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s * 1.85);
    halo.addColorStop(0, rgbStr(theme.petalLight, 0.38 + (b1 + b2) * 0.14));
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, s * 1.85, 0, Math.PI * 2);
    ctx.fill();

    // Parametric sculpted velvet heart
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const [px, py] = heartPt(t, 0, 0, s);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    const grad = ctx.createRadialGradient(-s * 0.32, -s * 0.32, s * 0.05, 0, s * 0.1, s * 1.25);
    grad.addColorStop(0.0, rgbStr(theme.petalRim, 0.96));
    grad.addColorStop(0.28, rgbStr(theme.petalLight, 0.98));
    grad.addColorStop(0.68, rgbStr(theme.petalMid, 0.98));
    grad.addColorStop(1.0, rgbStr(theme.petalDark, 0.99));

    ctx.shadowColor = theme.outlineGlow;
    ctx.shadowBlur = 24 + (b1 + b2) * 14;
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = theme.outline;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }

  // Softly breathing closed velvet rosebud shown during "touch to bloom" stage
  function drawClosedRosebud(theme) {
    const cx = W * 0.50;
    const cy = H * 0.455;
    const s = Math.min(W * 0.22, H * 0.18);
    const breathe = 1.0 + 0.045 * Math.sin(state.elapsed * 2.4);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(breathe, breathe);

    // Warm crimson spotlight halo behind bud
    const halo = ctx.createRadialGradient(0, 0, s * 0.08, 0, 0, s * 1.4);
    halo.addColorStop(0, rgbStr(theme.petalLight, 0.34));
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, s * 1.4, 0, Math.PI * 2);
    ctx.fill();

    // Short delicate green stem & calyx cradling the bud
    ctx.beginPath();
    ctx.moveTo(0, s * 0.28);
    ctx.quadraticCurveTo(-s * 0.05, s * 0.68, -s * 0.02, s * 1.02);
    ctx.strokeStyle = "#2b6e44";
    ctx.lineWidth = Math.max(3, s * 0.06);
    ctx.lineCap = "round";
    ctx.stroke();

    // Two small calyx sepals hugging the closed bud
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.rotate(dir * 0.42);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.34);
      ctx.quadraticCurveTo(dir * s * 0.24, s * 0.12, dir * s * 0.12, -s * 0.18);
      ctx.quadraticCurveTo(0, s * 0.14, 0, s * 0.34);
      ctx.fillStyle = "#1d5232";
      ctx.fill();
      ctx.restore();
    }

    // 5 tightly wrapped velvet petals forming a closed rosebud
    const budPetals = [
      { ang: -0.35, w: 0.42, h: 0.66, dark: 0.35 },
      { ang: 0.35,  w: 0.42, h: 0.66, dark: 0.35 },
      { ang: -0.15, w: 0.36, h: 0.72, dark: 0.15 },
      { ang: 0.15,  w: 0.36, h: 0.72, dark: 0.15 },
      { ang: 0.0,   w: 0.30, h: 0.76, dark: 0.0 },
    ];
    for (const bp of budPetals) {
      ctx.save();
      ctx.rotate(bp.ang);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.30);
      ctx.bezierCurveTo(-s * bp.w, s * 0.10, -s * bp.w * 0.85, -s * bp.h * 0.65, 0, -s * bp.h);
      ctx.bezierCurveTo(s * bp.w * 0.85, -s * bp.h * 0.65, s * bp.w, s * 0.10, 0, s * 0.30);
      ctx.closePath();

      const grad = ctx.createRadialGradient(0, s * 0.18, s * 0.04, 0, -s * 0.38, s * 0.95);
      grad.addColorStop(0, rgbStr(theme.petalDark, 0.98));
      grad.addColorStop(0.5, rgbStr(mixRgb(theme.petalMid, theme.petalDark, bp.dark), 0.98));
      grad.addColorStop(0.9, rgbStr(theme.petalLight, 0.98));
      grad.addColorStop(1, rgbStr(theme.petalRim, 0.92));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = rgbStr(theme.petalRim, 0.38);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // Live Synced Python Code Generator
  // --------------------------------------------------------------------------
  function generatePythonCode() {
    const meta = SHAPE_META[state.shape];
    const theme = THEMES[state.theme];
    const partner = state.partner.trim() || "you";
    const linesArr = state.dialogue.map((l) => `    ${JSON.stringify(formatQuote(l))},`).join("\n");
    const poemArr = state.sidePoem.map((l) => `    ${JSON.stringify(formatQuote(l))},`).join("\n");

    return `#!/usr/bin/env python3
"""
${meta.file} — Handcrafted From Scratch
Artwork: ${meta.label} | Palette: ${theme.name}
Speakers: ${state.speakerA} & ${state.speakerB} | Dedicated to: ${partner}
Song: Ruposh OST — Teri Nazron Ke Sadke (starts ${fmtSec(state.songStart)}, ${state.songDuration}s clip)
"""

ARTWORK = ${JSON.stringify(state.shape)}
PALETTE = ${JSON.stringify(theme.name)}
SPEAKERS = (${JSON.stringify(state.speakerA)}, ${JSON.stringify(state.speakerB)})
PARTNER = ${JSON.stringify(partner)}
SONG_YT = "https://www.youtube.com/watch?v=${YT_VIDEO_ID}&t=${state.songStart}s"

DIALOGUE = [
${linesArr}
]

SIDE_POEM = [
${poemArr}
]

if __name__ == "__main__":
    print(f"Playing {ARTWORK} ({PALETTE}) dedicated to {PARTNER}...")
    for line in DIALOGUE:
        print(" ", line)
`;
  }

  function syncCodeViews() {
    const meta = SHAPE_META[state.shape];
    const code = generatePythonCode();
    codeFilename.textContent = meta.file;
    dockPyName.textContent = meta.file;
    codeModalTitle.textContent = `${meta.file} — Synced Python Script`;
    document.title = `For ${state.partner.trim() || "You"} — ${meta.label}`;
    liveCodeView.textContent = code;
    modalCodeContent.textContent = code;
    shapePillIcon.textContent = meta.icon;
    shapePillText.textContent = meta.label;
  }

  function logTerminal(msg, cls = "") {
    const line = document.createElement("div");
    if (cls) line.className = cls;
    line.textContent = msg;
    terminalLog.appendChild(line);
    terminalLog.scrollTop = terminalLog.scrollHeight;
  }

  // --------------------------------------------------------------------------
  // Act Transitions & Render Loop
  // --------------------------------------------------------------------------
  function startAct(actNum) {
    state.act = actNum;
    state.actStartTime = state.elapsed;
    lastSyncedLyricIdx = -1;
    const meta = SHAPE_META[state.shape];

    if (actNum === 1) {
      phaseLabel.textContent = `a quiet note · for ${(state.partner || "you").toLowerCase()}`;
      act1Overlay.classList.remove("hidden");
      if (bloomPrompt) bloomPrompt.classList.add("hidden");
      captionOverlay.classList.add("hidden");
      sidePoemOverlay.classList.add("hidden");
      // Keep song silent during Act I opening dialogue; it starts when they touch to bloom!
      bgAudio.pause();
      if (ytReady && ytPlayer && ytPlayer.pauseVideo) ytPlayer.pauseVideo();
      ytActuallyPlaying = false;
      updateAudioUI();
      terminalLog.innerHTML = "";
      logTerminal(`$ python3 ${meta.file} --artwork ${state.shape} --palette ${state.theme}`, "t-accent");
      logTerminal(`→ Act I: ${state.speakerA} & ${state.speakerB} dialogue...`);
    } else if (actNum === 1.5) {
      phaseLabel.textContent = `waiting for your touch`;
      act1Overlay.classList.add("hidden");
      captionOverlay.classList.add("hidden");
      sidePoemOverlay.classList.add("hidden");
      if (bloomLabelEl) {
        bloomLabelEl.textContent =
          state.shape === "heart"
            ? "touch my heart"
            : state.shape === "butterfly"
            ? "touch to awaken"
            : "touch to bloom";
      }
      if (bloomPrompt) bloomPrompt.classList.remove("hidden");
      updateAudioUI();
    } else if (actNum === 2) {
      phaseLabel.textContent = `${meta.verb} — for ${(state.partner || "you").toLowerCase()}`;
      act1Overlay.classList.add("hidden");
      if (bloomPrompt) bloomPrompt.classList.add("hidden");
      // Start the song right when they touch to bloom (synchronous inside touch gesture!)
      if (state.musicOn) {
        if (state.audioMode === "local" && state.customAudioUrl) {
          bgAudio.currentTime = state.songStart;
          bgAudio.play().catch(() => {});
        } else if (ytReady && ytPlayer) {
          playTrimmedYouTube(true);
        }
      }
      // On Rose, show ONLY the synced lyrics beside the flower (no extra bottom caption clutter)
      if (state.shape === "rose") {
        captionOverlay.classList.add("hidden");
      } else {
        captionOverlay.classList.remove("hidden");
        captionSpeakerEl.textContent = state.speakerA;
        captionQuoteEl.textContent = `“${formatQuote(state.act2Quote)}”`;
        captionSubEl.textContent = `${meta.label.toUpperCase()} · ${THEMES[state.theme].name.toUpperCase()} · FOR ${(state.partner || "YOU").toUpperCase()}`;
      }
      rebuildSidePoemDOM();
      logTerminal(`→ Act II: ${meta.verb} stroke by stroke...`, "t-ok");
    } else if (actNum === 3) {
      phaseLabel.textContent = `${meta.label.toLowerCase()} · alive in spotlight`;
      act1Overlay.classList.add("hidden");
      if (state.shape === "rose") {
        captionOverlay.classList.add("hidden");
      } else {
        captionOverlay.classList.remove("hidden");
        captionSpeakerEl.textContent = state.speakerB;
        captionQuoteEl.textContent = `“${formatQuote(state.act3Quote)}”`;
        const subPrefix =
          state.shape === "heart"
            ? "EVERY HEARTBEAT"
            : state.shape === "butterfly"
            ? "EVERY WINGBEAT"
            : "EVERY PETAL";
        captionSubEl.textContent = `${subPrefix} · MADE ONLY FOR ${(state.partner || "YOU").toUpperCase()}`;
      }
      updateSidePoemReveal(1.0);
      logTerminal("✓ Act III: artwork complete & breathing.", "t-ok");
    }
  }

  function replayFromScratch() {
    state.elapsed = 0;
    state.paused = false;
    playPauseIco.textContent = "⏸";
    playPauseLbl.textContent = "Pause";
    startAct(1);
  }

  let lastSyncedLyricIdx = -1;

  function getSongRelativeSeconds() {
    if (state.musicOn) {
      if (state.audioMode === "youtube") {
        // Hold lyrics until YouTube is genuinely playing AND seeked past songStart
        if (!ytReady || !ytActuallyPlaying || !ytPlayer || !ytPlayer.getCurrentTime) return -1;
        if (ytPlayer.getPlayerState && ytPlayer.getPlayerState() !== 1) return -1;
        const cur = ytPlayer.getCurrentTime();
        if (cur < state.songStart - 0.15) return -1;
        return cur - state.songStart;
      }
      if (state.audioMode === "local") {
        if (bgAudio.paused) return -1;
        return bgAudio.currentTime - state.songStart;
      }
    }
    return (state.elapsed - state.actStartTime) % state.songDuration;
  }

  function updateSyncedLyricsCaption() {
    if (state.act < 2 || state.shape === "rose") return;
    // Only show live synced song lyrics in bottom caption on Heart/Butterfly after 45% bloom in Act II
    const actTime = Math.max(0, state.elapsed - state.actStartTime);
    if (state.act === 2 && actTime < state.act2Duration * 0.45) return;

    const rel = getSongRelativeSeconds();
    let idx = 0;
    for (let i = SYNCED_LYRICS.length - 1; i >= 0; i--) {
      if (rel >= SYNCED_LYRICS[i].at) {
        idx = i;
        break;
      }
    }

    if (idx !== lastSyncedLyricIdx) {
      lastSyncedLyricIdx = idx;
      captionSpeakerEl.textContent = ytActuallyPlaying || (state.audioMode === "local" && !bgAudio.paused)
        ? "♪ TERI NAZRON KE SADKE"
        : state.speakerB;
      captionQuoteEl.classList.remove("lyric-pop");
      void captionQuoteEl.offsetWidth;
      captionQuoteEl.textContent = `“${SYNCED_LYRICS[idx].text}”`;
      captionQuoteEl.classList.add("lyric-pop");
    }
  }

  function renderFrame(dt) {
    const theme = THEMES[state.theme];
    const { cx, cy, size } = getStageCenter();

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, theme.bgTop);
    bg.addColorStop(1, theme.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const spot = ctx.createRadialGradient(cx, cy - size * 0.1, size * 0.08, cx, cy, size * 2.2);
    spot.addColorStop(0, theme.spot);
    spot.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, W, H);

    for (const p of bokehParticles) {
      if (!state.paused) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -12) {
          p.y = H + 12;
          p.x = Math.random() * W;
        }
        if (p.x < -12) p.x = W + 12;
        if (p.x > W + 12) p.x = -12;
      }
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(state.elapsed * 1.8 + p.ph));
      ctx.save();
      ctx.globalAlpha = tw * (p.soft ? 0.35 : 0.7);
      if (p.soft) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.4);
        g.addColorStop(0, theme.bokeh);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = theme.spark;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (state.act === 1) {
      const actTime = Math.max(0, state.elapsed - state.actStartTime);
      const lineDur = 3.2;
      const lines = state.dialogue.length ? state.dialogue : [`${state.speakerB}: teri nazron ke sadke, main jaan waar dunga.`];
      const idx = Math.max(0, Math.floor(actTime / lineDur));
      if (idx >= lines.length) {
        startAct(1.5);
        return;
      }
      const raw = formatQuote(lines[idx] || "");
      const colonIdx = raw.indexOf(":");
      const speaker = colonIdx > 0 ? raw.slice(0, colonIdx).trim() : state.speakerB;
      const msg = colonIdx > 0 ? raw.slice(colonIdx + 1).trim() : raw.trim();
      const localT = actTime - idx * lineDur;
      const chars = Math.min(msg.length, Math.floor((localT / 1.45) * msg.length) + 1);
      dialogueSpeakerEl.textContent = speaker;
      dialogueTextEl.textContent = `“${msg.slice(0, chars)}”`;
      return;
    }

    if (state.act === 1.5) {
      if (state.shape === "heart") {
        drawWaitingHeart(theme);
      } else {
        drawClosedRosebud(theme);
      }
      return;
    }

    const actTime = Math.max(0, state.elapsed - state.actStartTime);
    let progress = 1.0;
    if (state.act === 2) {
      progress = clamp(actTime / state.act2Duration, 0, 1);
      if (progress >= 1.0) startAct(3);
    }

    updateSidePoemReveal(progress);
    updateSyncedLyricsCaption();

    if (state.shape === "rose") {
      drawRealisticRose(progress, theme, dt);
    } else if (state.shape === "butterfly") {
      drawRealisticButterfly(progress, theme);
    } else {
      drawTypographicHeart(progress, theme);
    }
  }

  let lastTs = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = clamp((now - lastTs) / 1000, 0, 0.05);
    lastTs = now;
    if (!state.paused) state.elapsed += dt;
    renderFrame(dt);
  }

  function handleResize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = Math.max(320, rect.width);
    H = Math.max(320, rect.height);
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildSceneData();
  }

  // --------------------------------------------------------------------------
  // Edit Story Modal — Full Live Sync for Speakers, Story, Side Poem & Song
  // --------------------------------------------------------------------------
  let draft = {};
  let prevModalSpeakerA = "";
  let prevModalSpeakerB = "";

  function replaceSpeakerPrefixInTextarea(oldName, newName) {
    if (!oldName || !newName || oldName === newName) return;
    const oldLow = oldName.trim().toLowerCase();
    const updated = inpDialogue.value
      .split("\n")
      .map((line) => {
        const ci = line.indexOf(":");
        if (ci <= 0) return line;
        const sp = line.slice(0, ci).trim();
        if (sp.toLowerCase() === oldLow) {
          return `${newName.trim()}:${line.slice(ci + 1)}`;
        }
        return line;
      })
      .join("\n");
    inpDialogue.value = updated;
  }

  inpSpeakerA.addEventListener("input", () => {
    const next = inpSpeakerA.value.trim();
    if (next && prevModalSpeakerA) {
      replaceSpeakerPrefixInTextarea(prevModalSpeakerA, next);
      prevModalSpeakerA = next;
    }
  });

  inpSpeakerB.addEventListener("input", () => {
    const next = inpSpeakerB.value.trim();
    if (next && prevModalSpeakerB) {
      replaceSpeakerPrefixInTextarea(prevModalSpeakerB, next);
      prevModalSpeakerB = next;
    }
  });

  function openStoryModal() {
    draft = {
      shape: state.shape,
      style: state.style,
      theme: state.theme,
      preset: state.preset,
    };
    inpPartner.value = state.partner;
    inpSpeakerA.value = state.speakerA;
    inpSpeakerB.value = state.speakerB;
    prevModalSpeakerA = state.speakerA;
    prevModalSpeakerB = state.speakerB;
    inpDialogue.value = state.dialogue.join("\n");
    inpSidePoem.value = getActiveSidePoem().join("\n");
    inpClosingQuote.value = state.act3Quote;
    inpSongStart.value = state.songStart;
    inpSongDur.value = state.songDuration;
    refreshModalStates();
    storyModal.classList.remove("hidden");
  }

  function refreshModalStates() {
    document.querySelectorAll("#shape-choices .choice-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.shape === draft.shape);
    });
    document.querySelectorAll("#style-choices .choice-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.style === draft.style);
    });
    document.querySelectorAll("#theme-choices .theme-chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.theme === draft.theme);
    });
    document.querySelectorAll("#preset-choices .choice-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === draft.preset);
    });
    heartStyleGroup.classList.toggle("hidden", draft.shape !== "heart");
  }

  document.querySelectorAll("#shape-choices .choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      draft.shape = btn.dataset.shape;
      if (draft.shape === "butterfly") {
        inpSidePoem.value = (state.butterflyPoem || SCRIPT_PRESETS.nazron.butterflyPoem).join("\n");
      } else if (draft.shape === "rose") {
        inpSidePoem.value = (state.sidePoem || SCRIPT_PRESETS.nazron.sidePoem).join("\n");
      }
      refreshModalStates();
    });
  });

  document.querySelectorAll("#style-choices .choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      draft.style = btn.dataset.style;
      refreshModalStates();
    });
  });

  document.querySelectorAll("#theme-choices .theme-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      draft.theme = btn.dataset.theme;
      refreshModalStates();
    });
  });

  document.querySelectorAll("#preset-choices .choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pKey = btn.dataset.preset;
      const preset = SCRIPT_PRESETS[pKey];
      draft.preset = pKey;
      const spA = inpSpeakerA.value.trim() || preset.speakerA;
      const spB = inpSpeakerB.value.trim() || preset.speakerB;
      inpSpeakerA.value = spA;
      inpSpeakerB.value = spB;
      prevModalSpeakerA = spA;
      prevModalSpeakerB = spB;
      inpDialogue.value = preset.lines
        .map((l) => l.replace(/^SHE:/, `${spA}:`).replace(/^ME:/, `${spB}:`))
        .join("\n");
      inpSidePoem.value = (draft.shape === "butterfly" ? preset.butterflyPoem : preset.sidePoem).join("\n");
      inpClosingQuote.value = preset.act3Quote;
      refreshModalStates();
    });
  });

  inpAudioFile.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (state.customAudioUrl) URL.revokeObjectURL(state.customAudioUrl);
    state.customAudioUrl = URL.createObjectURL(file);
    state.customAudioName = file.name.replace(/\.[^.]+$/, "");
    state.audioMode = "local";
    bgAudio.src = state.customAudioUrl;
    songStatusText.textContent = `Loaded Local MP3: ${file.name} (starts ${fmtSec(state.songStart)}, ${state.songDuration}s loop)`;
    if (state.musicOn) {
      if (ytReady && ytPlayer && ytPlayer.pauseVideo) ytPlayer.pauseVideo();
      bgAudio.currentTime = state.songStart;
      bgAudio.play().catch(() => {});
    }
    updateAudioUI();
  });

  btnResetAudio.addEventListener("click", () => {
    state.audioMode = "youtube";
    bgAudio.pause();
    songStatusText.textContent = `Ruposh OST (YouTube) — starts at ${fmtSec(state.songStart)} for ${state.songDuration}s`;
    if (state.musicOn && ytReady && ytPlayer) {
      playTrimmedYouTube();
    }
    updateAudioUI();
  });

  btnResetStory.addEventListener("click", () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    const def = makeDefaultState();
    Object.assign(state, def);
    openStoryModal();
  });

  function applyThemeClass() {
    document.body.className = `theme-${state.theme}`;
  }

  btnSaveStory.addEventListener("click", () => {
    state.shape = draft.shape;
    state.style = draft.style;
    state.theme = draft.theme;
    state.preset = draft.preset;
    state.partner = inpPartner.value.trim() || "you";
    state.speakerA = inpSpeakerA.value.trim() || "SHE";
    state.speakerB = inpSpeakerB.value.trim() || "ME";
    state.dialogue = inpDialogue.value.split("\n").map((s) => s.trim()).filter(Boolean);
    const editedPoem = inpSidePoem.value.split("\n").map((s) => s.trim()).filter(Boolean);
    if (state.shape === "butterfly") {
      state.butterflyPoem = editedPoem;
    } else if (state.shape === "rose") {
      state.sidePoem = editedPoem;
    }
    state.act3Quote = inpClosingQuote.value.trim() || "teri nazron ke sadke, main jaan waar dunga.";
    state.songStart = Math.max(0, Math.min(300, parseInt(inpSongStart.value, 10) || 113));
    state.songDuration = Math.max(10, Math.min(120, parseInt(inpSongDur.value, 10) || 37));

    const preset = SCRIPT_PRESETS[state.preset] || SCRIPT_PRESETS.nazron;
    state.act2Quote = preset.act2Quote;

    savePersistedState();
    applyThemeClass();
    buildSceneData();
    rebuildSidePoemDOM();
    syncCodeViews();
    updateAudioUI();
    if (state.musicOn) {
      if (state.audioMode === "youtube") playTrimmedYouTube();
      else {
        bgAudio.currentTime = state.songStart;
        bgAudio.play().catch(() => {});
      }
    }
    storyModal.classList.add("hidden");
    replayFromScratch();
  });

  btnCloseStory.addEventListener("click", () => storyModal.classList.add("hidden"));
  btnCancelStory.addEventListener("click", () => storyModal.classList.add("hidden"));

  btnShapeCycle.addEventListener("click", () => {
    const nextIdx = (SHAPE_ORDER.indexOf(state.shape) + 1) % SHAPE_ORDER.length;
    state.shape = SHAPE_ORDER[nextIdx];
    savePersistedState();
    buildSceneData();
    rebuildSidePoemDOM();
    syncCodeViews();
    startAct(2);
  });

  btnSound.addEventListener("click", toggleMusic);
  btnSkipIntro.addEventListener("click", () => startAct(1.5));
  if (bloomPrompt) {
    bloomPrompt.addEventListener("click", () => {
      if (state.act === 1.5) startAct(2);
    });
  }
  btnReplay.addEventListener("click", replayFromScratch);

  btnPlayPause.addEventListener("click", () => {
    state.paused = !state.paused;
    playPauseIco.textContent = state.paused ? "▶" : "⏸";
    playPauseLbl.textContent = state.paused ? "Resume" : "Pause";
  });

  btnSplit.addEventListener("click", () => {
    state.splitOpen = !state.splitOpen;
    codePane.classList.toggle("hidden", !state.splitOpen);
    splitLbl.textContent = state.splitOpen ? "Cinema" : "Split Code";
    setTimeout(handleResize, 20);
  });

  btnStory.addEventListener("click", openStoryModal);

  function downloadPythonFile() {
    const meta = SHAPE_META[state.shape];
    const blob = new Blob([generatePythonCode()], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = meta.file;
    a.click();
    URL.revokeObjectURL(url);
  }

  btnExportModal.addEventListener("click", () => {
    syncCodeViews();
    codeModal.classList.remove("hidden");
  });
  btnPaneExport.addEventListener("click", downloadPythonFile);
  btnDownloadPy.addEventListener("click", downloadPythonFile);
  btnCloseCode.addEventListener("click", () => codeModal.classList.add("hidden"));

  btnCopyPy.addEventListener("click", () => {
    navigator.clipboard.writeText(generatePythonCode()).then(() => {
      btnCopyPy.textContent = "Copied!";
      setTimeout(() => (btnCopyPy.textContent = "Copy Code"), 1500);
    });
  });

  // --------------------------------------------------------------------------
  // Tap-to-Sync Word Timing Recorder (millisecond-exact sync to audio)
  // --------------------------------------------------------------------------
  let syncActive = false;
  let syncFlatWords = [];
  let syncCursor = 0;
  let syncRecorded = [];

  function openSyncModal() {
    storyModal.classList.add("hidden");
    syncModal.classList.remove("hidden");
    syncActive = false;
    syncCursor = 0;
    syncRecorded = [];
    syncFlatWords = [];
    DEFAULT_SYNCED_LYRICS.forEach((line, li) => {
      line.words.forEach(([, w]) => syncFlatWords.push({ li, word: w }));
    });
    syncProgressEl.textContent = `WORD 0 / ${syncFlatWords.length}`;
    syncCurrentWordEl.textContent = syncFlatWords[0].word;
    syncNextWordEl.textContent = "Click Start Song, then press Spacebar on each word as you hear it";
    btnSyncTap.disabled = true;
    btnSyncCopy.classList.add("hidden");
    btnSyncApply.classList.add("hidden");
  }

  function recordSyncWord() {
    if (!syncActive || syncCursor >= syncFlatWords.length) return;
    const rawT =
      state.audioMode === "youtube" && ytReady && ytPlayer && ytPlayer.getCurrentTime
        ? ytPlayer.getCurrentTime() - state.songStart
        : state.audioMode === "local" && !bgAudio.paused
        ? bgAudio.currentTime - state.songStart
        : 0;
    const t = Math.max(0, Math.round(rawT * 100) / 100);
    syncRecorded.push({ ...syncFlatWords[syncCursor], t });
    syncCursor++;
    syncProgressEl.textContent = `WORD ${syncCursor} / ${syncFlatWords.length}`;
    if (syncCursor < syncFlatWords.length) {
      syncCurrentWordEl.textContent = syncFlatWords[syncCursor].word;
      syncNextWordEl.textContent =
        syncCursor + 1 < syncFlatWords.length
          ? `Next: "${syncFlatWords[syncCursor + 1].word}"`
          : "Last word!";
    } else {
      syncActive = false;
      btnSyncTap.disabled = true;
      syncCurrentWordEl.textContent = "✓ All Words Synced!";
      syncNextWordEl.textContent = "Click Save Exact Sync to apply immediately.";
      btnSyncCopy.classList.remove("hidden");
      btnSyncApply.classList.remove("hidden");
    }
  }

  function buildRecordedLyrics() {
    const out = DEFAULT_SYNCED_LYRICS.map((l) => ({ at: 0, text: l.text, words: [] }));
    syncRecorded.forEach((r) => {
      out[r.li].words.push([r.t, r.word]);
    });
    out.forEach((l) => {
      l.at = l.words.length ? l.words[0][0] : 0;
    });
    return out;
  }

  if (btnOpenSync) btnOpenSync.addEventListener("click", openSyncModal);
  if (btnCloseSync) btnCloseSync.addEventListener("click", () => {
    syncActive = false;
    syncModal.classList.add("hidden");
  });
  if (btnSyncStart) btnSyncStart.addEventListener("click", () => {
    syncActive = true;
    syncCursor = 0;
    syncRecorded = [];
    btnSyncTap.disabled = false;
    btnSyncCopy.classList.add("hidden");
    btnSyncApply.classList.add("hidden");
    syncProgressEl.textContent = `WORD 0 / ${syncFlatWords.length}`;
    syncCurrentWordEl.textContent = syncFlatWords[0].word;
    syncNextWordEl.textContent = `Next: "${syncFlatWords[1].word}" — tap Spacebar when you hear "${syncFlatWords[0].word}"`;
    state.musicOn = true;
    if (state.audioMode === "local" && state.customAudioUrl) {
      bgAudio.currentTime = state.songStart;
      bgAudio.play().catch(() => {});
    } else if (ytReady && ytPlayer) {
      playTrimmedYouTube(true);
    }
  });
  if (btnSyncTap) btnSyncTap.addEventListener("click", recordSyncWord);
  if (btnSyncCopy) btnSyncCopy.addEventListener("click", () => {
    navigator.clipboard.writeText(JSON.stringify(buildRecordedLyrics())).then(() => {
      btnSyncCopy.textContent = "Copied!";
      setTimeout(() => (btnSyncCopy.textContent = "Copy Timings JSON"), 1500);
    });
  });
  if (btnSyncApply) btnSyncApply.addEventListener("click", () => {
    const rec = buildRecordedLyrics();
    SYNCED_LYRICS = rec;
    state.customLyrics = rec;
    const lastT = syncRecorded.length ? syncRecorded[syncRecorded.length - 1].t : 24;
    state.songDuration = Math.max(15, Math.ceil(lastT + 3));
    savePersistedState();
    rebuildSidePoemDOM();
    syncModal.classList.add("hidden");
    startAct(2);
  });

  window.addEventListener("keydown", (e) => {
    if (syncActive && e.code === "Space") {
      e.preventDefault();
      recordSyncWord();
      return;
    }
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.code === "Space") {
      e.preventDefault();
      btnPlayPause.click();
    } else if (e.key === "r" || e.key === "R") {
      replayFromScratch();
    } else if (e.key === "Escape") {
      syncActive = false;
      syncModal.classList.add("hidden");
      storyModal.classList.add("hidden");
      codeModal.classList.add("hidden");
    }
  });

  // Boot
  window.addEventListener("resize", handleResize);
  applyThemeClass();
  handleResize();
  rebuildSidePoemDOM();
  syncCodeViews();
  updateAudioUI();
  startAct(1);
  requestAnimationFrame(tick);
})();
