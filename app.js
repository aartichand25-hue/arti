const CONFIG = {
  OPENAI_API_KEY: "",
  OPENAI_MODEL: "gpt-4o-mini",
  STORAGE_KEY: "emergency_bot_reports_v3",
  LAST_GUIDE_KEY: "emergency_bot_last_guidance",
  CONTRAST_KEY: "emergency_bot_contrast",
  ALERTS_KEY: "emergency_bot_crowd_alerts",
  PROFILE_KEY: "emergency_bot_profile",
  CLIENT_ID_KEY: "emergency_bot_client_id",
  FAVORITES_KEY: "emergency_bot_contact_favorites",
  CALL_HISTORY_KEY: "emergency_bot_call_history"
};

const i18n = {
  en: {
    title: "Emergency Help Bot",
    intro: "Hi! Are you reporting an emergency? Choose a case type and I will guide you step by step.",
    reportTitle: "1) Report Problem",
    typeLabel: "Emergency Type",
    selectOne: "Select one",
    urgencyLabel: "Urgency",
    urgencyLow: "Low",
    urgencyMedium: "Medium",
    urgencyHigh: "High",
    detailsLabel: "Details",
    detailsPlaceholder: "Describe what happened, where you are, and immediate risks...",
    mediaLabel: "Upload Images / Short Video",
    voiceBtn: "Use Voice Input",
    locBtn: "Share Location",
    guideBtn: "Get Guidance",
    guidanceTitle: "2) AI Guidance",
    contactsTitle: "3) Emergency Contacts",
    mapTitle: "Real-Time Map / Nearby Services",
    tipsTitle: "AI Safety Tips",
    followTitle: "4) Follow-Up",
    historyTitle: "Emergency History / Analytics",
    languageLabel: "Language",
    rateLabel: "Rate guidance:"
  },
  hi: {
    title: "आपातकाल सहायता बॉट",
    intro: "नमस्ते! आपातकाल का प्रकार चुनें, मैं चरण-दर-चरण मदद करूंगा।",
    reportTitle: "1) समस्या रिपोर्ट करें",
    typeLabel: "आपातकाल का प्रकार",
    selectOne: "एक चुनें",
    urgencyLabel: "तत्कालता",
    urgencyLow: "कम",
    urgencyMedium: "मध्यम",
    urgencyHigh: "उच्च",
    detailsLabel: "विवरण",
    detailsPlaceholder: "क्या हुआ, आप कहां हैं, और तुरंत जोखिम क्या हैं लिखें...",
    mediaLabel: "तस्वीर / छोटा वीडियो अपलोड करें",
    voiceBtn: "वॉइस इनपुट",
    locBtn: "लोकेशन साझा करें",
    guideBtn: "मार्गदर्शन पाएं",
    guidanceTitle: "2) AI मार्गदर्शन",
    contactsTitle: "3) आपात संपर्क",
    mapTitle: "रियल-टाइम मैप / नज़दीकी सेवाएं",
    tipsTitle: "AI सुरक्षा टिप्स",
    followTitle: "4) फॉलो-अप",
    historyTitle: "आपात इतिहास / विश्लेषण",
    languageLabel: "भाषा",
    rateLabel: "मार्गदर्शन को रेट करें:"
  }
};

const typeLabels = {
  accident: "Accident",
  medical: "Medical Emergency",
  lost: "Lost Item",
  fire: "Fire",
  safety: "Safety Issue",
  missing: "Missing Person/Pet"
};

const contactsByType = {
  accident: [
    { icon: "🚑", type: "Ambulance", number: "108" },
    { icon: "👮", type: "Police", number: "100" },
    { icon: "🔥", type: "Fire", number: "101" },
    { icon: "🚨", type: "Emergency", number: "112" },
    { icon: "🩸", type: "Blood Bank", number: "104" }
  ],
  medical: [
    { icon: "🚑", type: "Ambulance", number: "108" },
    { icon: "🚨", type: "Emergency", number: "112" },
    { icon: "🏥", type: "Hospital Helpline", number: "104" },
    { icon: "☠️", type: "Poison Control", number: "1066" }
  ],
  lost: [
    { icon: "👮", type: "Police", number: "100" },
    { icon: "🚨", type: "Emergency", number: "112" },
    { icon: "🤝", type: "NGO Support", number: "1090" }
  ],
  fire: [
    { icon: "🔥", type: "Fire", number: "101" },
    { icon: "🚑", type: "Ambulance", number: "108" },
    { icon: "👮", type: "Police", number: "100" },
    { icon: "🚨", type: "Emergency", number: "112" }
  ],
  safety: [
    { icon: "👮", type: "Police", number: "100" },
    { icon: "👩", type: "Women Helpline", number: "1091" },
    { icon: "🧒", type: "Child Helpline", number: "1098" },
    { icon: "🚨", type: "Emergency", number: "112" }
  ],
  missing: [
    { icon: "👮", type: "Police", number: "100" },
    { icon: "🧒", type: "Child Helpline", number: "1098" },
    { icon: "🐾", type: "Animal Shelter", number: "1962" },
    { icon: "🚨", type: "Emergency", number: "112" }
  ]
};

const fallbackGuidance = {
  accident: [
    "Move to a safe place away from traffic or fire.",
    "Call 108 ambulance and 100/112 police immediately.",
    "Do not move injured people unless there is immediate danger.",
    "Give first aid only if trained.",
    "Share exact location and landmarks with responders."
  ],
  medical: [
    "Call 108/112 right now.",
    "Check breathing and consciousness.",
    "Start CPR only if trained and needed.",
    "Do not give food or water unless advised.",
    "Keep medicine and history ready for responders."
  ],
  lost: [
    "Check immediate area and nearby people.",
    "Note exact time and last known location.",
    "Report to police/lost-and-found.",
    "Secure cards/accounts for lost wallet/phone.",
    "Keep complaint number for follow-up."
  ],
  fire: [
    "Evacuate immediately using stairs.",
    "Call 101/112 and report exact location.",
    "Stay low to avoid smoke.",
    "Do not re-enter the building.",
    "If clothes catch fire: stop, drop, and roll."
  ],
  safety: [
    "Move to a safer public place.",
    "Call 100/112 and describe the threat.",
    "Avoid confrontation.",
    "Share live location with trusted contacts.",
    "Document evidence only if safe."
  ],
  missing: [
    "File a missing report immediately.",
    "Collect latest photo and clothing details.",
    "Check hospitals and transit points.",
    "Post verified details in community groups.",
    "Use one coordinator for updates."
  ]
};

const emergencyType = document.getElementById("emergencyType");
const urgency = document.getElementById("urgency");
const details = document.getElementById("details");
const reportForm = document.getElementById("reportForm");
const mediaUpload = document.getElementById("mediaUpload");
const mediaPreview = document.getElementById("mediaPreview");
const voiceBtn = document.getElementById("voiceBtn");
const locBtn = document.getElementById("locBtn");
const submitBtn = document.getElementById("submitBtn");
const guideBtn = document.getElementById("guideBtn");
const ttsBtn = document.getElementById("ttsBtn");
const voiceModeBtn = document.getElementById("voiceModeBtn");
const reportAlertBtn = document.getElementById("reportAlertBtn");
const contrastBtn = document.getElementById("contrastBtn");
const expandAllBtn = document.getElementById("expandAllBtn");
const collapseAllBtn = document.getElementById("collapseAllBtn");
const statusText = document.getElementById("statusText");
const emergencyTimer = document.getElementById("emergencyTimer");
const urgencyBadge = document.getElementById("urgencyBadge");
const assistantIntro = document.getElementById("assistantIntro");
const guidanceList = document.getElementById("guidanceList");
const contactList = document.getElementById("contactList");
const contactCategoryFilter = document.getElementById("contactCategoryFilter");
const favoriteContactsList = document.getElementById("favoriteContactsList");
const callHistoryList = document.getElementById("callHistoryList");
const followText = document.getElementById("followText");
const resolvedBtn = document.getElementById("resolvedBtn");
const moreHelpBtn = document.getElementById("moreHelpBtn");
const incidentLog = document.getElementById("incidentLog");
const chatWindow = document.getElementById("chatWindow");
const languageSelect = document.getElementById("languageSelect");
const filterType = document.getElementById("filterType");
const filterUrgency = document.getElementById("filterUrgency");
const sortBy = document.getElementById("sortBy");
const ratingButtons = document.getElementById("ratingButtons");
const ratingStatus = document.getElementById("ratingStatus");
const callAmbBtn = document.getElementById("callAmbBtn");
const callPoliceBtn = document.getElementById("callPoliceBtn");
const callFireBtn = document.getElementById("callFireBtn");
const sosBtn = document.getElementById("sosBtn");
const crowdAlertsList = document.getElementById("crowdAlertsList");
const alertBadge = document.getElementById("alertBadge");
const riskAssessmentText = document.getElementById("riskAssessmentText");
const safetyScoreText = document.getElementById("safetyScoreText");
const patternInsightsText = document.getElementById("patternInsightsText");
const gamificationText = document.getElementById("gamificationText");
const safeZoneInfo = document.getElementById("safeZoneInfo");
const mapStatus = document.getElementById("mapStatus");
const mapSearchInput = document.getElementById("mapSearchInput");
const mapSearchBtn = document.getElementById("mapSearchBtn");

let userLocation = null;
let map;
let userMarker;
let nearbyLayer;
let safeZoneLayer;
let crowdLayer;
let riskLayer;
let searchMarker;
let currentLanguage = "en";
let reports = loadReports();
let selectedRating = 0;
let timerId = null;
let voiceModeActive = false;
let voiceModeRec = null;
let crowdAlerts = loadAlerts();
let syncTimer = null;
let channel = null;
let latestNearbyServices = [];
let contactFavorites = loadContactFavorites();
let callHistory = loadCallHistory();
let isSubmittingReport = false;

const clientId = getClientId();
const profile = loadProfile();

function getClientId() {
  const existing = localStorage.getItem(CONFIG.CLIENT_ID_KEY);
  if (existing) return existing;
  const generated = `client_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  localStorage.setItem(CONFIG.CLIENT_ID_KEY, generated);
  return generated;
}

function loadProfile() {
  try {
    const raw = JSON.parse(localStorage.getItem(CONFIG.PROFILE_KEY) || "null");
    if (raw && typeof raw.points === "number") return raw;
  } catch {
    // noop
  }
  return { points: 0, badges: [] };
}

function saveProfile() {
  localStorage.setItem(CONFIG.PROFILE_KEY, JSON.stringify(profile));
}

function awardPoints(points, reason) {
  profile.points += points;
  const badges = [];
  if (profile.points >= 25) badges.push("Community Spotter");
  if (profile.points >= 60) badges.push("Safety Champion");
  if (profile.points >= 120) badges.push("Emergency Guardian");
  profile.badges = badges;
  saveProfile();
  gamificationText.textContent = `Community points: ${profile.points} | Badges: ${profile.badges.join(", ") || "None"} (${reason})`;
}

function applyLanguage(lang) {
  currentLanguage = i18n[lang] ? lang : "en";
  const dict = i18n[currentLanguage];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });
}

function setStatus(msg, tone = "") {
  statusText.textContent = msg;
  statusText.style.color = tone === "error" ? "#dc2626" : tone === "ok" ? "#15803d" : "#334155";
}

function addChat(role, text) {
  const node = document.createElement("div");
  node.className = `chat-msg ${role}`;
  node.textContent = text;
  chatWindow.appendChild(node);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function typeBotMessage(text) {
  const node = document.createElement("div");
  node.className = "chat-msg bot";
  chatWindow.appendChild(node);
  for (let i = 0; i < text.length; i += 1) {
    node.textContent += text[i];
    // eslint-disable-next-line no-await-in-loop
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function renderGuidance(items) {
  guidanceList.innerHTML = "";
  const defaultOpen = items.length < 10;
  items.forEach((step, idx) => {
    const card = document.createElement("details");
    card.className = "step-card";
    if (defaultOpen || idx < 2) card.open = true;

    const summary = document.createElement("summary");
    summary.textContent = `Step ${idx + 1}`;
    const body = document.createElement("p");
    body.textContent = step;
    card.appendChild(summary);
    card.appendChild(body);
    guidanceList.appendChild(card);
  });
}

function detectLanguageFromText(text) {
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  if (/\b(madad|bachao|jaldi|aag|madat)\b/i.test(text)) return "hi";
  return "en";
}

function isUnclear(userText) {
  if (userText.length < 24) return true;
  const hasLocationHint = /\b(at|near|road|street|park|home|office|hospital|station|city|area)\b/i.test(userText);
  return !hasLocationHint;
}

function clarifyingQuestions(type) {
  const common = "Can you tell me exactly what happened and where you are?";
  const byType = {
    accident: "How many injured people are there, and are they conscious?",
    medical: "What symptoms are visible right now?",
    lost: "What item is lost, and where was it last seen?",
    fire: "Is anyone trapped, and is the fire still active?",
    safety: "Are you in immediate danger right now?",
    missing: "Who is missing and when were they last seen?"
  };
  return [common, byType[type] || "Can you share more details?"];
}

const primaryContacts = [
  { id: "ambulance-102", icon: "🚑", type: "Ambulance (102)", number: "102", category: "medical" },
  { id: "ambulance-108", icon: "🚑", type: "Ambulance (108)", number: "108", category: "medical" },
  { id: "police-100", icon: "👮", type: "Police (100)", number: "100", category: "police" },
  { id: "fire-101", icon: "🔥", type: "Fire Brigade (101)", number: "101", category: "fire" },
  { id: "emergency-112", icon: "🚨", type: "Integrated Emergency (112)", number: "112", category: "disaster" }
];

const communityContacts = [
  { id: "red-cross", icon: "⛑", type: "Red Cross / NGO Helpline", number: "01123716441", category: "volunteer" },
  { id: "blood-bank", icon: "🩸", type: "Blood Bank Helpline", number: "104", category: "volunteer" },
  { id: "volunteer", icon: "🤝", type: "Community Safety Volunteer", number: "1090", category: "volunteer" },
  { id: "whatsapp-help", icon: "💬", type: "WhatsApp Helpline", whatsapp: "911234567890", category: "volunteer" },
  { id: "telegram-help", icon: "📨", type: "Telegram Helpline", telegram: "https://t.me/safety_support_bot", category: "volunteer" }
];

function loadContactFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem(CONFIG.FAVORITES_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveContactFavorites() {
  localStorage.setItem(CONFIG.FAVORITES_KEY, JSON.stringify(contactFavorites.slice(0, 50)));
}

function loadCallHistory() {
  try {
    const data = JSON.parse(localStorage.getItem(CONFIG.CALL_HISTORY_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveCallHistory() {
  localStorage.setItem(CONFIG.CALL_HISTORY_KEY, JSON.stringify(callHistory.slice(0, 100)));
}

function mapAmenityCategory(amenity = "") {
  if (amenity === "hospital") return "medical";
  if (amenity === "police") return "police";
  if (amenity === "fire_station") return "fire";
  return "disaster";
}

function distanceText(lat, lon) {
  if (!userLocation || typeof lat !== "number" || typeof lon !== "number") return "";
  const km = haversineKm(userLocation, { lat, lng: lon });
  return `${km.toFixed(1)} km`;
}

function addToFavorites(contact) {
  if (contactFavorites.some((item) => item.id === contact.id)) return;
  contactFavorites.unshift(contact);
  saveContactFavorites();
  renderFavoriteContacts();
}

function logCall(contact) {
  callHistory.unshift({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: contact.type,
    number: contact.number || "N/A",
    calledAt: Date.now()
  });
  saveCallHistory();
  renderCallHistory();
}

function renderContactCard(targetList, contact, { showFavorite = true } = {}) {
  const li = document.createElement("li");
  if (contact.category) li.classList.add(`contact-${contact.category}`);
  const dist = contact.distance ? ` | ${contact.distance}` : "";
  const category = contact.category ? ` [${contact.category}]` : "";
  li.innerHTML = `${contact.icon || "📍"} <strong>${contact.type}</strong>${category}${dist}`;

  const actions = document.createElement("div");
  actions.className = "contact-actions";

  if (contact.number) {
    const callLink = document.createElement("a");
    callLink.href = `tel:${contact.number}`;
    callLink.textContent = `Call ${contact.number}`;
    callLink.addEventListener("click", () => logCall(contact));
    actions.appendChild(callLink);
  }

  if (contact.lat && contact.lon) {
    const mapLink = document.createElement("a");
    mapLink.href = `https://www.openstreetmap.org/?mlat=${contact.lat}&mlon=${contact.lon}#map=16/${contact.lat}/${contact.lon}`;
    mapLink.target = "_blank";
    mapLink.rel = "noreferrer";
    mapLink.textContent = "Map";
    actions.appendChild(mapLink);
  }

  if (contact.whatsapp) {
    const wa = document.createElement("a");
    wa.href = `https://wa.me/${contact.whatsapp}`;
    wa.target = "_blank";
    wa.rel = "noreferrer";
    wa.textContent = "WhatsApp";
    actions.appendChild(wa);
  }

  if (contact.telegram) {
    const tg = document.createElement("a");
    tg.href = contact.telegram;
    tg.target = "_blank";
    tg.rel = "noreferrer";
    tg.textContent = "Telegram";
    actions.appendChild(tg);
  }

  if (showFavorite) {
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.textContent = "Favorite";
    favBtn.addEventListener("click", () => addToFavorites(contact));
    actions.appendChild(favBtn);
  }

  li.appendChild(actions);
  targetList.appendChild(li);
}

function renderFavoriteContacts() {
  favoriteContactsList.innerHTML = "";
  if (!contactFavorites.length) {
    const li = document.createElement("li");
    li.textContent = "No favorite contacts yet.";
    favoriteContactsList.appendChild(li);
    return;
  }
  contactFavorites.slice(0, 8).forEach((contact) => renderContactCard(favoriteContactsList, contact, { showFavorite: false }));
}

function renderCallHistory() {
  callHistoryList.innerHTML = "";
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const recent = callHistory.filter((entry) => entry.calledAt >= cutoff);
  if (!recent.length) {
    const li = document.createElement("li");
    li.textContent = "No calls in the last 24 hours.";
    callHistoryList.appendChild(li);
    return;
  }
  recent.slice(0, 10).forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = `${entry.name} (${entry.number}) - ${new Date(entry.calledAt).toLocaleTimeString()}`;
    callHistoryList.appendChild(li);
  });
}

function renderContacts(type, nearby = []) {
  latestNearbyServices = nearby;
  contactList.innerHTML = "";
  const selectedCategory = contactCategoryFilter?.value || "all";

  const typed = (contactsByType[type] || []).map((c, idx) => ({
    id: `${type}_${idx}_${c.number || c.type}`,
    ...c,
    category: c.category || (c.type.toLowerCase().includes("fire") ? "fire" : c.type.toLowerCase().includes("police") ? "police" : "medical")
  }));

  const dynamicNearby = nearby.slice(0, 8).map((item, idx) => ({
    id: `nearby_${idx}_${item.lat}_${item.lon}`,
    icon: "📍",
    type: item.tags?.name || item.tags?.amenity || "Nearby Service",
    number: item.tags?.phone ? item.tags.phone.split(";")[0].trim() : "",
    category: mapAmenityCategory(item.tags?.amenity),
    lat: item.lat,
    lon: item.lon,
    distance: distanceText(item.lat, item.lon)
  }));

  const merged = [...primaryContacts, ...typed, ...dynamicNearby, ...communityContacts];
  const unique = merged.filter((item, idx, arr) => idx === arr.findIndex((x) => x.id === item.id));
  const filtered = selectedCategory === "all" ? unique : unique.filter((c) => c.category === selectedCategory);

  filtered.forEach((contact) => renderContactCard(contactList, contact));
  renderFavoriteContacts();
  renderCallHistory();
}

function saveLastGuidance(payload) {
  localStorage.setItem(CONFIG.LAST_GUIDE_KEY, JSON.stringify(payload));
}

function loadLastGuidance() {
  try {
    return JSON.parse(localStorage.getItem(CONFIG.LAST_GUIDE_KEY) || "null");
  } catch {
    return null;
  }
}

function loadReports() {
  try {
    const data = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveReports() {
  localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(reports));
}

function loadAlerts() {
  try {
    const data = JSON.parse(localStorage.getItem(CONFIG.ALERTS_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveAlerts() {
  localStorage.setItem(CONFIG.ALERTS_KEY, JSON.stringify(crowdAlerts.slice(0, 300)));
}

function haversineKm(a, b) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x = Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return 2 * R * Math.asin(Math.sqrt(x));
}

function renderCrowdAlerts() {
  crowdAlertsList.innerHTML = "";
  if (crowdLayer) crowdLayer.clearLayers();
  const now = Date.now();
  crowdAlerts
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 25)
    .forEach((alert) => {
      const li = document.createElement("li");
      li.className = "alert-item";
      const mins = Math.max(1, Math.round((now - alert.createdAt) / 60000));
      li.textContent = `${typeLabels[alert.type] || alert.type} | ${alert.urgency.toUpperCase()} | ${mins}m ago | ${alert.summary}`;
      crowdAlertsList.appendChild(li);

      if (crowdLayer && typeof alert.lat === "number") {
        const marker = L.circleMarker([alert.lat, alert.lng], {
          radius: alert.urgency === "high" ? 8 : 6,
          color: "#b91c1c",
          fillColor: "#ef4444",
          fillOpacity: 0.8
        }).addTo(crowdLayer);
        marker.bindPopup(`🚨 ${typeLabels[alert.type] || alert.type}<br/>${alert.summary}`);
      }
    });
  if (alertBadge) {
    const activeCount = crowdAlerts.filter((item) => Date.now() - item.createdAt < 24 * 60 * 60 * 1000).length;
    alertBadge.textContent = `${activeCount} active`;
  }
}

function mergeAlert(alert, fromBroadcast = false) {
  if (crowdAlerts.some((a) => a.id === alert.id)) return;
  crowdAlerts.unshift(alert);
  saveAlerts();
  renderCrowdAlerts();
  updateSafetyScore();
  updatePatternInsights();

  if (fromBroadcast && userLocation && typeof alert.lat === "number") {
    const d = haversineKm(userLocation, { lat: alert.lat, lng: alert.lng });
    if (d <= 3) notifyUser("Nearby Emergency Alert", `${typeLabels[alert.type] || alert.type} reported ${d.toFixed(1)} km away.`);
  }
}

function addIncident(report) {
  reports.unshift(report);
  saveReports();
  renderReportList();
  updatePatternInsights();
}

function renderReportList() {
  incidentLog.innerHTML = "";
  const sorted = [...reports].sort((a, b) => sortBy.value === "oldest" ? new Date(a.createdAt) - new Date(b.createdAt) : new Date(b.createdAt) - new Date(a.createdAt));
  const filtered = sorted.filter((item) => (filterType.value === "all" || item.type === filterType.value) && (filterUrgency.value === "all" || item.urgency === filterUrgency.value));
  filtered.slice(0, 40).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${new Date(item.createdAt).toLocaleString()} | ${item.type} | ${item.urgency} | ${item.summary}${item.rating ? ` | rating:${item.rating}` : ""}`;
    incidentLog.appendChild(li);
  });
}

function getUrgencyPrefix(level) {
  if (level === "high") return ["Call emergency lines now.", "Move to immediate safety."];
  if (level === "medium") return ["Take immediate precautions and alert responders."];
  return ["Assess the situation and stay alert."];
}

function updateUrgencyBadge() {
  urgencyBadge.className = "urgency-badge";
  urgencyBadge.classList.add(`urgency-${urgency.value}`);
  urgencyBadge.textContent = urgency.value.charAt(0).toUpperCase() + urgency.value.slice(1);
}

function startEmergencyTimer(seconds = 180) {
  if (timerId) clearInterval(timerId);
  let remaining = seconds;
  timerId = setInterval(() => {
    const m = String(Math.floor(remaining / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    emergencyTimer.textContent = `Help is on the way - keep emergency lines open (${m}:${s})`;
    remaining -= 1;
    if (remaining < 0) {
      clearInterval(timerId);
      timerId = null;
      emergencyTimer.textContent = "Continue sharing updates with responders until help arrives.";
    }
  }, 1000);
}

function stopEmergencyTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
  emergencyTimer.textContent = "";
}

function readGuidanceAloud(lines) {
  if (!window.speechSynthesis) return;
  const data = lines || [assistantIntro.textContent].concat(Array.from(guidanceList.querySelectorAll(".step-card p")).map((n) => n.textContent)).filter(Boolean);
  if (!data.length) return;
  const utterance = new SpeechSynthesisUtterance(data.join(". "));
  utterance.lang = currentLanguage === "hi" ? "hi-IN" : "en-US";
  utterance.rate = 0.95;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function notifyUser(title, body) {
  if (!("Notification" in window)) return;
  if (Notification.permission === "granted") {
    new Notification(title, { body });
    return;
  }
  if (Notification.permission !== "denied") Notification.requestPermission();
}

function mediaRiskAnalysis(files = [], type = "") {
  let score = 0;
  const tags = [];
  Array.from(files).forEach((f) => {
    const name = f.name.toLowerCase();
    if (/blood|injury|fracture|burn|smoke|fire|crash/.test(name)) {
      score += 2;
      tags.push(name.match(/blood|injury|fracture|burn|smoke|fire|crash/)[0]);
    }
    if (f.type.startsWith("video/")) score += 1;
  });
  if (type === "fire" || type === "medical") score += 1;
  return { score, tags: [...new Set(tags)] };
}

function assessRisk({ type, urgencyLevel, text, mediaScore, nearbyCriticalCount }) {
  let score = urgencyLevel === "high" ? 7 : urgencyLevel === "medium" ? 4 : 2;
  if (/unconscious|bleeding|trapped|explosion|heavy smoke|major crash|child missing/i.test(text)) score += 4;
  if (type === "fire" || type === "medical" || type === "accident") score += 2;
  score += mediaScore;
  score += Math.min(3, nearbyCriticalCount);

  const level = score >= 10 ? "high" : score >= 6 ? "medium" : "low";
  const priority = level === "high"
    ? "High risk: Call Ambulance + Fire + Police immediately and move to nearest safe zone."
    : level === "medium"
      ? "Medium risk: Call Ambulance/Police, isolate hazard, and stay in a safe public area."
      : "Low risk: Monitor carefully, report details, and keep emergency contact ready.";

  return { level, score, priority };
}

function updateRiskPanel(risk, mediaInfo) {
  riskAssessmentText.className = `risk-${risk.level}`;
  const mediaText = mediaInfo.tags.length ? ` Media signals: ${mediaInfo.tags.join(", ")}.` : "";
  riskAssessmentText.textContent = `Risk ${risk.level.toUpperCase()} (score ${risk.score}). ${risk.priority}${mediaText}`;
}

function updatePatternInsights() {
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const combined = reports
    .filter((r) => new Date(r.createdAt).getTime() >= sevenDaysAgo)
    .concat(crowdAlerts.filter((a) => a.createdAt >= sevenDaysAgo));

  if (!combined.length) {
    patternInsightsText.textContent = "Predictive patterns: Not enough data yet.";
    return;
  }

  const counts = combined.reduce((acc, item) => {
    const key = item.type || "unknown";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  patternInsightsText.textContent = `Predictive pattern: ${top[0]} incidents are highest this week (${top[1]} reports). Proceed with caution in repeated hotspots.`;
}

function updateSafetyScore() {
  if (!userLocation) {
    safetyScoreText.textContent = "Safety Score: Share location to calculate area risk.";
    return;
  }
  const recent = crowdAlerts.filter((a) => Date.now() - a.createdAt < 24 * 60 * 60 * 1000);
  const nearby = recent.filter((a) => typeof a.lat === "number" && haversineKm(userLocation, { lat: a.lat, lng: a.lng }) <= 5);
  let score = 100;
  score -= nearby.length * 10;
  score -= nearby.filter((a) => a.urgency === "high").length * 8;
  const hour = new Date().getHours();
  if (hour >= 22 || hour <= 5) score -= 10;
  score = Math.max(10, Math.min(100, score));
  const msg = score < 45 ? "Area currently risky - proceed with caution." : score < 70 ? "Moderate caution advised." : "Area relatively stable.";
  safetyScoreText.textContent = `Safety Score: ${score}/100. ${msg}`;
}

function renderPredictiveRiskZones() {
  if (!riskLayer || !userLocation) return;
  riskLayer.clearLayers();
  const recent = crowdAlerts.filter((a) => Date.now() - a.createdAt < 6 * 60 * 60 * 1000 && a.urgency === "high" && typeof a.lat === "number");
  const near = recent.filter((a) => haversineKm(userLocation, { lat: a.lat, lng: a.lng }) <= 3);
  if (near.length >= 3) {
    const center = near.reduce((acc, a) => ({ lat: acc.lat + a.lat / near.length, lng: acc.lng + a.lng / near.length }), { lat: 0, lng: 0 });
    L.circle([center.lat, center.lng], {
      radius: 900,
      color: "#dc2626",
      fillColor: "#fca5a5",
      fillOpacity: 0.2
    }).addTo(riskLayer).bindPopup("Predicted risk zone from multiple nearby alerts.");
    notifyUser("Predictive Warning", "Multiple emergency alerts nearby. Avoid this zone if possible.");
  }
}

async function getAIGuidance(type, urgencyLevel, userText, riskPriority) {
  if (!CONFIG.OPENAI_API_KEY) {
    return {
      greeting: "Hi! I am here to help you. Stay calm.",
      clarifyingQuestions: [],
      steps: [...getUrgencyPrefix(urgencyLevel), riskPriority, ...(fallbackGuidance[type] || ["Call emergency services 112."])].slice(0, 8),
      followUp: "Is the person safe now?"
    };
  }

  const prompt = `
You are an AI-powered Emergency Assistant.
Emergency type: ${typeLabels[type] || type}
Urgency: ${urgencyLevel}
User report: ${userText}
Risk hint: ${riskPriority}
Location: ${userLocation ? `Lat ${userLocation.lat.toFixed(4)}, Lng ${userLocation.lng.toFixed(4)}` : "Not provided"}
Return JSON only:
{
"greeting":"short calm greeting",
"clarifying_questions":["q1","q2"],
"steps":["step1","step2","step3","step4","step5","step6"],
"follow_up":"Is the person safe now?"
}`.trim();

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${CONFIG.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: CONFIG.OPENAI_MODEL,
      temperature: 0.2,
      messages: [
        { role: "system", content: "Prioritize life safety and official emergency response." },
        { role: "user", content: prompt }
      ]
    })
  });

  if (!response.ok) throw new Error("AI guidance failed");

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || "{}";
  const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/, "");
  const parsed = JSON.parse(cleaned);
  return {
    greeting: parsed.greeting || "Hi! I am here to help you.",
    clarifyingQuestions: Array.isArray(parsed.clarifying_questions) ? parsed.clarifying_questions.slice(0, 2) : [],
    steps: Array.isArray(parsed.steps) ? parsed.steps.slice(0, 8) : [],
    followUp: parsed.follow_up || "Is the person safe now?"
  };
}

function initMap() {
  if (typeof L === "undefined") {
    mapStatus.textContent = "Map library failed to load. Check internet and refresh.";
    return;
  }

  try {
    map = L.map("map").setView([20.5937, 78.9629], 5);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);
    nearbyLayer = L.layerGroup().addTo(map);
    safeZoneLayer = L.layerGroup().addTo(map);
    crowdLayer = L.layerGroup().addTo(map);
    riskLayer = L.layerGroup().addTo(map);
    renderCrowdAlerts();
    mapStatus.textContent = "Map ready.";
    setTimeout(() => map.invalidateSize(), 100);
  } catch {
    mapStatus.textContent = "Could not initialize map. Try refreshing the page.";
  }
}

async function loadNearbyServices(lat, lon) {
  if (!map || !nearbyLayer) return [];
  nearbyLayer.clearLayers();
  const query = `
[out:json];
(
  node["amenity"="hospital"](around:3500,${lat},${lon});
  node["amenity"="police"](around:3500,${lat},${lon});
  node["amenity"="fire_station"](around:3500,${lat},${lon});
);
out body 30;`.trim();

  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: query
  });
  if (!res.ok) return [];

  const data = await res.json();
  const elements = data.elements || [];
  elements.forEach((item) => {
    L.marker([item.lat, item.lon]).addTo(nearbyLayer).bindPopup(item.tags?.name || item.tags?.amenity || "Service");
  });
  return elements;
}

async function loadSafeZones(lat, lon) {
  if (!map || !safeZoneLayer) return [];
  safeZoneLayer.clearLayers();
  const query = `
[out:json];
(
  node["amenity"="shelter"](around:5000,${lat},${lon});
  node["amenity"="community_centre"](around:5000,${lat},${lon});
  node["amenity"="police"](around:5000,${lat},${lon});
);
out body 20;`.trim();

  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: query
  });
  if (!res.ok) return [];

  const data = await res.json();
  const zones = data.elements || [];
  zones.forEach((z) => {
    L.circleMarker([z.lat, z.lon], {
      radius: 6,
      color: "#166534",
      fillColor: "#22c55e",
      fillOpacity: 0.8
    }).addTo(safeZoneLayer).bindPopup(`Safe Zone: ${z.tags?.name || z.tags?.amenity || "Shelter"}`);
  });

  const nearest = zones[0];
  if (nearest) {
    safeZoneInfo.textContent = `Nearest safe zone: ${nearest.tags?.name || nearest.tags?.amenity || "Shelter"} at ${nearest.lat.toFixed(4)}, ${nearest.lon.toFixed(4)}`;
    safeZoneInfo.className = "safe-zone";
  } else {
    safeZoneInfo.textContent = "No mapped shelters nearby. Move to nearest police station or hospital.";
    safeZoneInfo.className = "muted";
  }
  return zones;
}

async function updateLocationAndMap(position) {
  userLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
  if (!map) {
    setStatus("Location captured, but map is unavailable right now.", "error");
    return [];
  }
  if (userMarker) map.removeLayer(userMarker);
  userMarker = L.marker([userLocation.lat, userLocation.lng]).addTo(map).bindPopup("You are here");
  map.setView([userLocation.lat, userLocation.lng], 14);

  const nearby = await loadNearbyServices(userLocation.lat, userLocation.lng);
  await loadSafeZones(userLocation.lat, userLocation.lng);
  renderContacts(emergencyType.value, nearby);
  updateSafetyScore();
  renderPredictiveRiskZones();
  return nearby;
}

function requestLocation() {
  if (!navigator.geolocation) {
    setStatus("Geolocation not supported in this browser.", "error");
    return;
  }

  setStatus("Requesting location permission...");
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      await updateLocationAndMap(pos);
      setStatus("Location shared and map updated.", "ok");
    },
    () => setStatus("Location access denied or unavailable.", "error"),
    { enableHighAccuracy: true, timeout: 9000 }
  );
}

async function searchMapLocation() {
  if (!map) {
    setStatus("Map is unavailable. Refresh page with internet connection.", "error");
    return;
  }
  const query = (mapSearchInput.value || "").trim();
  if (!query) {
    setStatus("Enter a place or address to search on the map.", "error");
    return;
  }

  try {
    setStatus("Searching location...");
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error("search failed");
    const results = await res.json();
    if (!Array.isArray(results) || !results.length) {
      setStatus("No matching location found. Try a different search.", "error");
      return;
    }

    const location = results[0];
    const lat = Number(location.lat);
    const lng = Number(location.lon);
    map.setView([lat, lng], 14);

    if (searchMarker) map.removeLayer(searchMarker);
    searchMarker = L.marker([lat, lng]).addTo(map).bindPopup(`Search result: ${location.display_name}`);
    searchMarker.openPopup();
    setStatus("Location found on map.", "ok");
  } catch {
    setStatus("Could not search location right now. Check internet connection.", "error");
  }
}

function scheduleFollowUpNotification() {
  setTimeout(() => notifyUser("Emergency Follow-Up", "Is the person safe now? Open the app to update status."), 30000);
}

function wireQuickActions() {
  callAmbBtn.addEventListener("click", () => {
    window.location.href = "tel:108";
  });
  callPoliceBtn.addEventListener("click", () => {
    window.location.href = "tel:100";
  });
  callFireBtn.addEventListener("click", () => {
    window.location.href = "tel:101";
  });
  sosBtn.addEventListener("click", () => {
    const locText = userLocation ? `Location: ${userLocation.lat.toFixed(5)}, ${userLocation.lng.toFixed(5)}` : "Location not shared";
    const message = encodeURIComponent(`SOS! I need urgent help. ${locText}`);
    window.location.href = `sms:?&body=${message}`;
  });
}

function wireMediaUpload() {
  mediaUpload.addEventListener("change", () => {
    mediaPreview.innerHTML = "";
    Array.from(mediaUpload.files || []).slice(0, 4).forEach((file) => {
      const url = URL.createObjectURL(file);
      if (file.type.startsWith("image/")) {
        const img = document.createElement("img");
        img.src = url;
        img.alt = file.name;
        mediaPreview.appendChild(img);
        return;
      }
      if (file.type.startsWith("video/")) {
        const video = document.createElement("video");
        video.src = url;
        video.controls = true;
        mediaPreview.appendChild(video);
      }
    });
  });
}

function wireRatings() {
  ratingButtons.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-rating]");
    if (!btn) return;
    selectedRating = Number(btn.dataset.rating);
    ratingButtons.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    ratingStatus.textContent = `Thanks. You rated this guidance ${selectedRating}/5.`;

    if (reports.length > 0) {
      reports[0].rating = selectedRating;
      saveReports();
      renderReportList();
      awardPoints(2, "Rated AI guidance");
    }
  });
}

function startVoiceInput(singleShot = true) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    setStatus("Voice input is not supported in this browser.", "error");
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = currentLanguage === "hi" ? "hi-IN" : "en-US";
  recognition.interimResults = false;
  recognition.continuous = !singleShot;
  recognition.maxAlternatives = 1;
  return recognition;
}

voiceBtn.addEventListener("click", () => {
  const recognition = startVoiceInput(true);
  if (!recognition) return;
  setStatus("Listening... speak your emergency details.");
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    details.value = details.value ? `${details.value} ${transcript}` : transcript;
    const detected = detectLanguageFromText(transcript);
    if (detected !== currentLanguage) {
      currentLanguage = detected;
      languageSelect.value = detected;
      applyLanguage(detected);
    }
    addChat("user", transcript);
    setStatus("Voice details captured.", "ok");
  };
  recognition.onerror = () => setStatus("Could not capture voice input. Try again.", "error");
  recognition.start();
});

voiceModeBtn.addEventListener("click", () => {
  if (voiceModeActive) {
    voiceModeActive = false;
    if (voiceModeRec) voiceModeRec.stop();
    voiceModeBtn.textContent = "🎙 Voice Emergency Mode";
    setStatus("Voice emergency mode stopped.");
    return;
  }

  const recognition = startVoiceInput(false);
  if (!recognition) return;
  voiceModeActive = true;
  voiceModeRec = recognition;
  voiceModeBtn.textContent = "🛑 Stop Voice Mode";
  setStatus("Voice emergency mode active. Say 'Help me'.", "ok");
  readGuidanceAloud(["Voice emergency mode is active. Say help me to trigger urgent guidance."]);

  recognition.onresult = (event) => {
    const transcript = event.results[event.results.length - 1][0].transcript;
    const detected = detectLanguageFromText(transcript);
    if (detected !== currentLanguage) {
      currentLanguage = detected;
      languageSelect.value = detected;
      applyLanguage(detected);
    }
    addChat("user", transcript);

    if (/help me|bachao|madad/i.test(transcript)) {
      urgency.value = "high";
      updateUrgencyBadge();
      if (!details.value) details.value = transcript;
      if (!emergencyType.value) emergencyType.value = "safety";
      readGuidanceAloud(["Emergency trigger detected. I am preparing high priority guidance."]);
      guideBtn.click();
    }
  };

  recognition.onerror = () => setStatus("Voice mode had an error. Restart if needed.", "error");
  recognition.onend = () => {
    if (voiceModeActive) recognition.start();
  };
  recognition.start();
});

locBtn.addEventListener("click", requestLocation);

reportAlertBtn.addEventListener("click", () => {
  if (!emergencyType.value) {
    setStatus("Choose emergency type before reporting local alert.", "error");
    return;
  }

  const alert = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    source: clientId,
    type: emergencyType.value,
    urgency: urgency.value,
    summary: (details.value.trim() || "Nearby emergency reported").slice(0, 90),
    lat: userLocation?.lat,
    lng: userLocation?.lng,
    createdAt: Date.now()
  };

  mergeAlert(alert);
  if (channel) channel.postMessage({ kind: "crowd_alert", payload: alert });
  awardPoints(5, "Reported community alert");
  setStatus("Local emergency alert published to community radar.", "ok");
});

async function runGuidanceFlow({ fromFormSubmit = false } = {}) {
  if (isSubmittingReport) return;
  const type = emergencyType.value;
  const urgencyLevel = urgency.value;
  const userText = details.value.trim();

  if (!type) {
    setStatus("Hi! Please select an emergency type.", "error");
    return;
  }
  if (!userText) {
    setStatus("Hi! Can you tell me exactly what happened and where you are?", "error");
    return;
  }

  isSubmittingReport = true;
  if (fromFormSubmit) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
  }
  addChat("user", `${typeLabels[type]} (${urgencyLevel}) - ${userText}`);
  setStatus("Preparing emergency guidance...");
  if (urgencyLevel === "high") startEmergencyTimer(180);
  else stopEmergencyTimer();

  try {
    let nearby = [];
    if (userLocation) {
      nearby = await loadNearbyServices(userLocation.lat, userLocation.lng);
      await loadSafeZones(userLocation.lat, userLocation.lng);
    }
    renderContacts(type, nearby);

    const mediaInfo = mediaRiskAnalysis(mediaUpload.files, type);
    const nearbyCriticalCount = crowdAlerts.filter((a) => a.urgency === "high" && userLocation && typeof a.lat === "number" && haversineKm(userLocation, { lat: a.lat, lng: a.lng }) < 2.5).length;
    const risk = assessRisk({
      type,
      urgencyLevel,
      text: userText,
      mediaScore: mediaInfo.score,
      nearbyCriticalCount
    });
    updateRiskPanel(risk, mediaInfo);

    const ai = await getAIGuidance(type, urgencyLevel, userText, risk.priority);
    assistantIntro.textContent = ai.greeting;
    await typeBotMessage(ai.greeting);

    const unclear = isUnclear(userText);
    const questions = ai.clarifyingQuestions.length ? ai.clarifyingQuestions : clarifyingQuestions(type);
    const steps = ai.steps.length ? ai.steps : fallbackGuidance[type];
    const merged = unclear ? [...questions, risk.priority, ...steps] : [risk.priority, ...steps];
    renderGuidance(merged.slice(0, 10));
    for (const step of merged.slice(0, 4)) {
      // eslint-disable-next-line no-await-in-loop
      await typeBotMessage(step);
    }

    saveLastGuidance({
      savedAt: new Date().toISOString(),
      type,
      urgency: urgencyLevel,
      steps: merged.slice(0, 10),
      intro: ai.greeting
    });

    followText.textContent = ai.followUp || "Is the person safe now?";
    notifyUser("Guidance Ready", "Emergency guidance is ready. Follow the first steps now.");
    scheduleFollowUpNotification();
    if (urgencyLevel === "high") readGuidanceAloud();

    addIncident({
      createdAt: new Date().toISOString(),
      type,
      urgency: urgencyLevel,
      summary: userText.slice(0, 90),
      hasLocation: Boolean(userLocation),
      mediaCount: (mediaUpload.files || []).length,
      mediaTags: mediaInfo.tags,
      rating: selectedRating || null,
      riskLevel: risk.level,
      riskScore: risk.score
    });

    updateSafetyScore();
    renderPredictiveRiskZones();
    setStatus(fromFormSubmit ? "Report submitted and guidance ready. Contact emergency services first." : "Guidance ready. Follow steps and contact emergency services first.", "ok");
  } catch {
    const fallback = [...getUrgencyPrefix(urgencyLevel), ...(fallbackGuidance[type] || ["Call emergency services 112."])];
    const cached = loadLastGuidance();
    const offlineSteps = cached?.steps?.length ? cached.steps : fallback.slice(0, 8);
    assistantIntro.textContent = cached?.intro || "Hi! Stay calm. I will help you step by step.";
    renderGuidance(offlineSteps);
    followText.textContent = "Is the person safe now?";
    setStatus("Connection issue. Showing cached/fallback guidance.", "error");
  } finally {
    isSubmittingReport = false;
    if (fromFormSubmit) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Report";
    }
  }
}

guideBtn.addEventListener("click", () => {
  runGuidanceFlow();
});

reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  setStatus("Submitting emergency report...");
  runGuidanceFlow({ fromFormSubmit: true });
});

resolvedBtn.addEventListener("click", () => {
  followText.textContent = "Marked resolved. Keep emergency contacts saved and stay aware of surroundings.";
  addChat("bot", "Glad to hear the situation is stable. Stay safe.");
  setStatus("Case marked resolved.", "ok");
});

moreHelpBtn.addEventListener("click", () => {
  followText.textContent = "Keep line open with responders and share exact landmarks for faster support.";
  addChat("bot", "Please stay in a safe spot and keep communicating with responders.");
  setStatus("Additional help guidance provided.");
});

languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
urgency.addEventListener("change", updateUrgencyBadge);
[filterType, filterUrgency, sortBy].forEach((el) => el.addEventListener("change", renderReportList));
contactCategoryFilter.addEventListener("change", () => renderContacts(emergencyType.value, latestNearbyServices));
ttsBtn.addEventListener("click", () => readGuidanceAloud());
expandAllBtn.addEventListener("click", () => {
  guidanceList.querySelectorAll(".step-card").forEach((item) => {
    item.open = true;
  });
});
collapseAllBtn.addEventListener("click", () => {
  guidanceList.querySelectorAll(".step-card").forEach((item) => {
    item.open = false;
  });
});

contrastBtn.addEventListener("click", () => {
  document.body.classList.toggle("high-contrast");
  localStorage.setItem(CONFIG.CONTRAST_KEY, document.body.classList.contains("high-contrast") ? "on" : "off");
});

ratingButtons.addEventListener("keydown", (event) => {
  if (event.key === "Enter") event.target.click();
});

window.addEventListener("offline", () => {
  const cached = loadLastGuidance();
  if (cached?.steps?.length) {
    assistantIntro.textContent = cached.intro || "Offline mode: showing last guidance.";
    renderGuidance(cached.steps);
    setStatus("Offline mode active. Showing previously cached guidance.", "error");
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === CONFIG.ALERTS_KEY) {
    crowdAlerts = loadAlerts();
    renderCrowdAlerts();
    updateSafetyScore();
    updatePatternInsights();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) guideBtn.click();
  if (event.altKey && event.key.toLowerCase() === "l") locBtn.click();
});

mapSearchBtn.addEventListener("click", searchMapLocation);
mapSearchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") searchMapLocation();
});

function initRealtimeChannel() {
  if ("BroadcastChannel" in window) {
    channel = new BroadcastChannel("emergency_crowd_alerts");
    channel.onmessage = (event) => {
      if (event.data?.kind === "crowd_alert") mergeAlert(event.data.payload, true);
    };
  }

  syncTimer = setInterval(() => {
    const latest = loadAlerts();
    if (latest.length !== crowdAlerts.length) {
      crowdAlerts = latest;
      renderCrowdAlerts();
      updateSafetyScore();
      updatePatternInsights();
    }
  }, 12000);
}

initMap();
if (location.protocol === "file:") {
  mapStatus.textContent = "Tip: run via localhost for best map/location support.";
}
applyLanguage("en");
wireQuickActions();
wireMediaUpload();
wireRatings();
updateUrgencyBadge();
if (localStorage.getItem(CONFIG.CONTRAST_KEY) === "on") document.body.classList.add("high-contrast");
if (!navigator.onLine) {
  const cached = loadLastGuidance();
  if (cached?.steps?.length) {
    assistantIntro.textContent = cached.intro || "Offline mode: using cached guidance.";
    renderGuidance(cached.steps);
  }
}
initRealtimeChannel();
renderReportList();
renderCrowdAlerts();
updatePatternInsights();
updateSafetyScore();
renderFavoriteContacts();
renderCallHistory();
awardPoints(0, "Session loaded");
