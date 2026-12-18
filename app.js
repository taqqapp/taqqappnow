const OWNER_WHATSAPP = "";
const VAPID_KEY = "BA6Th4a3f1-6MadQ_AmcpHNYctJ5cNlHjjC0G1J6peZ_osQUPHUfPeCvKzGu8NwzM3A0HEzMq6FEF-veGNb2kN8";

const SVG_PATHS = {
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  thumbsDown: '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  chevUp: '<path d="m18 15-6-6-6 6"/>',
  chevDown: '<path d="m6 9 6 6 6-6"/>',
  chevRight: '<path d="m9 18 6-6-6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  externalLink: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
  gamepad: '<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>'
};
const ico = (n, c = "") => `<svg class="ico ${c}" viewBox="0 0 24 24">${SVG_PATHS[n] || ""}</svg>`;

const firebaseConfig = {
  apiKey: "AIzaSyDrezRxbIoZdprFkBW7LNKCWPTVziKvVec",
  authDomain: "taqq-fdb58.firebaseapp.com",
  projectId: "taqq-fdb58",
  storageBucket: "taqq-fdb58.firebasestorage.app",
  messagingSenderId: "1004739300999",
  appId: "1:1004739300999:web:b671a47937c6b79c1df222"
};

let db = null, auth = null, messaging = null;
try {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();
  db.settings({ experimentalAutoDetectLongPolling: true });
} catch (e) { console.error(e); }
try { if (firebase.messaging && firebase.messaging.isSupported()) messaging = firebase.messaging(); } catch (e) {}

const loadStore = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const saveStore = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
function forceRefresh() { toast("Atualizando Taqq..."); setTimeout(() => window.location.replace(location.origin + location.pathname + "?v=" + Date.now()), 250); }

const ONB_STEPS = [
  { icon: "flag", title: "Bem-vindo ao Taqq", body: "Aqui <strong>qualidade vale mais que quantidade</strong>. Você tem <strong>1 Taqq por dia</strong> (até 280 caracteres). Se não gostar, basta excluir e lançar outra tacada hoje." },
  { icon: "trophy", title: "Taqq, Traqq e Top 10", body: "Curta posts com <strong>Taqq</strong> (bandeira) ou retire pontos com <strong>Traqq</strong> (polegar). Quem entra no <strong>Top 10</strong> ganha <strong>2 Taqqs por dia</strong>, <strong>1 link clicável</strong> e <strong>+1 Impulsionador Diamante</strong>." },
  { icon: "users", title: "Grupos com Taqqs Ilimitados", body: "Na aba <strong>Grupos</strong> você conversa em tela cheia com amigos em grupos <strong>privados ou públicos</strong>. Os Taqqs dos grupos são ilimitados e não entram no Top 10 público." },
  { icon: "gamepad", title: "Jogos e Impulsionadores", body: "Desafie outra pessoa na <strong>Sala 4 Dígitos</strong> (Jogo da Velha ou Memória) para ganhar impulsionadores <strong>Bronze, Prata ou Ouro</strong> e subir no Feed." }
];
let onbIdx = 0;

function maybeShowOnboarding() {
  if (!user || !user.uid) return;
  if (user.seenOnboarding || loadStore("taqq_onb_done_" + user.uid, false)) return;
  onbIdx = 0; renderOnboardingStep(); openModal("modalOnboarding");
}
function renderOnboardingStep() {
  const s = ONB_STEPS[onbIdx];
  document.getElementById("onbIcon").innerHTML = ico(s.icon);
  document.getElementById("onbTitle").textContent = s.title;
  document.getElementById("onbBody").innerHTML = s.body;
  document.getElementById("onbDots").innerHTML = ONB_STEPS.map((_, i) => `<span class="onb-dot ${i === onbIdx ? "active" : ""}"></span>`).join("");
  document.getElementById("onbPrevBtn").style.visibility = onbIdx === 0 ? "hidden" : "visible";
  document.getElementById("onbNextBtn").textContent = onbIdx === ONB_STEPS.length - 1 ? "Começar!" : "Próximo";
}
function stepOnboarding(d) { const n = onbIdx + d; if (n < 0) return; if (n >= ONB_STEPS.length) return finishOnboarding(); onbIdx = n; renderOnboardingStep(); }
function finishOnboarding() { if (user && user.uid) { user.seenOnboarding = true; saveStore("taqq_onb_done_" + user.uid, true); saveUser(); } closeModal("modalOnboarding"); }

let userActionTarget = "", viewingProfileHandle = "", currentScreen = "feed", user = null, authMode = "login", pendingLegacyMigration = null;
let notifEnabled = loadStore("taqq_notif_v1", true), profileDrawerMinimized = loadStore("taqq_prof_min_v1", true);
let groupLastRead = loadStore("taqq_grp_read_v1", {}), shownNotifKeys = new Set(loadStore("taqq_shown_notifs_v1", []));
let allUsers = [], userAvatars = {}, publicGroups = [], posts = [], topTab = "users", searchTab = "groups";
let initialFeedLoaded = false, initialGroupsLoaded = false, groupLastTs = {}, pendingNotifGroupId = null, notifTimer = null, audioCtx = null;
let myGroups = [], myInvites = [], feedUnsub = null, usersUnsub = null, pubGrpUnsub = null, grpUnsub = null, invUnsub = null;
let activeGroupId = null, activeGroupMsgUnsub = null, inviteTargetHandle = "", reportTargetPost = null;

const isMutedByMe = h => !!(user && h && (user.muted || []).includes(h));
const isBlockedByMe = h => !!(user && h && (user.blocked || []).includes(h));
const hasBlockedMe = h => { if (!user || !h) return false; const o = allUsers.find(u => u.handle === h); return !!(o && (o.blocked || []).includes(user.handle)); };
const isMutuallyBlocked = h => isBlockedByMe(h) || hasBlockedMe(h);

function openUserActionModal(h) { if (!user) return document.getElementById("modalLogin").classList.add("open"); if (!h || h === user.handle) return; userActionTarget = h; document.getElementById("uaTargetHandle").textContent = h; openModal("modalUserAction"); }
function confirmMuteUser() { if (!user || !userActionTarget) return; user.muted = [...new Set([...(user.muted || []), userActionTarget])]; saveUser(); closeModal("modalUserAction"); if (viewingProfileHandle === userActionTarget) renderUserProfileView(); render(); toast(`Taqqs de ${userActionTarget} ocultados.`); }
function confirmBlockUser() { if (!user || !userActionTarget) return; user.blocked = [...new Set([...(user.blocked || []), userActionTarget])]; user.following = (user.following || []).filter(h => h !== userActionTarget); user.muted = (user.muted || []).filter(h => h !== userActionTarget); saveUser(); closeModal("modalUserAction"); if (viewingProfileHandle === userActionTarget) closeUserProfile(); render(); toast(`${userActionTarget} bloqueado.`); }
function unmuteUser(h) { if (!user) return; user.muted = (user.muted || []).filter(x => x !== h); saveUser(); renderPrivacyModal(); render(); toast(`${h} desocultado.`); }
function unblockUser(h) { if (!user) return; user.blocked = (user.blocked || []).filter(x => x !== h); saveUser(); renderPrivacyModal(); render(); toast(`${h} desbloqueado.`); }
function openPrivacyModal() { if (!user) return; renderPrivacyModal(); openModal("modalPrivacy"); }
function renderPrivacyModal() {
  const m = user.muted || [], b = user.blocked || [];
  document.getElementById("privacyMutedList").innerHTML = m.length ? m.map(h => `<div class="grp-item"><div class="author"><div class="avatar">${getAvatar(h)}</div><strong style="color:var(--text);">${h}</strong></div><button class="btn-mini following" onclick="unmuteUser('${h}')">Desocultar</button></div>`).join("") : `<small style="color:var(--muted);">Nenhum perfil ocultado.</small>`;
  document.getElementById("privacyBlockedList").innerHTML = b.length ? b.map(h => `<div class="grp-item"><div class="author"><div class="avatar">${getAvatar(h)}</div><strong style="color:var(--text);">${h}</strong></div><button class="btn-mini" style="border-color:var(--border-gold);color:var(--gold2);" onclick="unblockUser('${h}')">Desbloquear</button></div>`).join("") : `<small style="color:var(--muted);">Nenhum perfil bloqueado.</small>`;
}

function openUserProfile(h) { if (!h) return; if (user && h === user.handle) return go("profile"); if (isMutuallyBlocked(h)) return toast("Perfil indisponível."); viewingProfileHandle = h; renderUserProfileView(); openModal("modalUserProfile"); }
function renderUserProfileView() {
  if (!viewingProfileHandle) return; const h = viewingProfileHandle; if (isMutuallyBlocked(h)) return closeUserProfile();
  const t = allUsers.find(u => u.handle === h);
  const flwC = t && Array.isArray(t.following) ? t.following.length : 0;
  const flwrC = allUsers.filter(u => (u.following || []).includes(h)).length;
  const isF = user && (user.following || []).includes(h), isM = isMutedByMe(h);
  document.getElementById("upTopHandle").textContent = h; document.getElementById("upHandle").textContent = h;
  document.getElementById("upAvatar").innerHTML = getAvatar(h); document.getElementById("upFollowingCount").textContent = flwC; document.getElementById("upFollowersCount").textContent = flwrC;
  document.getElementById("upActions").innerHTML = user ? `<button class="btn-mini ${isF ? "following" : ""}" onclick="toggleFollow('${h}');renderUserProfileView();">${isF ? ico("check") + "<span>Seguindo</span>" : "+ Seguir"}</button><button class="btn-mini" onclick="openInviteModal('${h}')">${ico("users")}<span>Grupo</span></button>${isM ? `<button class="btn-mini" onclick="unmuteUser('${h}');renderUserProfileView();">Desocultar</button>` : `<button class="btn-mini" onclick="openUserActionModal('${h}')">${ico("eyeOff")}<span>Ocultar/Bloquear</span></button>`}` : "";
  const up = posts.filter(p => p.author === h), orig = up.filter(p => !p.repost);
  const feat = orig.length ? [...orig].sort((a, b) => ((b.likes || 0) - (a.likes || 0)) || ((b.ts || 0) - (a.ts || 0)))[0] : (up[0] || null);
  document.getElementById("upFeaturedBox").innerHTML = feat ? cardHTML(feat, undefined, true) : "";
  const oth = feat ? up.filter(p => p.id !== feat.id) : up;
  document.getElementById("upPostsList").innerHTML = up.length ? (oth.length ? oth.map(p => cardHTML(p)).join("") : "") : `<p style="text-align:center;font-size:.84rem;color:var(--muted);padding:20px;">Nenhum Taqq publicado.</p>`;
}
function closeUserProfile(fp = false) { viewingProfileHandle = ""; closeModal("modalUserProfile", fp); }

const canWinGameBooster = () => !!(user && (Date.now() - (user.lastBoosterTs || 0)) >= 86400000);
function grantGameBooster(tier, extra = 0) {
  if (!user) return false; if (!user.boosters) user.boosters = { bronze: 0, prata: 0, ouro: 0, diamante: 0 };
  if (extra > 0) user.taqqs = (user.taqqs || 0) + extra;
  if (!canWinGameBooster()) { saveUser(); render(); const hrs = Math.max(1, Math.ceil((86400000 - (Date.now() - (user.lastBoosterTs || 0))) / 3600000)); toast(`Vitória! Limite 1 impulsionador/24h já usado (~${hrs}h).`); return false; }
  user.boosters[tier] = (user.boosters[tier] || 0) + 1; user.lastBoosterTs = Date.now(); saveUser(); render();
  toast(`Vitória! +1 Impulsionador ${tier.toUpperCase()}${extra ? ` e +${extra} Taqqs` : ""}!`); return true;
}

function validateExternalUrl(raw) { const v = String(raw || "").trim(); if (!v) return ""; if (v.length > 300) return null; try { const u = new URL(v); return (u.protocol === "https:" || u.protocol === "http:") ? u.href : null; } catch (e) { return null; } }
function getLinkButtonHTML(raw) {
  const s = validateExternalUrl(raw); if (!s) return "";
  let lbl = "Abrir link", ic = "externalLink";
  try { const h = new URL(s).hostname.replace(/^www\./, "").toLowerCase(); if (h === "youtube.com" || h === "m.youtube.com" || h === "youtu.be") { lbl = "Assistir no YouTube"; ic = "play"; } else lbl = h; } catch (e) {}
  return `<a class="post-link-btn" href="${s.replace(/"/g, "&quot;")}" target="_blank" rel="noopener noreferrer nofollow">${ico(ic)}<span>${lbl.replace(/</g, "&lt;")}</span></a>`;
}
const isUserInTop10 = () => !!(user && initialFeedLoaded && posts.filter(p => !p.ad && !p.repost && !isMutuallyBlocked(p.author)).sort((a, b) => (b.likes || 0) - (a.likes || 0)).slice(0, 10).some(p => p.author === user.handle && (p.likes || 0) > 0));

let pendingOpenGroupId = new URLSearchParams(location.search).get("openGroup") || null;
function openGroupDirectly(id) { if (!id) return; pendingOpenGroupId = id; if (!user) return; go("groups"); if (myGroups.find(g => g.id === id)) { pendingOpenGroupId = null; openGroupChat(id); } }
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.type === "OPEN_GROUP" && e.data.groupId) openGroupDirectly(e.data.groupId); });

function openModal(id) { document.getElementById(id).classList.add("open"); if (id !== "modalLogin") try { history.pushState({ screen: currentScreen, modal: id }, "", "#" + currentScreen); } catch (e) {} }
function closeModal(id, fp = false) { const el = document.getElementById(id); if (!el || !el.classList.contains("open")) return; el.classList.remove("open"); if (!fp && history.state && history.state.modal === id) try { history.back(); } catch (e) {} }
function openRules() { openModal("modalRules"); }
function go(n, fp = false) { document.querySelectorAll(".screen").forEach(s => s.classList.remove("active")); const t = document.getElementById("scr-" + n); if (t) t.classList.add("active"); document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active")); const nb = document.getElementById("n-" + n); if (nb) nb.classList.add("active"); if (!fp && n !== currentScreen) try { history.pushState({ screen: n }, "", "#" + n); } catch (e) {} currentScreen = n; window.scrollTo({ top: 0, behavior: "instant" }); }
window.addEventListener("popstate", e => {
  for (const id of ["modalOnboarding", "modalUserAction", "modalPrivacy", "modalUserProfile", "modalMigrate", "modalReport", "modalTips", "modalSearch", "modalAvatar", "modalGroupChat", "modalInvite", "modalCreateGroup", "modalPost", "modalSurvey", "modalRules"]) {
    if (document.getElementById(id).classList.contains("open")) { if (id === "modalGroupChat") closeGroupChat(true); else if (id === "modalUserProfile") closeUserProfile(true); else if (id === "modalOnboarding") finishOnboarding(); else closeModal(id, true); return; }
  }
  go((e.state && e.state.screen) ? e.state.screen : "feed", true);
});

function syncProfileDrawerUI() { const b = document.getElementById("profileDrawerBody"), btn = document.getElementById("btnProfileDrawer"); if (!b || !btn) return; b.classList.toggle("collapsed", profileDrawerMinimized); btn.innerHTML = profileDrawerMinimized ? `${ico("chevDown")}<span>Detalhes</span>` : `${ico("chevUp")}<span>Minimizar</span>`; }
function toggleProfileDrawer() { profileDrawerMinimized = !profileDrawerMinimized; saveStore("taqq_prof_min_v1", profileDrawerMinimized); syncProfileDrawerUI(); }
function unlockAudio() { try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; if (!audioCtx) audioCtx = new C(); if (audioCtx.state === "suspended") audioCtx.resume(); } catch (e) {} }
["pointerdown", "keydown"].forEach(ev => document.addEventListener(ev, unlockAudio, { once: true, passive: true }));
function playSoftChime() { if (!notifEnabled) return; try { unlockAudio(); if (!audioCtx) return; const now = audioCtx.currentTime; [659.25, 880].forEach((f, i) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(f, now + i * .11); g.gain.setValueAtTime(.0001, now + i * .11); g.gain.exponentialRampToValueAtTime(.06, now + i * .11 + .02); g.gain.exponentialRampToValueAtTime(.0001, now + i * .11 + .28); o.connect(g); g.connect(audioCtx.destination); o.start(now + i * .11); o.stop(now + i * .11 + .3); }); } catch (e) {} }
function toast(m) { const el = document.getElementById("toast"); el.textContent = m; el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 3200); }
function syncThemeIcon(t) { const b = document.getElementById("btnTheme"); if (b) b.innerHTML = t === "dark" ? ico("sun") : ico("moon"); const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#080B12" : "#F3EFE6"); }
function toggleTheme() { const n = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); syncThemeIcon(n); saveStore("taqq_theme", n); }

function setAuthTab(m) { authMode = m; document.getElementById("tabAuthLogin").classList.toggle("active", m === "login"); document.getElementById("tabAuthSignup").classList.toggle("active", m === "signup"); document.getElementById("signupHandleBox").style.display = m === "signup" ? "block" : "none"; document.getElementById("btnAuth").textContent = m === "signup" ? "Criar Conta Protegida" : "Entrar"; }
function openMigrateModal() { document.getElementById("migHandle").value = ""; document.getElementById("migPass").value = ""; openModal("modalMigrate"); }
async function findLegacyUserDoc(raw) { const c = raw.trim().replace(/^@+/, ""); if (!c) return null; const byId = await db.collection("users").doc(c.toLowerCase()).get(); if (byId.exists && !byId.data().uid) return { id: byId.id, data: byId.data() }; const snap = await db.collection("users").get(); for (const d of snap.docs) { const dt = d.data(); if (!dt.uid && dt.handle && dt.handle.toLowerCase() === ("@" + c).toLowerCase()) return { id: d.id, data: dt }; } return null; }
async function applyLegacyMerge(id, ld) {
  if (!user || !db || !user.uid) return;
  const ob = ld.boosters || {}, nb = user.boosters || {};
  user.handle = ld.handle; user.avatar = ld.avatar || user.avatar || ""; user.taqqs = (ld.taqqs || 5) + Math.max(0, (user.taqqs || 5) - 5);
  user.lastPost = Math.max(user.lastPost || 0, ld.lastPost || 0); user.extra = Math.max(user.extra || 0, ld.extra || 0); user.top10Day = ld.top10Day || user.top10Day || "";
  user.following = [...new Set([...(ld.following || []), ...(user.following || [])])];
  user.boosters = { bronze: (ob.bronze || 0) + Math.max(0, (nb.bronze || 1) - 1), prata: (ob.prata || 0) + (nb.prata || 0), ouro: (ob.ouro || 0) + (nb.ouro || 0), diamante: (ob.diamante || 0) + (nb.diamante || 0) };
  userAvatars[String(user.handle).trim().toLowerCase()] = user.avatar;
  await db.collection("users").doc(user.uid).set(user, { merge: true });
  try { const ps = await db.collection("taqqs").where("author", "==", ld.handle).get(); for (const p of ps.docs) if (!p.data().uid) await p.ref.update({ uid: user.uid }); } catch (e) {}
  try { await db.collection("users").doc(id).delete(); } catch (e) {}
  connectUserGroups(); render();
}
async function verifyAndMigrateOldAccount() {
  if (!db) return; const r = document.getElementById("migHandle").value.trim(), p = document.getElementById("migPass").value;
  if (!r) return toast("Digite o @apelido antigo.");
  const f = await findLegacyUserDoc(r); if (!f) return toast("Conta antiga não encontrada.");
  const sp = f.data.pass || f.data.password || f.data.pin || ""; if (sp && String(sp) !== String(p)) return toast("Senha antiga incorreta.");
  closeModal("modalMigrate");
  if (user && user.uid) { await applyLegacyMerge(f.id, f.data); toast(`Conta ${f.data.handle} vinculada!`); }
  else { pendingLegacyMigration = f; document.getElementById("pendingMigHandle").textContent = f.data.handle; document.getElementById("pendingMigrationBanner").style.display = "block"; toast(`${f.data.handle} localizado! Faça login abaixo.`); }
}
async function doGoogleAuth() { if (!auth) return; try { await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); } catch (e) { toast("Erro ao entrar com Google."); } }
async function doEmailAuth() {
  if (!auth || !db) return; const em = document.getElementById("loginEmail").value.trim(), ps = document.getElementById("loginPass").value;
  if (!em.includes("@") || ps.length < 6) return toast("Verifique e-mail e senha (mín. 6).");
  try {
    if (authMode === "signup") {
      const raw = document.getElementById("loginHandle").value.trim().replace(/[^a-zA-Z0-9_]/g, "");
      if (raw.length < 2 && !pendingLegacyMigration) return toast("Escolha um @apelido válido.");
      const h = pendingLegacyMigration ? pendingLegacyMigration.data.handle : ("@" + raw);
      const cred = await auth.createUserWithEmailAndPassword(em, ps);
      await db.collection("users").doc(cred.user.uid).set({ uid: cred.user.uid, id: cred.user.uid, handle: h, email: em, avatar: "", taqqs: 5, lastPost: 0, lastBoosterTs: 0, extra: 0, top10Day: "", seenOnboarding: false, following: [], muted: [], blocked: [], boosters: { bronze: 1, prata: 0, ouro: 0, diamante: 0 }, createdAt: Date.now() });
    } else await auth.signInWithEmailAndPassword(em, ps);
  } catch (e) { toast("Erro ao autenticar."); }
}
function logout() { if (auth) auth.signOut(); toast("Você saiu da conta."); }
function saveUser() { if (!user || !db || !user.uid) return; user.following = user.following || []; user.muted = user.muted || []; user.blocked = user.blocked || []; user.boosters = user.boosters || { bronze: 0, prata: 0, ouro: 0, diamante: 0 }; db.collection("users").doc(user.uid).set(user, { merge: true }).catch(() => {}); }

async function registerPushToken() { if (!messaging || !user || !db || !("serviceWorker" in navigator)) return; try { const reg = await navigator.serviceWorker.register("./firebase-messaging-sw.js"); await navigator.serviceWorker.ready; const tk = await messaging.getToken({ vapidKey: VAPID_KEY, serviceWorkerRegistration: reg }); if (tk && user.fcmToken !== tk) { user.fcmToken = tk; saveUser(); } } catch (e) {} }
if (messaging) messaging.onMessage(p => { const d = p.data || {}; if (d.groupId && activeGroupId === d.groupId) return; notifyUpdate((p.notification && p.notification.title) || d.title || "Taqq", (p.notification && p.notification.body) || d.body || "", d.groupId || null, Number(d.ts || 0), d.groupId ? "chat" : "bell"); });
async function toggleNotifications(c) { notifEnabled = c; saveStore("taqq_notif_v1", c); if (c) { playSoftChime(); if ("Notification" in window) { try { if (await Notification.requestPermission() === "granted") await registerPushToken(); } catch (e) {} } toast("Notificações ativadas!"); } else toast("Notificações desativadas."); }

if (auth) auth.onAuthStateChanged(async au => {
  if (au) {
    try {
      const ref = db.collection("users").doc(au.uid), snap = await ref.get();
      if (snap.exists) {
        const r = snap.data() || {};
        user = { following: [], muted: [], blocked: [], avatar: "", taqqs: 5, lastPost: 0, lastBoosterTs: 0, extra: 0, top10Day: "", seenOnboarding: false, ...r, boosters: { bronze: 0, prata: 0, ouro: 0, diamante: 0, ...(r.boosters || {}) }, uid: au.uid, id: au.uid };
      } else {
        const b = (au.displayName || (au.email ? au.email.split("@")[0] : "jogador")).replace(/[^a-zA-Z0-9_]/g, "").slice(0, 15) || "usuario";
        let h = "@" + b; if (!(await db.collection("users").where("handle", "==", h).limit(1).get()).empty) h = "@" + b + Math.floor(10 + Math.random() * 89);
        user = { uid: au.uid, id: au.uid, handle: h, email: au.email || "", avatar: "", taqqs: 5, lastPost: 0, lastBoosterTs: 0, extra: 0, top10Day: "", seenOnboarding: false, following: [], muted: [], blocked: [], boosters: { bronze: 1, prata: 0, ouro: 0, diamante: 0 }, createdAt: Date.now() };
        await ref.set(user);
      }
      if (pendingLegacyMigration) { const m = pendingLegacyMigration; pendingLegacyMigration = null; document.getElementById("pendingMigrationBanner").style.display = "none"; await applyLegacyMerge(m.id, m.data); }
      document.getElementById("modalLogin").classList.remove("open");
      connectUserGroups(); connectUsersDirectory(); connectPublicGroups(); connectFeed(); render(); maybeShowOnboarding();
      if (notifEnabled && "Notification" in window && Notification.permission === "granted") registerPushToken();
    } catch (e) { console.error(e); document.getElementById("feedList").innerHTML = `<p style="text-align:center;color:var(--bad);padding:20px;">Erro ao carregar. Toque em ↻ no topo.</p>`; }
  } else {
    user = null; [feedUnsub, usersUnsub, pubGrpUnsub, grpUnsub, invUnsub].forEach(u => u && u());
    posts = []; myGroups = []; myInvites = []; allUsers = []; publicGroups = []; initialFeedLoaded = false; initialGroupsLoaded = false;
    updateUnreadBadges(); document.getElementById("modalLogin").classList.add("open");
  }
});

function openReportModal(id) { if (!user) return; const p = posts.find(x => x.id === id); if (!p) return; reportTargetPost = p; document.getElementById("repPostAuthor").textContent = p.author; document.getElementById("repReason").value = ""; openModal("modalReport"); }
async function submitReport() { if (!user || !db || !reportTargetPost) return; const r = document.getElementById("repReason").value.trim(); if (r.length < 3) return toast("Informe o motivo."); await db.collection("reports").add({ postId: reportTargetPost.id, postText: String(reportTargetPost.text || "").slice(0, 280), postLink: String(reportTargetPost.link || "").slice(0, 300), postAuthor: reportTargetPost.author || "", reportedBy: user.handle, reporterUid: user.uid, reason: r.slice(0, 250), ts: Date.now() }); reportTargetPost = null; closeModal("modalReport"); toast("Denúncia enviada!"); }

const TIPS = [
  { icon: "target", t: "Vá direto ao ponto", d: "Em 280 caracteres, clareza prende a atenção logo na primeira linha." },
  { icon: "chat", t: "Provoque conversa", d: "Perguntas diretas e opiniões sinceras geram mais Taqqs." },
  { icon: "sparkles", t: "Histórias reais", d: "Experiências próprias e humor leve engajam muito mais." },
  { icon: "clock", t: "Aproveite o timing", d: "Comentar assuntos quentes aumenta sua chance de entrar no Top 10." }
];
function openTipsModal() { document.getElementById("tipsModalList").innerHTML = TIPS.map(x => `<div class="rule-card"><strong>${ico(x.icon)}<span>${x.t}</span></strong>${x.d}</div>`).join(""); openModal("modalTips"); }
function clickTimerPill() { if (!user) return; if (canPost()) openCompose(); else toast(`Faltam ~${Math.max(1, Math.ceil((86400000 - (Date.now() - user.lastPost)) / 3600000))}h para sua próxima tacada.`); }
function openSearchModal(tab = "groups") { searchTab = tab; document.getElementById("searchInput").value = ""; setSearchTab(tab); openModal("modalSearch"); }
function setSearchTab(t) { searchTab = t; document.getElementById("sTabGroups").classList.toggle("active", t === "groups"); document.getElementById("sTabUsers").classList.toggle("active", t === "users"); renderSearch(); }
function renderSearch() {
  const q = (document.getElementById("searchInput").value || "").trim().toLowerCase(), box = document.getElementById("searchResults");
  if (searchTab === "groups") {
    const l = publicGroups.filter(g => !q || String(g.name || "").toLowerCase().includes(q));
    box.innerHTML = l.length ? l.map(g => { const im = user && (g.members || []).includes(user.handle); return `<div class="grp-item ${im ? "clickable" : ""}" ${im ? `onclick="closeModal('modalSearch');openGroupChat('${g.id}')"` : ""}><div><strong>${String(g.name || "").replace(/</g, "&lt;")} <span class="pub-pill">Público</span></strong><small>${g.owner} · ${(g.members || []).length} membro(s)</small></div>${im ? `<span class="grp-arrow">${ico("chevRight")}</span>` : `<button class="btn-mini following" onclick="joinPublicGroup('${g.id}')">+ Entrar</button>`}</div>`; }).join("") : `<p style="text-align:center;color:var(--muted);padding:16px;">Nenhum grupo público.</p>`;
  } else {
    const l = allUsers.filter(u => u && u.handle && (!user || u.handle !== user.handle) && !isMutuallyBlocked(u.handle) && (!q || u.handle.toLowerCase().includes(q)));
    box.innerHTML = l.length ? l.map(u => { const f = user && (user.following || []).includes(u.handle); return `<div class="grp-item"><div class="author clickable-author" onclick="closeModal('modalSearch');openUserProfile('${u.handle}')"><div class="avatar">${getAvatar(u.handle)}</div><strong style="color:var(--text);">${u.handle}</strong></div><div style="display:flex;gap:5px;"><button class="btn-mini ${f ? "following" : ""}" onclick="toggleFollow('${u.handle}');renderSearch();">${f ? ico("check") + "<span>Seguindo</span>" : "+ Seguir"}</button><button class="btn-mini" onclick="closeModal('modalSearch');openInviteModal('${u.handle}')">${ico("users")}</button></div></div>`; }).join("") : `<p style="text-align:center;color:var(--muted);padding:16px;">Nenhum usuário.</p>`;
  }
}
async function joinPublicGroup(id) { if (!user || !db) return; const g = publicGroups.find(x => x.id === id); if (!g) return; await db.collection("groups").doc(id).update({ members: [...new Set([...(g.members || []), user.handle])] }); closeModal("modalSearch"); setTimeout(() => openGroupChat(id), 200); }
function connectPublicGroups() { if (!db) return; if (pubGrpUnsub) pubGrpUnsub(); pubGrpUnsub = db.collection("groups").where("isPublic", "==", true).onSnapshot(s => { publicGroups = s.docs.map(d => ({ id: d.id, ...d.data() })); if (document.getElementById("modalSearch").classList.contains("open")) renderSearch(); }, () => {}); }

const AVATAR_OPTIONS = [{ icon: "🐆", name: "Onça" }, { icon: "🦜", name: "Arara" }, { icon: "🦥", name: "Preguiça" }, { icon: "🐬", name: "Boto" }, { icon: "🐊", name: "Jacaré" }, { icon: "🐢", name: "Tartaruga" }, { icon: "🐒", name: "Mico" }, { icon: "🔥", name: "Boitatá" }, { icon: "🌪️", name: "Saci" }, { icon: "🌿", name: "Curupira" }, { icon: "", name: "Inicial" }];
function getAvatar(h) { if (!h) return "@"; const s = String(h).trim(), k = s.toLowerCase(); let v = (user && user.handle && user.handle.toLowerCase() === k && user.avatar) ? user.avatar : (userAvatars[k] || ""); return (v && v.startsWith("data:image/")) ? `<img src="${v}" alt="" />` : (v || s.slice(1, 2).toUpperCase() || "@"); }
function compressProfilePhoto(file) { return new Promise((res, rej) => { const rd = new FileReader(); rd.onerror = rej; rd.onload = ev => { const img = new Image(); img.onerror = rej; img.onload = () => { const c = document.createElement("canvas"); c.width = 144; c.height = 144; const ctx = c.getContext("2d"), m = Math.min(img.width, img.height); ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 144, 144); res(c.toDataURL("image/jpeg", 0.78)); }; img.src = ev.target.result; }; rd.readAsDataURL(file); }); }
async function handleProfilePhotoUpload(ev) { const f = ev.target.files && ev.target.files[0]; ev.target.value = ""; if (!f || !user) return; toast("Comprimindo foto..."); try { const c = await compressProfilePhoto(f); user.avatar = c; userAvatars[String(user.handle).trim().toLowerCase()] = c; saveUser(); closeModal("modalAvatar"); render(); toast("Foto salva!"); } catch (e) { toast("Erro na imagem."); } }
function openAvatarModal() { if (!user) return; const cur = user.avatar || "", ini = user.handle.slice(1, 2).toUpperCase(); document.getElementById("avatarOptionsGrid").innerHTML = AVATAR_OPTIONS.map(o => `<button class="avatar-opt ${!cur.startsWith("data:image/") && cur === o.icon ? "sel" : ""}" onclick="selectAvatar('${o.icon}')"><span>${o.icon || ini}</span><small>${o.name}</small></button>`).join(""); openModal("modalAvatar"); }
function selectAvatar(i) { if (!user) return; user.avatar = i; userAvatars[String(user.handle).trim().toLowerCase()] = i; saveUser(); closeModal("modalAvatar"); render(); }

function connectUsersDirectory() {
  if (!db) return; if (usersUnsub) usersUnsub();
  usersUnsub = db.collection("users").onSnapshot(snap => {
    allUsers = snap.docs.map(d => ({ id: d.id, ...d.data() })); userAvatars = {};
    [...allUsers].sort((a, b) => (a.uid ? 1 : 0) - (b.uid ? 1 : 0)).forEach(d => { if (!d || !d.handle) return; const k = String(d.handle).trim().toLowerCase(); if (d.avatar || !userAvatars[k]) userAvatars[k] = d.avatar || ""; });
    render(); if (viewingProfileHandle) renderUserProfileView(); if (document.getElementById("modalSearch").classList.contains("open")) renderSearch();
  }, () => {});
}

const isGroupUnread = g => !!(user && g && g.lastMsgTs && activeGroupId !== g.id && g.lastMsgAuthor !== user.handle && g.lastMsgTs > (groupLastRead[g.id] || 0));
function markGroupRead(id, ts = 0) { if (!id) return; groupLastRead[id] = Math.max(Date.now(), ts || 0); saveStore("taqq_grp_read_v1", groupLastRead); updateUnreadBadges(); }
function updateUnreadBadges() { const n = myGroups.filter(isGroupUnread).length + myInvites.length; const g = document.getElementById("groupsUnreadBadge"), b = document.getElementById("ballUnreadBadge"); if (g) { g.textContent = n > 9 ? "9+" : n; g.classList.toggle("show", n > 0); } if (b) { b.textContent = n > 9 ? "9+" : n; b.classList.toggle("show", n > 0 && user && !canPost()); } }
function markNotifSeen(k) { if (!k) return false; if (shownNotifKeys.has(k)) return true; shownNotifKeys.add(k); const a = [...shownNotifKeys].slice(-80); shownNotifKeys = new Set(a); saveStore("taqq_shown_notifs_v1", a); return false; }
function notifyUpdate(t, b, gid = null, ts = 0, ic = "bell") { if (!notifEnabled || markNotifSeen(gid && ts ? `${gid}_${ts}` : `${t}_${b.slice(0, 30)}`)) return; pendingNotifGroupId = gid; const bn = document.getElementById("notifBanner"); document.getElementById("notifTitle").innerHTML = `${ico(ic)}<span>${t}</span>`; document.getElementById("notifBody").textContent = b.length > 75 ? b.slice(0, 75) + "..." : b; bn.classList.add("show"); clearTimeout(notifTimer); notifTimer = setTimeout(() => bn.classList.remove("show"), 5500); playSoftChime(); }
function closeNotifBanner() { document.getElementById("notifBanner").classList.remove("show"); if (pendingNotifGroupId) { const g = pendingNotifGroupId; pendingNotifGroupId = null; openGroupDirectly(g); } else go("feed"); }
function toggleFollow(h) { if (!user) return; user.following = user.following || []; const i = user.following.indexOf(h); if (i >= 0) { user.following.splice(i, 1); toast(`Deixou de seguir ${h}`); } else { user.following.push(h); toast(`Seguindo ${h}!`); } saveUser(); render(); }

function connectUserGroups() {
  if (!db || !user) return; if (grpUnsub) grpUnsub(); if (invUnsub) invUnsub(); initialGroupsLoaded = false; groupLastTs = {};
  grpUnsub = db.collection("groups").where("members", "array-contains", user.handle).onSnapshot(s => {
    const l = s.docs.map(d => ({ id: d.id, ...d.data() }));
    if (initialGroupsLoaded && notifEnabled) l.forEach(g => { if ((g.lastMsgTs || 0) > (groupLastTs[g.id] || 0) && g.lastMsgAuthor && g.lastMsgAuthor !== user.handle && activeGroupId !== g.id) notifyUpdate(g.name, `${g.lastMsgAuthor}: ${g.lastMsgText || ""}`, g.id, g.lastMsgTs, "chat"); });
    l.forEach(g => { groupLastTs[g.id] = g.lastMsgTs || 0; if (activeGroupId === g.id && g.lastMsgTs) markGroupRead(g.id, g.lastMsgTs); });
    myGroups = l; initialGroupsLoaded = true; renderGroups(); updateUnreadBadges();
    if (pendingOpenGroupId && myGroups.find(g => g.id === pendingOpenGroupId)) { const id = pendingOpenGroupId; pendingOpenGroupId = null; go("groups"); openGroupChat(id); }
    if (activeGroupId) { const c = myGroups.find(g => g.id === activeGroupId); if (c) { document.getElementById("chatGrpTheme").textContent = c.theme || ""; document.getElementById("chatGrpMembers").textContent = `${(c.members || []).length} membro(s): ${(c.members || []).join(", ")}`; syncGroupPublicUI(c); } }
  }, () => {});
  invUnsub = db.collection("groups").where("invites", "array-contains", user.handle).onSnapshot(s => { myInvites = s.docs.map(d => ({ id: d.id, ...d.data() })); renderGroups(); updateUnreadBadges(); }, () => {});
}
function syncGroupPublicUI(g) { const p = !!g.isPublic; document.getElementById("toggleGrpPublic").checked = p; document.getElementById("grpPublicTitle").innerHTML = p ? `${ico("globe")}<span>Grupo Público</span>` : `${ico("lock")}<span>Grupo Privado</span>`; document.getElementById("grpPublicDesc").textContent = p ? "Aparece na busca" : "Apenas convidados"; }
async function toggleGroupPublic(c) { if (!activeGroupId || !db) return; await db.collection("groups").doc(activeGroupId).update({ isPublic: c }); toast(c ? "Grupo PÚBLICO!" : "Grupo PRIVADO!"); }
function renderGroups() {
  if (!user) return;
  document.getElementById("groupInvitesBox").innerHTML = myInvites.length ? myInvites.map(g => `<div class="grp-item" style="border-color:var(--border-gold);"><div><strong>${String(g.name || "").replace(/</g, "&lt;")}</strong><small>Convite de ${g.owner}</small></div><div style="display:flex;gap:5px;"><button class="btn-mini following" onclick="respondInvite('${g.id}',true)">Aceitar</button><button class="btn-del" onclick="respondInvite('${g.id}',false)">Recusar</button></div></div>`).join("") : "";
  const card = (g, j) => { const u = isGroupUnread(g); return `<div class="grp-item clickable ${u ? "has-unread" : ""}" onclick="openGroupChat('${g.id}')"><div style="min-width:0;flex:1;"><strong>${String(g.name || "").replace(/</g, "&lt;")}${g.isPublic ? `<span class="pub-pill">Público</span>` : ""}${u ? `<span class="unread-pill">Nova</span>` : ""}</strong><small>${j ? g.owner + " · " : ""}${(g.members || []).length} membro(s)</small></div><span class="grp-arrow">${ico("chevRight")}</span></div>`; };
  const ow = myGroups.filter(g => g.owner === user.handle), jo = myGroups.filter(g => g.owner !== user.handle);
  document.getElementById("myOwnedGroups").innerHTML = ow.length ? ow.map(g => card(g, false)).join("") : `<small style="color:var(--muted);">Nenhum grupo criado.</small>`;
  document.getElementById("myJoinedGroups").innerHTML = jo.length ? jo.map(g => card(g, true)).join("") : `<small style="color:var(--muted);">Nenhum grupo de amigos.</small>`;
}
function openCreateGroup() { if (!user) return; document.getElementById("inGrpName").value = ""; document.getElementById("inGrpTheme").value = ""; openModal("modalCreateGroup"); }
async function createGroup() { if (!user || !db) return; const n = document.getElementById("inGrpName").value.trim(), t = document.getElementById("inGrpTheme").value.trim(); if (n.length < 2) return toast("Digite um nome."); await db.collection("groups").add({ name: n.slice(0, 35), theme: (t || "Bem-vindos!").slice(0, 280), owner: user.handle, ownerUid: user.uid, isPublic: false, members: [user.handle], invites: [], lastMsgTs: 0, lastMsgAuthor: "", lastMsgText: "", ts: Date.now() }); closeModal("modalCreateGroup"); toast("Grupo criado!"); }
function openInviteModal(h) { if (!user) return; inviteTargetHandle = h; document.getElementById("invTargetHandle").textContent = h; const ow = myGroups.filter(g => g.owner === user.handle); document.getElementById("selInviteGroup").innerHTML = ow.length ? ow.map(g => `<option value="${g.id}">${String(g.name || "").replace(/</g, "&lt;")}</option>`).join("") : `<option value="">Crie um grupo primeiro</option>`; openModal("modalInvite"); }
async function sendGroupInvite() { const id = document.getElementById("selInviteGroup").value; if (!id || !inviteTargetHandle || !db) return; const g = myGroups.find(x => x.id === id); if (!g) return; await db.collection("groups").doc(id).update({ invites: [...new Set([...(g.invites || []), inviteTargetHandle])] }); closeModal("modalInvite"); toast("Convite enviado!"); }
async function respondInvite(id, acc) { if (!user || !db) return; const g = myInvites.find(x => x.id === id); if (!g) return; await db.collection("groups").doc(id).update({ invites: (g.invites || []).filter(h => h !== user.handle), members: acc ? [...new Set([...(g.members || []), user.handle])] : (g.members || []) }); toast(acc ? "Entrou no grupo!" : "Recusado."); }

const SENDER_COLORS = ["#38BDF8", "#34D399", "#F472B6", "#A78BFA", "#FB923C", "#2DD4BF", "#F87171"];
const getSenderColor = h => { let x = 0; for (let i = 0; i < (h || "").length; i++) x = h.charCodeAt(i) + ((x << 5) - x); return SENDER_COLORS[Math.abs(x) % SENDER_COLORS.length]; };
function openGroupChat(id) {
  const g = myGroups.find(x => x.id === id); if (!g || !db) return;
  activeGroupId = id; markGroupRead(id, g.lastMsgTs || Date.now()); renderGroups();
  document.getElementById("chatGrpBadge").textContent = String(g.name || "G").slice(0, 1).toUpperCase();
  document.getElementById("chatGrpName").textContent = g.name; document.getElementById("chatGrpTheme").textContent = g.theme || "";
  document.getElementById("chatGrpMembers").textContent = `${(g.members || []).length} membro(s): ${(g.members || []).join(", ")}`;
  const ow = g.owner === user.handle; document.getElementById("btnEditTheme").style.display = ow ? "inline-flex" : "none"; document.getElementById("grpPublicToggleRow").style.display = ow ? "flex" : "none"; if (ow) syncGroupPublicUI(g);
  openModal("modalGroupChat");
  if (activeGroupMsgUnsub) activeGroupMsgUnsub();
  activeGroupMsgUnsub = db.collection("groups").doc(id).collection("messages").orderBy("ts", "desc").limit(50).onSnapshot(s => {
    const ms = s.docs.map(d => ({ id: d.id, ...d.data() })).reverse(); markGroupRead(id, ms.length ? ms[ms.length - 1].ts : Date.now());
    const box = document.getElementById("chatMessages");
    box.innerHTML = `<div class="chat-notice-pill">${ico("lock")}<span>Taqqs privados (não entram no Top 10)</span></div>` + (ms.length ? ms.map(m => { const lk = user && (m.by || []).includes(user.handle), mn = user && m.author === user.handle; return `<div class="chat-bubble-row ${mn ? "mine" : "other"}">${!mn ? `<div class="avatar" style="width:30px;height:30px;font-size:.85rem;cursor:pointer;" onclick="openUserProfile('${m.author}')">${getAvatar(m.author)}</div>` : ""}<div class="chat-bubble"><span class="chat-sender" style="color:${mn ? "var(--gold2)" : getSenderColor(m.author)};cursor:pointer;" onclick="openUserProfile('${m.author}')">${mn ? "Você" : m.author}</span><div>${String(m.text || "").replace(/</g, "&lt;")}</div><div class="chat-meta-foot"><span class="chat-ts">${fmtTime(m.ts)}</span><button class="btn-mini ${lk ? "following" : ""}" style="padding:2px 6px;font-size:.65rem;" onclick="likeGroupMsg('${m.id}')">${ico("flag")}<span>${m.likes || 0}</span></button></div></div></div>`; }).join("") : `<p style="text-align:center;color:var(--muted);padding:24px;">Envie a primeira mensagem!</p>`);
    box.scrollTop = box.scrollHeight;
  });
}
function closeGroupChat(fp = false) { if (activeGroupMsgUnsub) { activeGroupMsgUnsub(); activeGroupMsgUnsub = null; } activeGroupId = null; closeModal("modalGroupChat", fp); renderGroups(); updateUnreadBadges(); }
async function editGroupTheme() { if (!activeGroupId || !db) return; const g = myGroups.find(x => x.id === activeGroupId), n = prompt("Novo tema:", g ? g.theme : ""); if (n && n.trim()) await db.collection("groups").doc(activeGroupId).update({ theme: n.trim().slice(0, 280) }); }
async function sendGroupMsg() { if (!activeGroupId || !user || !db) return; const i = document.getElementById("inChatMsg"), t = i.value.trim(); if (!t) return; i.value = ""; const now = Date.now(), c = t.slice(0, 280); markGroupRead(activeGroupId, now); await db.collection("groups").doc(activeGroupId).collection("messages").add({ author: user.handle, uid: user.uid, text: c, likes: 0, by: [], ts: now }); await db.collection("groups").doc(activeGroupId).update({ lastMsgTs: now, lastMsgAuthor: user.handle, lastMsgText: c.slice(0, 120) }); }
async function likeGroupMsg(mid) { if (!activeGroupId || !user || !db) return; const ref = db.collection("groups").doc(activeGroupId).collection("messages").doc(mid), doc = await ref.get(); if (!doc.exists) return; const d = doc.data(), by = [...(d.by || [])], i = by.indexOf(user.handle); let lk = d.likes || 0; if (i >= 0) { by.splice(i, 1); lk = Math.max(0, lk - 1); } else { by.push(user.handle); lk++; } await ref.update({ likes: lk, by }); }

const canPost = () => !!(user && ((Date.now() - (user.lastPost || 0)) >= 86400000 || user.extra > 0));
function checkTop10Bonus() {
  if (!user || !initialFeedLoaded) return;
  const key = new Date().toLocaleDateString("en-CA") + "_v2";
  if (isUserInTop10()) { if (user.top10Day !== key) { user.extra = 1; user.top10Day = key; user.boosters.diamante = (user.boosters.diamante || 0) + 1; saveUser(); toast("Top 10! +1 tacada extra, links liberados e +1 Diamante!"); } }
  else if (user.extra > 0) { user.extra = 0; saveUser(); }
}
const fmtTime = ts => { if (!ts) return "agora"; const m = Math.floor((Date.now() - ts) / 60000); if (m < 1) return "agora"; if (m < 60) return m + "m"; const h = Math.floor(m / 60); return h < 24 ? h + "h" : Math.floor(h / 24) + "d"; };

function cardHTML(p, rank, feat = false) {
  const a = p.author || "@usuario", mn = user && ((p.uid && p.uid === user.uid) || a === user.handle), fl = user && (user.following || []).includes(a), lk = user && (p.by || []).includes(user.handle), dl = user && (p.traqqBy || []).includes(user.handle);
  return `<article class="card ${feat ? "featured-taqq" : (p.boost ? "b-" + p.boost : "")}">${feat ? `<div class="featured-ribbon">${ico("trophy")}<span>Taqq em Destaque</span></div>` : ""}${p.repost ? `<span class="repost-note">${ico("repeat")}<span>Repostado de ${p.repost}</span></span>` : ""}<div class="card-top"><div class="author ${!p.ad ? "clickable-author" : ""}" ${!p.ad ? `onclick="openUserProfile('${a}')"` : ""}>${rank !== undefined ? `<span class="rank">#${rank + 1}</span>` : ""}<div class="avatar">${getAvatar(a)}</div><div><div class="handle">${a}</div><div class="ptime">${fmtTime(p.ts)}</div></div></div><div class="card-top-right">${p.ad ? `<span class="tag tag-ad">Patrocinado</span>` : ""}${p.boost ? `<span class="tag tag-boost">${p.boost}</span>` : ""}${!mn && !p.ad && user ? `<button class="btn-mini ${fl ? "following" : ""}" onclick="toggleFollow('${a}')">${fl ? ico("check") + "<span>Seguindo</span>" : "+ Seguir"}</button><button class="btn-mini" onclick="openInviteModal('${a}')">${ico("users")}<span>Grupo</span></button><button class="btn-mini" onclick="openUserActionModal('${a}')">${ico("eyeOff")}</button>` : ""}${mn ? `<button class="btn-del" onclick="deletePost('${p.id}')">${ico("trash")}<span>Excluir</span></button>` : ""}</div></div><div class="card-text">${String(p.text || "").replace(/</g, "&lt;")}</div>${p.link ? getLinkButtonHTML(p.link) : ""}<div class="card-foot"><button class="act-btn ${lk ? "liked" : ""}" onclick="reactPost('${p.id}','taqq')" title="Taqq">${ico("flag")}<span>${p.likes || 0}</span></button><button class="act-btn ${dl ? "disliked" : ""}" onclick="reactPost('${p.id}','traqq')" title="Traqq">${ico("thumbsDown")}</button><button class="act-btn" onclick="repost('${p.id}')" title="Repostar">${ico("repeat")}</button>${!mn ? `<button class="act-btn" onclick="openReportModal('${p.id}')" title="Denunciar">${ico("alert")}</button>` : ""}</div></article>`;
}

async function deletePost(id) { if (!user || !db) return; const p = posts.find(x => x.id === id); if (!p || !confirm(p.repost ? "Excluir repost?" : "Excluir Taqq e liberar nova tacada hoje?")) return; await db.collection("taqqs").doc(id).delete(); if (!p.repost) { user.lastPost = 0; saveUser(); render(); toast("Nova tacada liberada!"); } }

function render() {
  try {
    if (user) {
      checkTop10Bonus(); syncProfileDrawerUI();
      const b = user.boosters || {}, flw = (user.following || []).filter(h => !isMutuallyBlocked(h)), flwr = allUsers.filter(u => u && (u.following || []).includes(user.handle) && !isMutuallyBlocked(u.handle)).length;
      document.getElementById("hdrTaqqs").textContent = user.taqqs || 0; document.getElementById("pHandle").textContent = user.handle; document.getElementById("pAvatar").innerHTML = getAvatar(user.handle);
      document.getElementById("pFollowingCount").textContent = flw.length; document.getElementById("pFollowersCount").textContent = flwr; document.getElementById("followingTotal").textContent = flw.length;
      document.getElementById("privacyTotalCount").textContent = (user.muted || []).length + (user.blocked || []).length;
      document.getElementById("cBronze").textContent = b.bronze || 0; document.getElementById("cPrata").textContent = b.prata || 0; document.getElementById("cOuro").textContent = b.ouro || 0; document.getElementById("cDiam").textContent = b.diamante || 0;
      document.getElementById("followingUsersList").innerHTML = flw.length ? flw.map(h => `<div class="grp-item"><div class="author clickable-author" onclick="openUserProfile('${h}')"><div class="avatar">${getAvatar(h)}</div><strong style="color:var(--text);">${h}</strong></div><div style="display:flex;gap:5px;"><button class="btn-mini" onclick="openInviteModal('${h}')">${ico("users")}</button><button class="btn-del" onclick="toggleFollow('${h}')">Deixar</button></div></div>`).join("") : `<small style="color:var(--muted);">Você ainda não segue ninguém.</small>`;
      const fp = posts.filter(p => flw.includes(p.author) && !isMutedByMe(p.author) && !isMutuallyBlocked(p.author));
      document.getElementById("followingPostsList").innerHTML = fp.length ? fp.map(p => cardHTML(p)).join("") : `<p style="text-align:center;color:var(--muted);padding:16px;">Nenhum Taqq recente.</p>`;
      const ball = document.getElementById("ballBtn"), pill = document.getElementById("btnTimerPill");
      if (canPost()) { ball.classList.remove("explore"); document.getElementById("ballIco").innerHTML = ico("flag", "ico-ball"); document.getElementById("ballTxt").textContent = "Taqq"; pill.classList.add("timer-free"); document.getElementById("tpTimerIco").innerHTML = ico("flag", "ico-lg"); document.getElementById("tpTimerLbl").textContent = user.extra > 0 ? "Extra Top 10" : "Liberada"; }
      else { ball.classList.add("explore"); document.getElementById("ballIco").innerHTML = ico("users", "ico-ball"); document.getElementById("ballTxt").textContent = "Grupos"; pill.classList.remove("timer-free"); document.getElementById("tpTimerIco").innerHTML = ico("hourglass", "ico-lg"); document.getElementById("tpTimerLbl").textContent = `Faltam ${Math.max(1, Math.ceil((86400000 - (Date.now() - user.lastPost)) / 3600000))}h`; }
      updateUnreadBadges();
    }
    const w = b => ({ diamante: 4, ouro: 3, prata: 2, bronze: 1 }[b] || 0);
    const feed = posts.filter(p => !isMutedByMe(p.author) && !isMutuallyBlocked(p.author)).sort((a, b) => (w(b.boost) - w(a.boost)) || ((b.ts || 0) - (a.ts || 0)));
    document.getElementById("feedList").innerHTML = feed.length ? feed.map(p => cardHTML(p)).join("") : `<p style="text-align:center;color:var(--muted);padding:20px;">Seja o primeiro a dar uma tacada hoje!</p>`;
    const top = posts.filter(p => !isMutuallyBlocked(p.author) && (topTab === "brands" ? p.ad : (!p.ad && !p.repost))).sort((a, b) => (b.likes || 0) - (a.likes || 0)).slice(0, 10);
    document.getElementById("topList").innerHTML = top.length ? top.map((p, i) => cardHTML(p, i)).join("") : `<p style="text-align:center;color:var(--muted);padding:20px;">Nenhum Taqq ainda.</p>`;
    if (user) {
      const mn = posts.filter(p => p.author === user.handle), orig = mn.filter(p => !p.repost);
      const feat = orig.length ? [...orig].sort((a, b) => ((b.likes || 0) - (a.likes || 0)) || ((b.ts || 0) - (a.ts || 0)))[0] : (mn[0] || null);
      document.getElementById("featuredPostBox").innerHTML = feat ? cardHTML(feat, undefined, true) : "";
      const oth = feat ? mn.filter(p => p.id !== feat.id) : mn;
      document.getElementById("myPosts").innerHTML = mn.length ? (oth.length ? oth.map(p => cardHTML(p)).join("") : "") : `<p style="font-size:.84rem;color:var(--muted);">Você ainda não lançou sua primeira tacada.</p>`;
    }
  } catch (e) { console.error(e); }
}

function connectFeed() {
  if (!db) return; if (feedUnsub) feedUnsub();
  feedUnsub = db.collection("taqqs").orderBy("ts", "desc").limit(50).onSnapshot(s => {
    if (initialFeedLoaded && notifEnabled) s.docChanges().forEach(c => { const d = c.doc.data(); if (isMutedByMe(d.author) || isMutuallyBlocked(d.author)) return; if (c.type === "added" && (!user || d.author !== user.handle)) notifyUpdate(`Novo Taqq de ${d.author}`, d.text || "", null, d.ts || Date.now(), "bell"); });
    posts = s.docs.map(d => ({ id: d.id, ...d.data() })); initialFeedLoaded = true; render(); if (viewingProfileHandle) renderUserProfileView();
  }, async () => {
    try { const fb = await db.collection("taqqs").limit(50).get(); posts = fb.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.ts || 0) - (a.ts || 0)); initialFeedLoaded = true; render(); } catch (e) { document.getElementById("feedList").innerHTML = `<p style="text-align:center;color:var(--bad);padding:20px;">Erro ao carregar. Toque em ↻.</p>`; }
  });
}

async function reactPost(id, t) { if (!user || !db) return; const p = posts.find(x => x.id === id); if (!p) return; const by = [...(p.by || [])], tr = [...(p.traqqBy || [])]; let lk = p.likes || 0, il = by.indexOf(user.handle), idis = tr.indexOf(user.handle); if (t === "taqq") { if (il >= 0) { by.splice(il, 1); lk--; } else { by.push(user.handle); lk++; if (idis >= 0) { tr.splice(idis, 1); lk++; } } } else { if (idis >= 0) { tr.splice(idis, 1); lk++; } else { tr.push(user.handle); lk--; if (il >= 0) { by.splice(il, 1); lk--; } } } await db.collection("taqqs").doc(id).update({ likes: lk, by, traqqBy: tr }); }
async function repost(id) { if (!user || !db) return; const o = posts.find(x => x.id === id); if (!o) return; await db.collection("taqqs").add({ uid: user.uid, author: user.handle, repost: o.author, ad: false, text: o.text, link: o.link || "", likes: 0, by: [], traqqBy: [], boost: "", ts: Date.now() }); toast("Repostado!"); }
function clickBall() { if (!user) return document.getElementById("modalLogin").classList.add("open"); if (canPost()) openCompose(); else go("groups"); }
function openCompose() { document.getElementById("inText").value = ""; document.getElementById("cnt").textContent = "0"; document.getElementById("inLink").value = ""; const u10 = isUserInTop10(); document.getElementById("postLinkUnlocked").style.display = u10 ? "block" : "none"; document.getElementById("postLinkLocked").style.display = u10 ? "none" : "flex"; const b = user.boosters || {}, s = document.getElementById("selBoost"); s.innerHTML = `<option value="">Sem impulsionador</option>`; ["bronze", "prata", "ouro", "diamante"].forEach(t => { if ((b[t] || 0) > 0) s.innerHTML += `<option value="${t}">${t.toUpperCase()} (${b[t]})</option>`; }); openModal("modalPost"); }
function closeCompose() { closeModal("modalPost"); }
async function publishPost() {
  if (!user || !db) return; const t = document.getElementById("inText").value.trim(); if (!t) return toast("Escreva algo!");
  let lnk = ""; if (isUserInTop10()) { const r = document.getElementById("inLink").value.trim(); if (r) { lnk = validateExternalUrl(r); if (!lnk) return toast("Link inválido! Use https://"); } }
  const b = document.getElementById("selBoost").value; if (b && user.boosters[b] > 0) user.boosters[b]--;
  if ((Date.now() - (user.lastPost || 0)) >= 86400000) user.lastPost = Date.now(); else if (user.extra > 0) user.extra--;
  saveUser(); closeCompose();
  await db.collection("taqqs").add({ uid: user.uid, author: user.handle, ad: false, text: t.slice(0, 280), link: lnk, likes: 0, by: [], traqqBy: [], boost: b, ts: Date.now() });
  render(); toast("Tacada lançada!");
}

const SURVEY_Q = Array.from({ length: 30 }, (_, i) => `${i + 1}. Avaliação do item ${i + 1} do Taqq`);
let surveyAns = {};
function openSurvey() { surveyAns = {}; document.getElementById("surveyQuestions").innerHTML = SURVEY_Q.map((q, i) => `<div class="q-item"><div class="q-text">${q}</div><div class="q-scale">${[1, 2, 3, 4, 5].map(n => `<button class="q-opt" id="q_${i}_${n}" onclick="setAns(${i},${n})">${n}</button>`).join("")}</div></div>`).join(""); openModal("modalSurvey"); }
function closeSurvey() { closeModal("modalSurvey"); }
function setAns(i, v) { surveyAns[i + 1] = v; for (let n = 1; n <= 5; n++) document.getElementById(`q_${i}_${n}`).classList.toggle("sel", n === v); }
async function submitSurvey() { if (Object.keys(surveyAns).length < 30) return toast("Responda as 30 questões."); const c = document.getElementById("surveyComment").value.trim(), vs = Object.values(surveyAns), m = (vs.reduce((a, b) => a + b, 0) / 30).toFixed(2); if (db) await db.collection("feedbacks").add({ uid: user ? user.uid : "", user: user ? user.handle : "@anonimo", media: Number(m), respostas: surveyAns, comentario: c, ts: Date.now() }); closeSurvey(); window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(`Pesquisa Taqq Média: ${m}/5`)}`, "_blank"); }

function setTopTab(t) { topTab = t; document.getElementById("tUsers").classList.toggle("active", t === "users"); document.getElementById("tBrands").classList.toggle("active", t === "brands"); render(); }
function setGameTab(t) { document.getElementById("gTTT").classList.toggle("active", t === "ttt"); document.getElementById("gMem").classList.toggle("active", t === "mem"); document.getElementById("boxTTT").style.display = t === "ttt" ? "block" : "none"; document.getElementById("boxMem").style.display = t === "mem" ? "block" : "none"; }

let ttt = Array(9).fill(""), tttEnd = false, tttMode = "bot", tttTurn = "X", tttRole = "X", tttRoom = null, tttUnsub = null, tttRewarded = false, tttScores = { X: 0, O: 0 };
function setTTTMode(m) { tttMode = m; tttRole = "X"; tttScores = { X: 0, O: 0 }; if (tttUnsub) { tttUnsub(); tttUnsub = null; } tttRoom = null; document.getElementById("tttRoomInfo").textContent = ""; document.getElementById("tttScoreboard").style.display = "none"; document.getElementById("tttBotBtn").classList.toggle("active", m === "bot"); document.getElementById("tttMpBtn").classList.toggle("active", m === "mp"); document.getElementById("tttRoomBox").style.display = m === "mp" ? "block" : "none"; initTTT(); }
function initTTT() { ttt = Array(9).fill(""); tttEnd = false; tttTurn = "X"; tttRewarded = false; drawTTT(); if (tttMode === "mp" && tttRoom && db) db.collection("rooms_ttt").doc(tttRoom).set({ board: ttt, turn: "X", scores: tttScores }); }
function drawTTT() {
  const g = document.getElementById("tttGrid"), msg = document.getElementById("tttMsg"), lk = (tttMode === "mp" && tttRoom && tttTurn !== tttRole && !tttEnd);
  g.classList.toggle("board-locked", lk); g.innerHTML = ttt.map((v, i) => `<button class="ttt-cell" onclick="playTTT(${i})">${v}</button>`).join("");
  const sb = document.getElementById("tttScoreboard");
  if (tttMode === "mp" && tttRoom) { sb.style.display = "grid"; document.getElementById("tttScoreX").textContent = tttScores.X || 0; document.getElementById("tttScoreO").textContent = tttScores.O || 0; document.getElementById("tttSideX").classList.toggle("active-turn", !tttEnd && tttTurn === "X"); document.getElementById("tttSideO").classList.toggle("active-turn", !tttEnd && tttTurn === "O"); } else sb.style.display = "none";
  const w = checkTTT(ttt);
  msg.textContent = w ? (w === "E" ? "Empate!" : (tttMode === "mp" ? (w === tttRole ? "Você venceu!" : `Vitória de ${w}!`) : (w === "X" ? "Você venceu! (Treino)" : "Bot venceu!"))) : (tttMode === "mp" && tttRoom ? (tttTurn === tttRole ? `SUA VEZ (${tttRole})` : `Aguardando ${tttTurn}...`) : (tttTurn === "X" ? "Sua vez (X)" : "Bot..."));
}
function checkTTT(b) { for (const [a, c, d] of [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; return b.includes("") ? null : "E"; }
function playTTT(i) {
  if (tttEnd || ttt[i]) return;
  if (tttMode === "mp") { if (!tttRoom) return toast("Crie ou entre em uma sala!"); if (tttTurn !== tttRole) return; ttt[i] = tttRole; const nt = tttRole === "X" ? "O" : "X", r = checkTTT(ttt); if (r === "X" || r === "O") tttScores[r] = (tttScores[r] || 0) + 1; if (r) endTTT(r); drawTTT(); db.collection("rooms_ttt").doc(tttRoom).set({ board: ttt, turn: nt, scores: tttScores }); return; }
  ttt[i] = "X"; tttTurn = "O"; drawTTT(); const r = checkTTT(ttt); if (r) return endTTT(r);
  setTimeout(() => { const fr = ttt.map((v, idx) => v === "" ? idx : null).filter(v => v !== null); if (fr.length) ttt[fr[Math.floor(Math.random() * fr.length)]] = "O"; tttTurn = "X"; const r2 = checkTTT(ttt); if (r2) endTTT(r2); drawTTT(); }, 260);
}
function endTTT(r) { tttEnd = true; if (tttMode === "mp" && tttRoom && r === tttRole && !tttRewarded && user) { tttRewarded = true; grantGameBooster("bronze", 0); } }
function createTTT() { const c = String(Math.floor(1000 + Math.random() * 9000)); document.getElementById("tttCode").value = c; tttRole = "X"; tttScores = { X: 0, O: 0 }; connectTTTRoom(c, true); }
function joinTTT() { const c = document.getElementById("tttCode").value.trim(); if (c.length !== 4 || !db) return toast("Digite 4 dígitos!"); tttRole = "O"; connectTTTRoom(c, false); }
function connectTTTRoom(c, cr) { tttRoom = c; if (tttUnsub) tttUnsub(); document.getElementById("tttRoomInfo").textContent = `Sala ${c} · Você é ${tttRole}`; if (cr) initTTT(); tttUnsub = db.collection("rooms_ttt").doc(c).onSnapshot(d => { if (d.exists) { const x = d.data(); ttt = x.board || Array(9).fill(""); tttTurn = x.turn || "X"; tttScores = x.scores || { X: 0, O: 0 }; const r = checkTTT(ttt); if (r) endTTT(r); else { tttEnd = false; tttRewarded = false; } drawTTT(); } }); }

const EMJ = ["⛳", "🏆", "💎", "🔥", "⚡", "👑", "🦁", "🦅", "🚀", "🎯", "🎲", "🎸", "☕", "🍕", "🥑", "🌵", "🌙", "☀️", "⭐", "🌈", "🦋", "🐬", "🦊", "🦉", "🧭", "⌚", "📚", "🎨", "🎭", "🎻", "🏀", "⚽", "🎾", "🏄", "🚲", "🛸", "🍀", "🌺", "🍉", "🍓", "🍩", "🧊", "🔮", "🧿", "🗝️", "🛡️", "⚔️", "🪙"];
let mTotal = 12, mMode = "bot", mCards = [], mOpen = [], mDone = 0, mLock = false, mTurn = 1, mRole = 1, mScores = { 1: 0, 2: 0 }, mRoom = null, mUnsub = null, mRewarded = false, mTimer = null;
function setMemMode(m) { clearTimeout(mTimer); mMode = m; mRole = 1; if (mUnsub) { mUnsub(); mUnsub = null; } mRoom = null; document.getElementById("memRoomInfo").textContent = ""; document.getElementById("memScoreboard").style.display = "none"; document.getElementById("memBotBtn").classList.toggle("active", m === "bot"); document.getElementById("memMpBtn").classList.toggle("active", m === "mp"); document.getElementById("memRoomBox").style.display = m === "mp" ? "block" : "none"; initMem(mTotal); }
function initMem(n, btn) { clearTimeout(mTimer); mTotal = n; mOpen = []; mDone = 0; mLock = false; mTurn = 1; mScores = { 1: 0, 2: 0 }; mRewarded = false; if (btn) { btn.parentElement.querySelectorAll(".btn-out").forEach(b => b.classList.remove("active")); btn.classList.add("active"); } const b = EMJ.slice(0, n / 2); mCards = [...b, ...b].sort(() => Math.random() - .5).map((e, i) => ({ i, e, o: false, d: false })); drawMem(); if (mMode === "mp" && mRoom && db) syncMemRoom(); }
function syncMemRoom() { if (!mRoom || !db) return; db.collection("rooms_mem").doc(mRoom).set({ total: mTotal, cards: mCards, open: mOpen, done: mDone, turn: mTurn, scores: mScores }); }
function drawMem() {
  const g = document.getElementById("memGrid"), lk = (mMode === "mp" && mRoom && mTurn !== mRole && mDone < mTotal / 2);
  g.className = `mem-grid ${mTotal === 48 ? "g48" : (mTotal === 24 ? "g24" : "g12")}` + (lk ? " board-locked" : "");
  g.innerHTML = mCards.map(c => `<div class="mem-card ${c.o ? "open" : ""} ${c.d ? "done" : ""}" onclick="flip(${c.i})">${c.o || c.d ? c.e : "✦"}</div>`).join("");
  const sb = document.getElementById("memScoreboard");
  if (mMode === "mp" && mRoom) { sb.style.display = "grid"; document.getElementById("memLbl1").textContent = mRole === 1 ? "Você (J1)" : "Adversário (J1)"; document.getElementById("memLbl2").textContent = mRole === 2 ? "Você (J2)" : "Adversário (J2)"; document.getElementById("memScore1").textContent = mScores[1] || 0; document.getElementById("memScore2").textContent = mScores[2] || 0; document.getElementById("memSide1").classList.toggle("active-turn", mDone < mTotal / 2 && mTurn === 1); document.getElementById("memSide2").classList.toggle("active-turn", mDone < mTotal / 2 && mTurn === 2); } else sb.style.display = "none";
  const msg = document.getElementById("memMsg");
  if (mDone === mTotal / 2) msg.textContent = (mMode === "mp" && mRoom) ? `${(mScores[mRole] || 0) === (mScores[mRole === 1 ? 2 : 1] || 0) ? "Empate!" : ((mScores[mRole] || 0) > (mScores[mRole === 1 ? 2 : 1] || 0) ? "Você venceu!" : "Adversário venceu!")} (${mScores[1] || 0} × ${mScores[2] || 0})` : `Concluído! (${mDone}/${mTotal / 2} · Treino)`;
  else msg.textContent = (mMode === "mp" && mRoom) ? (mTurn === mRole ? `SUA VEZ (J${mRole})` : `Aguardando J${mTurn}...`) : `Pares: ${mDone} / ${mTotal / 2}`;
}
function rewardMem() { if (mMode !== "mp" || !mRoom || mRewarded || !user) return; if ((mScores[mRole] || 0) <= (mScores[mRole === 1 ? 2 : 1] || 0)) return; mRewarded = true; const rw = { 12: [2, "bronze"], 24: [4, "prata"], 48: [8, "ouro"] }[mTotal] || [2, "bronze"]; grantGameBooster(rw[1], rw[0]); }
function flip(i) {
  if (mLock || !mCards[i] || mCards[i].o || mCards[i].d) return;
  if (mMode === "mp") { if (!mRoom) return toast("Crie ou entre em uma sala!"); if (mTurn !== mRole || mOpen.length >= 2) return; }
  mCards[i].o = true; mOpen.push(i); drawMem(); if (mMode === "mp") syncMemRoom();
  if (mOpen.length === 2) {
    mLock = true; const [a, b] = mOpen, ok = mCards[a] && mCards[b] && mCards[a].e === mCards[b].e; clearTimeout(mTimer);
    mTimer = setTimeout(() => {
      if (mCards[a] && mCards[b]) { if (ok) { mCards[a].d = mCards[b].d = true; mDone++; mScores[mTurn] = (mScores[mTurn] || 0) + 1; } mCards[a].o = mCards[b].o = false; }
      mOpen = []; mLock = false; if (!ok && mMode === "mp") mTurn = mTurn === 1 ? 2 : 1;
      drawMem(); if (mMode === "mp") syncMemRoom(); if (ok && mDone === mTotal / 2) rewardMem();
    }, ok ? 350 : 800);
  }
}
function createMem() { const c = String(Math.floor(1000 + Math.random() * 9000)); document.getElementById("memCode").value = c; mRole = 1; connectMemRoom(c, true); }
function joinMem() { const c = document.getElementById("memCode").value.trim(); if (c.length !== 4 || !db) return toast("Digite 4 dígitos!"); mRole = 2; connectMemRoom(c, false); }
function connectMemRoom(c, cr) { clearTimeout(mTimer); mRoom = c; if (mUnsub) mUnsub(); document.getElementById("memRoomInfo").textContent = `Sala ${c} · Você é J${mRole}`; if (cr) initMem(mTotal); mUnsub = db.collection("rooms_mem").doc(c).onSnapshot(d => { if (d.exists) { const x = d.data(); mTotal = x.total || 12; mCards = x.cards || []; mOpen = x.open || []; mDone = x.done || 0; mTurn = x.turn || 1; mScores = x.scores || { 1: 0, 2: 0 }; mLock = mOpen.length >= 2; if (mDone < mTotal / 2) mRewarded = false; else rewardMem(); drawMem(); } }); }

const savedTheme = loadStore("taqq_theme", "dark");
document.documentElement.setAttribute("data-theme", savedTheme); syncThemeIcon(savedTheme);
document.getElementById("toggleNotif").checked = notifEnabled;
document.getElementById("ballIco").innerHTML = ico("flag", "ico-ball");
document.getElementById("tpTimerIco").innerHTML = ico("flag", "ico-lg");
syncProfileDrawerUI(); initTTT(); initMem(12);
