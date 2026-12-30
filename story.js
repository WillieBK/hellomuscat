"use strict";
// The page's words (Korean stands in index.html), and what moves on it. No library, nothing sent anywhere.
const T = {
  en: {
    title: "Muscat: Reward Sticker Chart", desc: "A grape for every promise kept. A picture-book sticker chart your child grows with a fox who sneaked into the vineyard.",
    h1: "Somebody's stuck<br>in the fence", lead: "A grape grows each day a promise is kept. Muscat is a sticker chart your child grows with a fox who sneaked in.", soon: "Coming soon to the App Store", tapme: "Give a bottom a little push",
    a1: "But there isn't<br>a single grape", a2: "One night, a hungry fox crept in through a hole in the fence. Its bottom got stuck. It wriggled and wriggled, and when it was free at last, the basket was empty.", a3: "Grumble, grumble.",
    b1: "In the morning,<br>they meet", b2: "Hanbyeol, who keeps the vineyard, jumps. So does the fox. It backs away, never taking its eyes off her, and hides behind the bush.",
    c1: "One grape,<br>from a pocket", c2: "Hanbyeol sets the grape from her pocket down on the tree stump. Then she tiptoes away, so the fox won't be scared.",
    d1: "When no one<br>is looking", d2: "The fox creeps out, takes the grape in its mouth, and whoosh! Back into the bush, to eat it holding on with both paws.", d3: "She wants to give the fox more.",
    e1: "Grapes grow only on days a promise is kept", promise: "Brush teeth",
    k: ["Tap the sign to keep today's promise", "Pop! The fox grabbed the grape and ran back into the bush.", "The next day, it took one step out of the bush.", "One more step. Its tail is swishing.", "Now it stands right by the stump.", "For the first time, the fox took a grape from Hanbyeol's hand."],
    f1: "Fourteen grapes,<br>two pairs of bare feet", f2: "When the bunch is full, the two climb into a big tub and stomp out grape juice. The sweet smell drifts off into the forest.",
    g1: "Peekaboo,<br>over the bush", g2: "Forest friends have followed the smell. Each full bunch brings one more, and your child picks who it will be.",
    h2: "And so the Forest Cafe<br>opened its doors", h3: "The fox who came to sneak grapes ended up running a cafe. The juice and jam they make together line up on its shelves.",
    i1: "Every kept promise<br>stays on the shelf", i2: "One jar holds fourteen days of brushing teeth. Another holds fourteen bedtime books. Tap a jar and its promises come back as pictures.",
    guests: "Twenty forest friends to meet, one by one",
    j0: "From here on,<br>it's for the grown-ups", j1: "Praise that says what you saw", j1b: "Not just \"good job,\" but \"you kept your tooth-brushing promise today.\" Every kept promise shows up as a grape.",
    j2: "Missing a day is fine", j2b: "The fox never goes hungry, gets sad or moves away. No penalties, no scores.", j3: "Start with one promise", j3b: "Each full bunch makes room for one more, slowly, up to four.",
    j4: "The vineyard lives only on this iPhone", j4b: "No sign-up, no ads, no tracking. The app never goes online.",
    q1: "What ages is it for?", q1a: "No reading needed, the pictures show the way. It suits children from about four into the first school years.", q2: "Can brothers and sisters use it?", q2a: "Yes. Each child has a vineyard and a fox of their own.",
    q3: "What if my child opens the settings?", q3a: "The grown-ups' page opens only after a two-second press. A grape added by mistake can be taken off there.", q4: "What happens when I change phones?", q4a: "Make a backup file on the grown-ups' page and open it on the new phone. The whole vineyard moves over.",
    z1: "Today,<br>just one promise", support: "Support", privacy: "Privacy Policy",
  },
  ja: {
    title: "マスカット ごほうびシール", desc: "約束を守った日に、ぶどうがひとつぶ。ぶどう畑にこっそり来たきつねと育てる、絵本のようなごほうびシール。",
    h1: "ぶどう畑の柵に<br>だれかいる", lead: "約束を守った日に、ぶどうがひとつぶ。こっそり来たきつねといっしょに育てる、ごほうびシールです。", soon: "まもなく App Store で", tapme: "おしりをそっと押してみて",
    a1: "でも、ぶどうが<br>ひとつぶもありません", a2: "ある夜、おなかをすかせたきつねが、柵の穴からこっそり入ってきました。おしりがはまって、じたばた。やっとぬけたと思ったら、かごはからっぽでした。", a3: "ぐうう。",
    b1: "朝、<br>ばったり会いました", b2: "畑の持ち主のハンビョルもびっくり、きつねもびっくり。きつねは目をはなさないまま、あとずさりして、しげみのうしろにかくれてしまいました。",
    c1: "ポケットの中の<br>ぶどうをひとつぶ", c2: "ハンビョルは、ポケットにあったぶどうを切りかぶにそっとおきました。きつねがこわがらないように、ぬき足さし足、はなれます。",
    d1: "だれもいなくなったら、<br>そろり、そろり", d2: "きつねはぶどうをぱくっとくわえて、しげみへさっ！ かくれて、両手でだいじに持って食べました。", d3: "もっとぶどうをあげたいな。",
    e1: "ぶどうは、<br>約束を守った日にだけ実ります", promise: "はみがき",
    k: ["ふだを押して、きょうの約束を守ってみてください", "ポン！ きつねはぶどうをくわえて、しげみへにげていきました。", "つぎの日、きつねはしげみから一歩出てきました。", "もう一歩。しっぽがゆれています。", "もう、切りかぶのすぐそばまで来ました。", "はじめて、ハンビョルの手からぶどうを受けとりました。"],
    f1: "14つぶ集まったら、<br>はだしでぴょんぴょん", f2: "ひとふさがいっぱいになった日、ふたりは大きなおけに入って、ぶどうジュースをつくります。あまいにおいが、森へ広がっていきます。",
    g1: "しげみのむこうから<br>ひょっこり", g2: "においにさそわれてやってきた、森の友だちです。ひとふさ実るたびに一ぴきずつ。だれと友だちになるかは、子どもがえらびます。",
    h2: "こうして、<br>森のカフェがひらきました", h3: "ぶどうをこっそり食べにきたきつねが、いつのまにかカフェの店長さんに。ふたりでつくったジュースやジャムが、棚にならんでいきます。",
    i1: "約束を守った日々が、<br>棚に残ります", i2: "このびんには、はみがき14回。あのびんには、絵本14さつ。びんを押すと、その日の約束が絵で見えます。",
    guests: "カフェにやってくる森の友だちは、<br>ぜんぶで20ぴき",
    j0: "ここからは、<br>おとなの話です", j1: "見ていたことを、そのままほめられます", j1b: "「えらいね」のかわりに「きょうは、はみがきの約束が守れたね」。守った約束が、ぶどうになって見えるからです。",
    j2: "一日休んでもだいじょうぶ", j2b: "きつねはおなかをすかせたり、悲しんだりしません。はなれてもいきません。罰も点数もありません。", j3: "約束はひとつから", j3b: "ひとふさ実るたびにひとつずつ、4つまでゆっくり増やせます。",
    j4: "ぶどう畑は、このiPhoneの中にだけ", j4b: "会員登録も、広告も、トラッキングもありません。インターネットにもつながりません。",
    q1: "何さいくらいの子に合いますか？", q1a: "字が読めなくても、絵を見れば押せます。4さいごろから小学校低学年くらいまでにぴったりです。", q2: "きょうだいで使えますか？", q2a: "はい。ひとりひとりに、自分のぶどう畑ときつねがいます。",
    q3: "子どもが設定を変えてしまったら？", q3a: "保護者画面は、2秒長押ししないと開きません。まちがえて貼ったぶどうも、そこで外せます。", q4: "機種変更したら記録は？", q4a: "保護者画面でバックアップファイルを作り、新しいiPhoneで開くと、ぶどう畑ごと引っこせます。",
    z1: "きょう、<br>約束をひとつから", support: "サポート", privacy: "プライバシーポリシー",
  },
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement;
root.classList.add("js");
const { sin, cos, exp, PI, max, min } = Math, clamp = (v) => min(1, max(0, v)), smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };

/* ---- words ---- */
T.ko = { title: document.title, desc: $('meta[name="description"]').content, k: [$(".tell").textContent, "톡! 여우가 포도를 물고 덤불로 휙 달아났어요.", "다음 날, 여우가 덤불 밖으로 한 걸음 나왔어요.", "또 한 걸음. 꼬리가 살랑거려요.", "이제 그루터기 바로 옆까지 왔어요.", "처음으로, 한별이 손에서 포도를 받았어요."] };
for (const el of $$("[data-t]")) T.ko[el.dataset.t] ??= el.innerHTML;
let lang = "ko", day = 0;
function speak(next) {
  lang = T[next] ? next : "en"; root.lang = lang; document.title = T[lang].title; $('meta[name="description"]').content = T[lang].desc;
  for (const el of $$("[data-t]")) if (el.dataset.t !== "k0") el.innerHTML = T[lang][el.dataset.t];
  $(".tell").textContent = T[lang].k[day];
  for (const b of $$("[data-lang]")) b.setAttribute("aria-current", String(b.dataset.lang === lang));
  for (const b of $$(".rump")) b.setAttribute("aria-label", T[lang].tapme);
  for (const img of $$("[data-shot]")) img.src = `img/${lang}-${img.dataset.shot}.jpg`;
  const open = $('[data-v="open"]'); if (open.dataset.lang !== lang) { open.dataset.lang = lang; film(open); }
}
for (const b of $$("[data-lang]")) b.onclick = () => { speak(b.dataset.lang); try { localStorage.setItem("lang", b.dataset.lang); } catch { /* private window */ } };

/* ---- the moving pages: read as they come near, played once as they are reached; the last picture stays ---- */
const near = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { const v = $("video", e.target); if (v && !v.src) { v.src = v.dataset.src; v.load(); } } }, { rootMargin: "30% 0px" });
const seen = new IntersectionObserver((all) => {
  for (const e of all) {
    const v = $("video", e.target); if (!v) continue;
    if (e.intersectionRatio >= 0.45) { if (v.paused && !v.ended) void v.play().catch(() => { e.target.classList.add("held"); }); }
    else if (e.intersectionRatio === 0) { v.pause(); if (v.readyState && !v.loop) v.currentTime = 0; }
    else if (v.loop) v.pause();
  }
}, { threshold: [0, 0.45] });
function film(box) {
  const name = box.dataset.v === "open" ? `open-${lang}` : box.dataset.v;
  if (calm) { box.innerHTML = `<img src="story/${name}-still.webp" alt="" loading="lazy">`; return; }
  box.innerHTML = `<video muted playsinline ${"loop" in box.dataset ? "loop" : ""} preload="none" poster="story/${name}.webp" data-src="story/${name}.mp4" tabindex="-1" aria-hidden="true"></video>`;
  const load = () => { near.unobserve(box); near.observe(box); }; if (document.readyState === "complete") load(); else addEventListener("load", () => setTimeout(load, 300), { once: true }); seen.unobserve(box); seen.observe(box);
}
for (const box of $$("[data-v]")) if (box.dataset.v !== "open") film(box);

let first = "ko"; try { first = localStorage.getItem("lang") ?? ""; } catch { first = ""; }
if (!first) { const want = (navigator.language || "ko").slice(0, 2); first = ["ko", "ja"].includes(want) ? want : "en"; }
speak(new URLSearchParams(location.search).get("lang") ?? first);

/* ---- the fence: how a stuck fox struggles is the app's own (lib/story/film-moves.ts rearStuck) ---- */
const HOLES = [{ x: -705, foot: 1990, fox: "06", each: 3.7, side: 1 }, { x: -313, foot: 2010, fox: "03", each: 3.1, side: 1 }, { x: 313, foot: 2010, fox: "05", each: 3.3 }, { x: 705, foot: 1990, fox: "01", each: 2.9 }, { x: 1086, foot: 2010, fox: "04", each: 3.8 }, { x: 1734, foot: 2010, fox: "05", each: 3.5, side: 1 }, { x: 2115, foot: 1990, fox: "03", each: 3, side: 1 }];
const rumps = HOLES.map((h, i) => {
  const b = document.createElement("button"); b.type = "button"; b.className = "rump"; if (h.side) { b.dataset.side = ""; b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); }
  b.setAttribute("aria-label", T[lang].tapme); b.style.setProperty("--x", h.x); b.style.setProperty("--foot", h.foot);
  b.innerHTML = `<span><img class="b" src="story/rump-${h.fox}.webp" alt=""><img class="r ll" src="story/rear-${h.fox}.webp" alt=""><img class="r lr" src="story/rear-${h.fox}.webp" alt=""><img class="r t" src="story/rear-${h.fox}.webp" alt=""></span>`;
  $("#fence").append(b);
  const q = { ...h, el: b, body: $("span", b), ll: $(".ll", b), lr: $(".lr", b), t: $(".t", b), t0: -i * 1.13, push: -9, gone: -9 };
  b.onclick = () => { if (q.gone > 0) return; q.push = performance.now() / 1000; q.pushes = (q.pushes ?? 0) + 1; if (q.pushes >= 2 || i === 3) { q.gone = q.push + 0.28; q.pushes = 0; if (i === 3 && !calm) setTimeout(() => $("#empty").scrollIntoView({ behavior: "smooth" }), 900); } $(".tapme").style.opacity = 0; navigator.vibrate?.(8); };
  return q;
});
function stuck(t, each) {
  const u = ((t % each) + each) % each, row = smooth(0, 0.12, u) * (1 - smooth(1.05, 1.3, u)), limp = smooth(1.2, 1.55, u) * (1 - smooth(each - 0.3, each - 0.05, u)), beat = u * 2 * PI * 2.9, tug = sin(PI * clamp((u - 0.15) / 0.85)), sigh = sin(PI * clamp((u - 1.75) / 1.1)) * limp;
  return { ll: 13 * sin(beat) * row + 5 * limp + 2 * sin(t * 2.1) * limp, lr: -13 * sin(beat) * row + 5 * limp - 2 * sin(t * 2.1) * limp, kl: 12 * max(0, sin(beat)) * row, kr: 12 * max(0, -sin(beat)) * row, tail: 11 * sin(u * 9) * row + 9 * limp * sin(u * 1.9), up: 17 * tug - 7 * limp, sx: 1 - 0.03 * tug + 0.022 * sigh, sy: 1 + 0.05 * tug - 0.03 * limp + 0.02 * sigh, rot: 3.2 * sin(u * 12) * row };
}
let night = true;
new IntersectionObserver(([e]) => { night = e.isIntersecting; if (night) requestAnimationFrame(wriggle); }).observe($(".night"));
function wriggle(ms) {
  if (!night) return;
  const t = ms / 1000;
  for (const q of rumps) {
    const f = stuck(t - q.t0, q.each), p = t - q.push, g = t - q.gone, j = p > 0 && p < 1.2 ? exp(-p * 5) * sin(p * 24) : 0;
    let y = f.up + 26 * j, sx = f.sx + 0.1 * j, sy = f.sy - 0.13 * j, k = 1, o = 1;
    if (q.gone > 0 && g > 0) { // pushed through; a while later the next one has a go
      if (g < 0.3) { const b = g / 0.3; y += 150 * b * b; k = 1 - 0.5 * b; o = 1 - smooth(0.55, 1, b); }
      else if (g < 3.4) o = 0;
      else if (g < 4.3) { const b = smooth(3.4, 4.3, g); y -= 190 * (1 - b); o = smooth(3.4, 3.6, g); sy += 0.06 * sin(PI * b); } else q.gone = -9;
    }
    q.body.style.transform = `translateY(${(-y / 400) * 94}%) rotate(${f.rot}deg) scale(${sx * k}, ${sy * k})`; q.body.style.opacity = o; q.el.style.pointerEvents = o < 0.5 ? "none" : "";
    q.ll.style.transform = `translateY(${-f.kl / 4}%) rotate(${f.ll}deg)`; q.lr.style.transform = `translateY(${-f.kr / 4}%) rotate(${-f.lr}deg)`; q.t.style.transform = `rotate(${f.tail}deg)`;
  }
  if (!calm) requestAnimationFrame(wriggle);
}

/* ---- the page's colour goes from one part to the next; the header leaves on the way down ---- */
const parts = $$("[data-page]"), rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
let ticking = false, lastY = 0;
function paint() {
  ticking = false;
  const mid = innerHeight * 0.62; let a = parts[0], b = null, k = 0;
  for (let i = 0; i < parts.length; i++) { const r = parts[i].getBoundingClientRect(); if (r.top <= mid) { a = parts[i]; b = parts[i + 1] ?? null; if (b) k = smooth(-innerHeight * 0.32, innerHeight * 0.1, mid - b.getBoundingClientRect().top + 0); } }
  const c = rgb(a.dataset.page), d = b ? rgb(b.dataset.page) : c; document.body.style.backgroundColor = `rgb(${c.map((v, i) => Math.round(v + (d[i] - v) * k)).join(",")})`;
  const y = scrollY; $("header").toggleAttribute("data-away", y > innerHeight * 0.6 && y > lastY + 2); if (Math.abs(y - lastY) > 2) lastY = y;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true }); addEventListener("resize", paint); paint();
const come = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { e.target.dataset.in = ""; come.unobserve(e.target); } }, { threshold: 0.3 });
for (const el of $$(".words, .paws")) come.observe(el);
$$(".paws").forEach((box, k) => { for (let i = 0; i < 9; i++) { const p = document.createElement("i"), x = k % 2 ? 78 - i * 7 : 22 + i * 7; p.style.cssText = `--l:${x};--t:${8 + i * 9.5 + (i % 2 ? 9 : -5)};--r:${k % 2 ? -118 : 118}deg;--n:${i}`; box.append(p); } });

/* ---- the promise kept: five days with the fox ---- */
const vine = $(".vine"), foxy = $(".keep .foxy"), post = $(".post"), tell = $(".tell"), kids = Object.fromEntries($$("[data-kid]").map((el) => [el.dataset.kid, el]));
const COLORS = ["muscat", "kyoho", "concord"], AT = [[1190, 1800, 0.86], [1190, 1800, 0.86], [985, 1870, 0.94], [885, 1890, 0.97], [790, 1893, 1], [712, 1893, 1]];
for (let i = 0; i < 14; i++) { const s = document.createElement("i"); s.style.setProperty("--i", i); s.innerHTML = `<img class="e" src="story/grape-empty.webp" alt=""><img class="g" src="img/grape-${COLORS[(i * 2) % 3]}.webp" alt="">`; vine.append(s); }
const spots = $$("i", vine), pose = (p) => { for (const [k, el] of Object.entries(kids)) el.hidden = k !== p; };
function stand(n) { const [x, y, k] = AT[n]; foxy.style.setProperty("--fx", x); foxy.style.setProperty("--fy", y); foxy.style.setProperty("--fk", k); foxy.toggleAttribute("data-in", n < 2); }
stand(0);
const hop = (el, h, ms, turn = 0) => (calm ? null : el.animate([{ transform: "none" }, { transform: "scale(1.06, .92)", offset: 0.18 }, { transform: `translateY(-${h}%) rotate(${turn}deg) scale(.97, 1.05)`, offset: 0.52 }, { transform: "scale(1.05, .94)", offset: 0.84 }, { transform: "none" }], { duration: ms, easing: "ease-in-out" }));
const wait = (ms) => new Promise((go) => setTimeout(go, calm ? 0 : ms));
async function flyTo(i) {
  const a = post.getBoundingClientRect(), z = spots[i].getBoundingClientRect(), img = document.createElement("img"); img.src = $(".g", spots[i]).src; img.alt = ""; img.className = "fly"; document.body.append(img);
  const x0 = a.left + a.width / 2 - 23, y0 = a.top + a.height * 0.2 - 23, x1 = z.left + z.width / 2 - 23, y1 = z.top + z.height / 2 - 23;
  if (!calm) await img.animate([{ transform: `translate(${x0}px, ${y0}px) scale(.3)`, opacity: 0 }, { transform: `translate(${x0}px, ${y0 - 60}px) scale(1.15)`, opacity: 1, offset: 0.3 }, { transform: `translate(${x1}px, ${y1}px) scale(${z.width / 46})`, opacity: 1 }], { duration: 850, easing: "cubic-bezier(.4, 0, .3, 1)" }).finished;
  img.remove(); spots[i].dataset.on = "";
}
post.onclick = async () => {
  if (post.dataset.off !== undefined || day >= 5) return;
  post.dataset.off = ""; navigator.vibrate?.(10); post.style.rotate = "-5deg"; const n = ++day;
  await flyTo(n - 1); pose("cheer"); hop(kids.cheer, 5, 620); tell.textContent = T[lang].k[n];
  if (n === 1) { stand(2); hop($("img", foxy), 12, 700); await wait(900); stand(1); hop($("img", foxy), 16, 620); } else { await wait(420); stand(n); hop($("img", foxy), n === 5 ? 9 : 13, 760, n % 2 ? 3 : -3); }
  await wait(900); pose(n === 5 ? "share" : "stand"); post.style.rotate = "";
  if (n < 5) { delete post.dataset.off; return; }
  for (let i = 5; i < 14; i++) { await wait(130); spots[i].dataset.on = ""; } // and the days go on, to a full bunch
};
$$(".guests ul")[0].innerHTML = [...Array(15).keys(), ...Array(15).keys()].map((i) => `<li><img src="img/friend-${41 + i}.webp" alt="" loading="lazy"></li>`).join("");
