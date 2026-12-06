/* =========================================================
   הפלז'ון חוגג 50 בברלין | TZAHI'S 50TH | BERLIN 2027
   כל תוכן הטיול מרוכז באובייקט TRIP למטה.
   לעדכון שעה, מסעדה או פעילות - משנים רק כאן.

   status לכל פעילות:
     "confirmed"  = בתוכנית
     "tentative"  = הצעה - טרם נסגר
     "tbd"        = ייקבע בהמשך
   ========================================================= */

const TRIP = {
  title: "הפלז'ון חוגג 50 בברלין",
  shareText: "הפלז'ון חוגג 50 בברלין! 🎂🇩🇪 14-17 בינואר 2027 - כל המסלול, הטיסות והמפה:",
  // יציאה מקיבוץ מסילות - 14.1.2027 12:00 שעון ישראל (חורף, UTC+2)
  countdownTarget: "2027-01-14T12:00:00+02:00",

  flights: [
    {
      dir: "טיסת הלוך", date: "יום חמישי, 14.1.2027",
      airline: "EL AL", number: "LY2373",
      from: { code: "TLV", city: "Tel Aviv", time: "16:45" },
      to:   { code: "BER", city: "Berlin",   time: "20:15" },
      duration: "4 שעות ו-30 דקות"
    },
    {
      dir: "טיסת חזור", date: "יום ראשון, 17.1.2027",
      airline: "EL AL", number: "LY2374",
      from: { code: "BER", city: "Berlin",   time: "21:25" },
      to:   { code: "TLV", city: "Tel Aviv", time: "02:25", note: "יום שני, 18.1" },
      duration: "4 שעות"
    }
  ],

  hotel: {
    name: "Crowne Plaza Berlin City Centre Ku'damm",
    address: "Nürnberger Straße 65, Berlin, Germany",
    navQuery: "Crowne Plaza Berlin City Centre Ku'damm, Nürnberger Straße 65, Berlin",
    site: "https://www.ihg.com/crowneplaza/hotels/gb/en/berlin/bercc/hoteldetail",
    checkin: "14.1.2027", checkout: "17.1.2027", nights: 3,
    desc: "מלון במיקום מרכזי במערב ברלין, במרחק הליכה מרחוב הקניות Ku'damm, בית הכלבו KaDeWe, תחנת הרכבת Wittenbergplatz ואזור גן החיות.",
    nearby: ["kadewe", "wittenbergplatz", "tauentzien"]
  },

  /* ---------- מקומות ---------- */
  // img = שם קובץ ב-Wikimedia Commons. icon = אייקון גיבוי אם התמונה לא נטענת.
  places: {
    hotel:           { name: "Crowne Plaza Berlin City Centre", he: "המלון שלנו", lat: 52.5011, lng: 13.3395, icon: "🏨", q: "Crowne Plaza Berlin City Centre Ku'damm, Nürnberger Straße 65, Berlin", days: [1,2,3,4] },
    ber:             { name: "Berlin Brandenburg Airport (BER)", he: "שדה התעופה של ברלין", lat: 52.3667, lng: 13.5033, icon: "✈️", q: "Berlin Brandenburg Airport Terminal 1", days: [1,4],
                       img: "Berlin Brandenburg Airport Terminal 1.jpg", by: "Arne Müseler" },
    kudamm:          { name: "Kurfürstendamm - Ku'damm", he: "רחוב הקניות של מערב ברלין", lat: 52.5034, lng: 13.3320, icon: "🛍️", q: "Kurfürstendamm, Berlin", days: [2],
                       img: "Berlin-Kurfuerstendamm-134-Nr 30-2016-gje.jpg", by: "Gerd Eichmann" },
    tauentzien:      { name: "Tauentzienstraße", he: "ההמשך של מסלול הקניות", lat: 52.5022, lng: 13.3383, icon: "🛍️", q: "Tauentzienstraße, Berlin", days: [2],
                       img: "Tauentzienstraße mit KaDeWe-Eckgebäude.jpg" },
    kadewe:          { name: "KaDeWe", he: "בית הכלבו המפורסם של ברלין", lat: 52.5015, lng: 13.3410, icon: "🏬", q: "KaDeWe, Tauentzienstraße 21-24, Berlin", days: [2],
                       img: "Berlin, Schoeneberg, Tauentzienstrasse 21-24, KaDeWe.jpg", by: "Jörg Zägel" },
    wittenbergplatz: { name: "U-Bahnhof Wittenbergplatz", he: "תחנת הרכבת ליד KaDeWe", lat: 52.5019, lng: 13.3427, icon: "🚇", q: "U-Bahnhof Wittenbergplatz, Berlin", days: [2],
                       img: "Berlin, Schoeneberg, Wittenbergplatz, U-Bahnhof Wittenbergplatz.jpg", by: "Jörg Zägel" },
    mall:            { name: "Mall of Berlin", he: "קניון גדול ומקורה", lat: 52.5106, lng: 13.3812, icon: "🛒", q: "Mall of Berlin, Leipziger Platz 12, Berlin", days: [2],
                       img: "Leipziger Platz 12 Mall of Berlin.jpg", by: "Lukas Beck" },
    alex:            { name: "Alexanderplatz", he: "אחת הכיכרות המרכזיות של ברלין", lat: 52.5215, lng: 13.4120, icon: "🕰️", q: "Alexanderplatz, Berlin", days: [2],
                       img: "Berlin Alex.JPG", by: "Vwpolonia75" },
    primark:         { name: "Primark ZOOM", he: "פרימרק ליד Zoologischer Garten", lat: 52.5058, lng: 13.3324, icon: "👕", q: "Primark, Joachimsthaler Straße 3, Berlin", days: [2],
                       img: "Charlottenburg Joachimsthaler Straße.JPG" },
    reichstag:       { name: "Reichstag", he: "בניין הרייכסטאג והכיפה", lat: 52.5186, lng: 13.3762, icon: "🏛️", q: "Reichstagsgebäude, Platz der Republik 1, Berlin", days: [3],
                       img: "Reichstagsgebäude von Westen.jpg", by: "Jörg Braukmann" },
    brandenburg:     { name: "Brandenburger Tor", he: "שער ברנדנבורג", lat: 52.5163, lng: 13.3777, icon: "🏛️", q: "Brandenburger Tor, Berlin", days: [3],
                       img: "Brandenburger Tor abends.jpg", by: "Thomas Wolf, www.foto-tw.de" },
    memorial:        { name: "Denkmal für die ermordeten Juden Europas", he: "אנדרטת השואה", lat: 52.5139, lng: 13.3787, icon: "🕯️", q: "Denkmal für die ermordeten Juden Europas, Berlin", days: [3],
                       img: "Berlin Holocaust Mahnmal.jpg", by: "Klaus Brandstetter" },
    checkpoint:      { name: "Checkpoint Charlie", he: "צ'ק פוינט צ'רלי", lat: 52.5075, lng: 13.3904, icon: "🚧", q: "Checkpoint Charlie, Friedrichstraße 43-45, Berlin", days: [3],
                       img: "Checkpoint Charlie Berlin.jpg", by: "Adrian Purser" },
    gendarmenmarkt:  { name: "Gendarmenmarkt", he: "כיכר ז'נדרמנמרקט", lat: 52.5137, lng: 13.3926, icon: "⛪", q: "Gendarmenmarkt, Berlin", days: [3],
                       img: "Gendarmenmarkt Berlin-Mitte.jpg", by: "Lukas Beck" },
    hackeschermarkt: { name: "Hackescher Markt", he: "האקשר מרקט", lat: 52.5225, lng: 13.4024, icon: "☕", q: "Hackescher Markt, Berlin", days: [4],
                       img: "S-Bahnhof Hackescher Markt Berlin.jpg", by: "JoachimKohler-HB" },
    hoefe:           { name: "Hackesche Höfe", he: "חצרות האקשה", lat: 52.5243, lng: 13.4022, icon: "🏘️", q: "Hackesche Höfe, Rosenthaler Straße 40, Berlin", days: [4],
                       img: "Hackesche Höfe Berlin1.JPG", by: "Schlaier" },
    dom:             { name: "Berliner Dom", he: "קתדרלת ברלין", lat: 52.5191, lng: 13.4010, icon: "⛪", q: "Berliner Dom, Berlin", days: [4],
                       img: "Berlin, Mitte, Lustgarten, Dom.jpg", by: "Jörg Zägel" },
    museumsinsel:    { name: "Museumsinsel", he: "אי המוזיאונים", lat: 52.5208, lng: 13.3969, icon: "🖼️", q: "Museumsinsel, Berlin", days: [4],
                       img: "Museumsinsel Berlin.jpg", by: "Michael Fiedler" }
  },

  // תמונות נוספות (לא מקומות במפה)
  extraPhotos: {
    memorialSign: { img: "Gedenktafel Wittenbergplatz (Schön) Orte des Schreckens.jpg", by: "OTFW, Berlin",
                    caption: "שלט הזיכרון בכניסה לתחנה" },
    kadeweInside: { img: "KaDeWe Berlin innen 1.jpg", by: "Manfred Brückels", caption: "KaDeWe מבפנים" }
  },

  /* ---------- ימי הטיול ---------- */
  days: [
    {
      n: 1, date: "2027-01-14", weekday: "יום חמישי", dateLabel: "14.1.2027",
      title: "יוצאים לברלין!", photo: "ber", status: "confirmed",
      items: [
        { time: "12:00", title: "יציאה מקיבוץ מסילות לכיוון נתב\"ג", status: "confirmed" },
        { time: "16:45", title: "המראה בטיסת אל על", ltr: "LY2373", status: "confirmed", hl: true },
        { time: "20:15", title: "נחיתה בברלין", status: "confirmed", place: "ber",
          desc: "נוחתים בנמל התעופה Berlin Brandenburg. השעה היא שעון ברלין - שעה אחת אחורה משעון ישראל." },
        { title: "הסעה פרטית משדה התעופה למלון", status: "confirmed",
          ride: { type: "car", label: "🚐", lines: ["הסעה פרטית מ-BER ישירות למלון"] } },
        { title: "הגעה למלון Crowne Plaza Berlin City Centre", status: "confirmed", place: "hotel" },
        { title: "קבלת חדרים והתארגנות", status: "confirmed" },
        { title: "ערב מנוחה במלון", status: "confirmed" }
      ]
    },
    {
      n: 2, date: "2027-01-15", weekday: "יום שישי", dateLabel: "15.1.2027",
      title: "יום שופינג בברלין", photo: "tauentzien", status: "confirmed",
      items: [
        { title: "ארוחת בוקר במלון", status: "confirmed" },
        { title: "Kurfürstendamm ו-Tauentzienstraße", status: "confirmed", place: "kudamm",
          desc: "רחוב הקניות המפורסם של מערב ברלין, עם חנויות אופנה, מותגים בינלאומיים ובתי קפה.",
          extra: "מסלול הקניות ממשיך ברחוב Tauentzienstraße, שמחבר בין Ku'damm לבין KaDeWe.",
          also: ["tauentzien"],
          ride: { type: "walk", label: "🚶", lines: ["הליכה קצרה מהמלון"] } },
        { title: "KaDeWe", status: "confirmed", place: "kadewe",
          desc: "בית הכלבו המפורסם של ברלין, הכולל מגוון מותגי אופנה, מוצרי יוקרה ומחלקת מזון מרשימה בקומה השישית.",
          gallery: ["kadeweInside"], mission: true },
        { title: "Wittenbergplatz", status: "confirmed", place: "wittenbergplatz",
          desc: "תחנת הרכבת הסמוכה לבית הכלבו KaDeWe.",
          extra: "בכניסה המערבית לתחנה מוצב שלט זיכרון הנושא את שמות מחנות הריכוז וההשמדה.",
          gallery: ["memorialSign"] },
        { title: "Mall of Berlin", status: "confirmed", place: "mall",
          desc: "קניון גדול ומקורה עם מגוון חנויות, מסעדות ומתחם אוכל.",
          ride: { type: "u2", label: "U2", lines: [
            "תחנת מוצא: Wittenbergplatz",
            "קו הרכבת האדום U2, כיוון: Pankow",
            "6 תחנות",
            "ירידה בתחנת Anton-Wilhelm-Amo-Straße",
            "הליכה קצרה לקניון"
          ] } },
        { title: "Alexanderplatz", status: "confirmed", place: "alex",
          desc: "אחת הכיכרות המרכזיות והמפורסמות של ברלין.",
          extra: "מה יש שם: מגדל הטלוויזיה, השעון העולמי ומרכזי הקניות באזור.",
          ride: { type: "u2", label: "U2", lines: [
            "המשך בקו U2 לכיוון Pankow",
            "6 תחנות נוספות מהקניון",
            "12 תחנות בסך הכל מ-Wittenbergplatz"
          ] } },
        { title: "Primark ZOOM", status: "confirmed", place: "primark",
          desc: "Joachimsthaler Straße 3, Berlin",
          extra: "סניף נוסף של פרימרק נמצא גם באזור Alexanderplatz.",
          ride: { type: "u2", label: "U2", lines: [
            "חזרה בקו U2 לכיוון Ruhleben",
            "ירידה בתחנת Zoologischer Garten",
            "הליכה קצרה ל-Primark ZOOM"
          ] } },
        { title: "חזרה למלון, מנוחה והתארגנות", status: "confirmed" },
        { title: "ארוחת ערב", status: "tbd", note: "מסעדה: ייקבע בהמשך" }
      ]
    },
    {
      n: 3, date: "2027-01-16", weekday: "יום שבת", dateLabel: "16.1.2027",
      title: "חוגגים לצחי 50!", photo: "brandenburg", status: "tentative",
      notice: "התוכנית של היום הזה היא הצעה בלבד ועדיין לא נסגרה.",
      items: [
        { title: "ארוחת בוקר במלון", status: "tentative" },
        { title: "ביקור ברייכסטאג", status: "tentative", place: "reichstag",
          desc: "בניין הפרלמנט הגרמני, עם כיפת הזכוכית ומרפסת הגג.",
          extra: "הביקור בכיפה מחייב הרשמה מראש באתר הבונדסטאג.",
          link: { href: "https://www.bundestag.de/besuch/anmeldung", text: "להרשמה באתר הרשמי של הבונדסטאג" },
          ride: { type: "u2", label: "U2", lines: [
            "הצעה: מ-Wittenbergplatz בקו U2 לכיוון Pankow",
            "5 תחנות עד Potsdamer Platz",
            "משם הליכה לאזור הרייכסטאג ושער ברנדנבורג"
          ] } },
        { title: "שער ברנדנבורג", status: "tentative", place: "brandenburg",
          desc: "הסמל המפורסם של ברלין, במרחק הליכה מהרייכסטאג." },
        { title: "אנדרטת השואה", status: "tentative", place: "memorial",
          desc: "האנדרטה לזכר יהודי אירופה שנרצחו, ממש ליד שער ברנדנבורג." },
        { title: "צ'ק פוינט צ'רלי", status: "tentative", place: "checkpoint",
          desc: "מעבר הגבול המפורסם בין מזרח למערב ברלין בתקופת המלחמה הקרה." },
        { title: "ארוחת צהריים", status: "tbd", note: "המקום ייקבע בהמשך" },
        { title: "כיכר Gendarmenmarkt", status: "tentative", place: "gendarmenmarkt",
          desc: "אחת הכיכרות היפות בברלין, עם הכנסייה הגרמנית, הכנסייה הצרפתית ובית הקונצרטים." },
        { title: "חזרה למלון ומנוחה", status: "tentative" },
        { title: "ארוחת ערב חגיגית לכבוד יום ההולדת", status: "tbd", hl: true, birthday: true }
      ]
    },
    {
      n: 4, date: "2027-01-17", weekday: "יום ראשון", dateLabel: "17.1.2027",
      title: "עוד קצת ברלין לפני שחוזרים הביתה", photo: "dom", status: "mixed",
      notice: "סיור הבוקר בעיר הוא הצעה בלבד. הצ'ק אאוט, ההסעה והטיסה הם חלק מהתוכנית.",
      items: [
        { title: "ארוחת בוקר במלון", status: "confirmed" },
        { title: "אריזת מזוודות והתארגנות", status: "confirmed" },
        { time: "12:00", timePrefix: "עד", title: "צ'ק אאוט מהחדר של נאוה וצחי", status: "confirmed" },
        { title: "יציאה לסיור בעיר", status: "tentative",
          ride: { type: "sbahn", label: "S", lines: [
            "הצעה: מ-Zoologischer Garten ברכבת S-Bahn לכיוון מזרח",
            "ירידה בתחנת Hackescher Markt"
          ] } },
        { title: "Hackescher Markt", status: "tentative", place: "hackeschermarkt",
          desc: "אזור תוסס עם בתי קפה, מסעדות וחנויות סביב תחנת הרכבת ההיסטורית." },
        { title: "Hackesche Höfe", status: "tentative", place: "hoefe",
          desc: "מתחם של חצרות פנימיות מחוברות, עם חנויות קטנות, גלריות ובתי קפה." },
        { title: "Berlin Cathedral", status: "tentative", place: "dom",
          desc: "קתדרלת ברלין המרשימה, על גדת נהר השפרה." },
        { title: "Museum Island", status: "tentative", place: "museumsinsel",
          desc: "אי המוזיאונים, שבו מרוכזים כמה מהמוזיאונים החשובים בברלין." },
        { title: "חזרה למלון בשעות אחר הצהריים להתרעננות", status: "confirmed" },
        { time: "17:15", title: "הסעה לשדה התעופה", status: "tentative", note: "שעה משוערת" },
        { time: "21:25", title: "המראה בטיסת אל על", ltr: "LY2374", status: "confirmed", hl: true },
        { time: "02:25", title: "נחיתה בישראל", status: "confirmed", note: "יום שני, 18.1" },
        { title: "חזרה לקיבוץ", status: "confirmed" }
      ]
    }
  ],

  birthday: {
    heading: "50 YEARS - PERFECTLY ROASTED",
    lead: "50 שנה של איכות, ניסיון וצלייה מושלמת.",
    toast: "הערב מרימים כוסית לכבוד הפלז'ון!",
    restaurant: "תעודכן בהמשך",
    time: "תעודכן בהמשך"
  },

  u2: [
    { name: "Zoologischer Garten", he: "פרימרק", icon: "👕" },
    { gap: "תחנה אחת" },
    { name: "Wittenbergplatz", he: "המלון ו-KaDeWe", icon: "🏨" },
    { gap: "6 תחנות" },
    { name: "Anton-Wilhelm-Amo-Straße", he: "Mall of Berlin", icon: "🛒" },
    { gap: "6 תחנות" },
    { name: "Alexanderplatz", he: "כיכר אלכסנדרפלאץ", icon: "🕰️" }
  ],

  dayColors: { 1: "#EC792D", 2: "#801C16", 3: "#D5A13B", 4: "#292421" }
};

/* =========================================================
   Helpers
   ========================================================= */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const commonsFile = f => encodeURIComponent(f.replace(/ /g, "_"));
const imgUrl  = (f, w = 900) => `https://commons.wikimedia.org/wiki/Special:FilePath/${commonsFile(f)}?width=${w}`;
const fileUrl = f => `https://commons.wikimedia.org/wiki/File:${commonsFile(f)}`;
const navUrl  = q => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
const STATUS  = { confirmed: "בתוכנית", tentative: "הצעה - טרם נסגר", tbd: "ייקבע בהמשך" };
const badge   = s => s ? `<span class="badge ${s}">${STATUS[s]}</span>` : "";
// Wrap Latin-script runs so German names stay LTR inside Hebrew text
const LATIN_RUN = /[A-Za-zÀ-ÿß][A-Za-zÀ-ÿß0-9'.\- ]*[A-Za-zÀ-ÿß0-9]|[A-Za-zÀ-ÿß]/g;
const bidi = s => {
  const str = String(s ?? ""); let out = "", last = 0;
  str.replace(LATIN_RUN, (m, i) => { out += esc(str.slice(last, i)) + `<bdi dir="ltr">${esc(m)}</bdi>`; last = i + m.length; return m; });
  return out + esc(str.slice(last));
};

function photo(file, icon, alt, w = 900, cls = "") {
  if (!file) return `<span class="ph fallback ${cls}" data-icon="${icon || "📷"}" role="img" aria-label="${esc(alt)}"></span>`;
  return `<span class="ph ${cls}" data-icon="${icon || "📷"}"><img src="${imgUrl(file, w)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;
}
function wirePhotos(root = document) {
  $$(".ph img", root).forEach(img => {
    if (img.dataset.wired) return;
    img.dataset.wired = 1;
    const ok = () => img.classList.add("loaded");
    const bad = () => img.closest(".ph").classList.add("fallback");
    if (img.complete) { img.naturalWidth ? ok() : bad(); }
    img.addEventListener("load", ok);
    img.addEventListener("error", bad);
  });
}

/* =========================================================
   Countdown
   ========================================================= */
function initCountdown() {
  const target = new Date(TRIP.countdownTarget).getTime();
  const pad = n => String(n).padStart(2, "0");
  let timer;
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      $("#cdGrid").innerHTML = `<p class="cd-done">יצאנו לדרך! ברלין, הפלז'ון בדרך אלייך 🥂</p>`;
      $(".cd-note").hidden = true;
      return clearInterval(timer);
    }
    const s = Math.floor(diff / 1000);
    $("#cdD").textContent = Math.floor(s / 86400);
    $("#cdH").textContent = pad(Math.floor(s % 86400 / 3600));
    $("#cdM").textContent = pad(Math.floor(s % 3600 / 60));
    $("#cdS").textContent = pad(s % 60);
  };
  tick();
  timer = setInterval(tick, 1000);
}

/* =========================================================
   Flights
   ========================================================= */
function renderFlights() {
  $("#flightCards").innerHTML = TRIP.flights.map(f => `
    <article class="pass reveal" aria-label="${esc(f.dir)} ${esc(f.number)}">
      <div class="pass-main">
        <div class="pass-top"><span class="pass-dir">${esc(f.dir)}</span><span class="pass-date">${esc(f.date)}</span></div>
        <div class="pass-route">
          <div class="pass-pt">
            <span class="pass-code">${esc(f.from.code)}</span>
            <span class="pass-city">${esc(f.from.city)}</span>
            <span class="pass-time">${esc(f.from.time)}</span>
          </div>
          <div class="pass-plane"><span>${esc(f.duration)}</span><span class="line"></span></div>
          <div class="pass-pt to">
            <span class="pass-code">${esc(f.to.code)}</span>
            <span class="pass-city">${esc(f.to.city)}</span>
            <span class="pass-time">${esc(f.to.time)}</span>
          </div>
        </div>
        <div class="pass-meta">
          <div><span>יציאה</span><b>${esc(f.from.time)} <bdi dir="ltr">${esc(f.from.code)}</bdi></b></div>
          <div><span>נחיתה</span><b>${esc(f.to.time)} <bdi dir="ltr">${esc(f.to.code)}</bdi>${f.to.note ? ` · ${esc(f.to.note)}` : ""}</b></div>
          <div><span>משך הטיסה</span><b>${esc(f.duration)}</b></div>
        </div>
      </div>
      <div class="pass-stub" dir="ltr">
        <span class="al">${esc(f.airline)}</span>
        <span class="fn">${esc(f.number)}</span>
        <span class="bars" aria-hidden="true"></span>
      </div>
    </article>`).join("");
}

/* =========================================================
   Hotel
   ========================================================= */
function renderHotel() {
  const h = TRIP.hotel, P = TRIP.places;
  $("#hotelCard").innerHTML = `
    <div class="hotel-info">
      <h3 dir="ltr" style="text-align:right">${esc(h.name)}</h3>
      <p class="hotel-addr">📍 <bdi dir="ltr">${esc(h.address)}</bdi></p>
      <p class="hotel-desc">${bidi(h.desc)}</p>
      <div class="stay">
        <div><small>צ'ק אין</small><b>${esc(h.checkin)}</b></div>
        <div><small>צ'ק אאוט</small><b>${esc(h.checkout)}</b></div>
        <div><small>לילות</small><b>${h.nights}</b></div>
      </div>
      <div class="hotel-btns">
        <a class="btn" href="${navUrl(h.navQuery)}" target="_blank" rel="noopener">ניווט ב-Google Maps</a>
        <a class="btn ghost" href="${h.site}" target="_blank" rel="noopener">האתר הרשמי ותמונות המלון</a>
      </div>
    </div>
    <div class="hotel-side">
      <div id="hotelMap" class="hotel-map" aria-label="מפת המלון והסביבה"></div>
      <div class="near">
        <h4>מה יש ליד המלון</h4>
        <div class="near-grid">
          ${h.nearby.map(id => `<figure>${photo(P[id].img, P[id].icon, P[id].name, 500)}<figcaption><bdi dir="ltr">${esc(P[id].name)}</bdi></figcaption></figure>`).join("")}
        </div>
      </div>
    </div>`;
}

/* =========================================================
   Itinerary
   ========================================================= */
const MARZIPAN_SVG = `
<svg viewBox="0 0 80 80" aria-hidden="true">
  <ellipse cx="40" cy="66" rx="26" ry="5" fill="#E8D7B5"/>
  <path d="M14 46c0-14 12-24 26-24s26 10 26 24c0 8-6 14-26 14S14 54 14 46Z" fill="#F4D9A6"/>
  <path d="M14 46c0-14 12-24 26-24s26 10 26 24" fill="none" stroke="#D5A13B" stroke-width="2"/>
  <path d="M10 44c6-4 54-4 60 0l-2 6c-6-3-50-3-56 0Z" fill="#801C16"/>
  <path d="M34 44l6-8 6 8" fill="none" stroke="#D5A13B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="30" cy="33" r="1.6" fill="#E3B977"/><circle cx="50" cy="31" r="1.6" fill="#E3B977"/><circle cx="42" cy="27" r="1.4" fill="#E3B977"/>
  <path d="M58 16l3 6 6 1-5 4 2 6-6-3-5 3 1-6-4-4 6-1Z" fill="#EC792D" opacity=".9"/>
</svg>`;

function placeCard(it) {
  const p = TRIP.places[it.place];
  if (!p) return "";
  const gallery = (it.gallery || []).map(k => TRIP.extraPhotos[k]).filter(Boolean);
  return `
    <div class="place card">
      ${photo(p.img, p.icon, p.name)}
      <div class="place-body">
        <div class="place-name">${esc(p.name)}</div>
        <div class="place-he">${esc(p.he)}</div>
        ${it.desc ? `<p class="place-desc">${bidi(it.desc)}</p>` : ""}
        ${it.extra ? `<p class="place-extra">${bidi(it.extra)}</p>` : ""}
        ${gallery.length ? `<div class="place-gallery">${gallery.map(g => `<figure>${photo(g.img, "📷", g.caption, 500)}<figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>` : ""}
        ${it.link ? `<p class="place-extra"><a href="${it.link.href}" target="_blank" rel="noopener">${esc(it.link.text)} ↗</a></p>` : ""}
        <div class="place-actions">
          <a class="btn sm" href="${navUrl(p.q)}" target="_blank" rel="noopener">ניווט ב-Google Maps</a>
          <button class="btn ghost sm" type="button" data-show-on-map="${it.place}">הצגה במפה</button>
          ${(it.also || []).map(a => `<a class="btn ghost sm" href="${navUrl(TRIP.places[a].q)}" target="_blank" rel="noopener">ניווט ל-<bdi dir="ltr">${esc(TRIP.places[a].name)}</bdi></a>`).join("")}
        </div>
      </div>
    </div>`;
}

function rideBox(r) {
  return `<div class="ride">
    <span class="ride-badge ${r.type === "walk" ? "walk" : r.type === "sbahn" ? "sbahn" : r.type === "car" ? "car" : ""}">${esc(r.label)}</span>
    <ul>${r.lines.map(l => `<li>${bidi(l)}</li>`).join("")}</ul>
  </div>`;
}

function birthdayCard() {
  const b = TRIP.birthday;
  return `<div class="bday">
    <span class="sparkle" style="top:14px;left:18px">✦</span>
    <span class="sparkle" style="bottom:16px;right:22px">✦</span>
    <img src="assets/tzahi50-logo.webp" alt="Tzahi's 50th - 50 Years Perfectly Roasted" loading="lazy">
    <div>
      <h4>${esc(b.heading)}</h4>
      <p class="lead">${esc(b.lead)}</p>
      <p class="toast">${esc(b.toast)} 🥂</p>
      <dl>
        <dt>מסעדה:</dt><dd>${esc(b.restaurant)}</dd>
        <dt>שעה:</dt><dd>${esc(b.time)}</dd>
      </dl>
    </div>
  </div>`;
}

function renderDays() {
  const P = TRIP.places;
  $("#dayNav").innerHTML = TRIP.days.map(d =>
    `<a href="#day-${d.n}" data-day="${d.n}"><b>יום ${d.n}</b><small>${esc(d.weekday.replace("יום ", ""))} ${esc(d.dateLabel.slice(0, -5))}</small></a>`).join("");

  $("#days").innerHTML = TRIP.days.map(d => {
    const ph = P[d.photo];
    const dayBadge = d.status === "tentative" ? badge("tentative")
                   : d.status === "mixed" ? `${badge("confirmed")} ${badge("tentative")}`
                   : badge("confirmed");
    return `
    <article class="day card reveal" id="day-${d.n}">
      <button class="day-head" type="button" aria-expanded="false" aria-controls="day-body-${d.n}">
        ${photo(ph && ph.img, ph && ph.icon, d.title, 900, "day-photo")}
        <span class="day-hinfo">
          <span class="day-kicker"><span class="day-num">${d.n}</span>${esc(d.weekday)} | ${esc(d.dateLabel)}</span>
          <span class="day-title">${esc(d.title)}</span>
          <span>${dayBadge}</span>
        </span>
        <span class="day-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 15.5 5 8.5l1.4-1.4 5.6 5.6 5.6-5.6L19 8.5z"/></svg></span>
      </button>
      <div class="day-body" id="day-body-${d.n}">
        ${d.notice ? `<p class="day-notice"><span aria-hidden="true">ℹ️</span><span>${esc(d.notice)}</span></p>` : ""}
        <ol class="tl">
          ${d.items.map(it => `
            <li class="tl-item st-${it.status}${it.hl ? " hl" : ""}">
              <span class="tl-time${it.time ? "" : " empty"}">${it.time ? `${it.timePrefix ? `<small dir="rtl">${esc(it.timePrefix)} </small>` : ""}${esc(it.time)}` : "·"}</span>
              <div class="tl-content">
                <div class="tl-head">
                  <span class="tl-title">${bidi(it.title)}${it.ltr ? ` <bdi dir="ltr">${esc(it.ltr)}</bdi>` : ""}</span>
                  ${badge(it.status)}
                </div>
                ${it.note ? `<p class="tl-note">${bidi(it.note)}</p>` : ""}
                ${it.ride && !it.place ? rideBox(it.ride) : ""}
                ${it.place ? placeCard(it) : ""}
                ${it.ride && it.place ? rideBox(it.ride) : ""}
                ${it.mission ? `<div class="mission">${MARZIPAN_SVG}<div><h4>משימה משפחתית חשובה</h4><p>לא לשכוח לקנות מרציפן לאבי!</p></div></div>` : ""}
                ${it.birthday ? birthdayCard() : ""}
              </div>
            </li>`).join("")}
        </ol>
      </div>
    </article>`;
  }).join("");

  // accordion
  const setOpen = (day, open) => {
    day.classList.toggle("open", open);
    $(".day-head", day).setAttribute("aria-expanded", open);
  };
  $$(".day").forEach(day => $(".day-head", day).addEventListener("click", () => setOpen(day, !day.classList.contains("open"))));
  $("#expandAll").addEventListener("click", () => $$(".day").forEach(d => setOpen(d, true)));
  $("#collapseAll").addEventListener("click", () => $$(".day").forEach(d => setOpen(d, false)));

  // quick day navigation opens the target day
  $$("#dayNav a").forEach(a => a.addEventListener("click", () => {
    const day = $(`#day-${a.dataset.day}`);
    setOpen(day, true);
    $$("#dayNav a").forEach(x => x.classList.toggle("active", x === a));
  }));

  // Open the relevant day: today's day during the trip, otherwise day 1
  const todayBerlin = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Berlin" });
  const current = TRIP.days.find(d => d.date === todayBerlin) || TRIP.days[0];
  setOpen($(`#day-${current.n}`), true);

  // print: show everything
  window.addEventListener("beforeprint", () => $$(".day").forEach(d => d.classList.add("open")));
}

/* =========================================================
   Transport
   ========================================================= */
function renderTransport() {
  $("#transportBlock").innerHTML = `
    <div class="card u2-card reveal">
      <div class="u2-title"><span class="u2-logo">U2</span><div><b>הקו האדום</b><small>התחנות החשובות לנו</small></div></div>
      <div class="u2-line">
        ${TRIP.u2.map(s => s.gap
          ? `<div class="u2-gap"><span>↓ ${esc(s.gap)}</span></div>`
          : `<div class="u2-stop"><span class="ic" aria-hidden="true">${s.icon}</span><div><div class="nm">${esc(s.name)}</div><div class="ds">${bidi(s.he)}</div></div></div>`
        ).join("")}
      </div>
    </div>
    <div class="card dir-card reveal">
      <h3>באיזה כיוון לעלות?</h3>
      <div class="dir"><span class="arr" aria-hidden="true">↓</span><div>לכיוון <bdi dir="ltr">Alexanderplatz</bdi>: רכבת לכיוון <b>Pankow</b><small>ל-Mall of Berlin ול-Alexanderplatz</small></div></div>
      <div class="dir"><span class="arr" aria-hidden="true">↑</span><div>לכיוון <bdi dir="ltr">Zoologischer Garten</bdi>: רכבת לכיוון <b>Ruhleben</b><small>חזרה למלון ול-Primark ZOOM</small></div></div>
      <ul class="tips">
        <li>🔎 השם של התחנה האחרונה בקו מופיע על הרכבת ועל השלטים ברציף - זה הכיוון.</li>
        <li>🏨 התחנה הקרובה למלון: <bdi dir="ltr">Wittenbergplatz</bdi>.</li>
        <li>🎫 את הכרטיסים יש לתקף לפני העלייה לרכבת.</li>
      </ul>
      <a class="btn ghost sm" style="margin-top:14px" href="https://www.bvg.de/" target="_blank" rel="noopener">לאתר התחבורה הציבורית <bdi dir="ltr">BVG</bdi> ↗</a>
    </div>`;
}

/* =========================================================
   Maps (Leaflet + OpenStreetMap / CARTO light tiles)
   ========================================================= */
let tripMap, markers = {};
function tiles() {
  return L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    maxZoom: 19, subdomains: "abcd",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  });
}
function pinIcon(id, p) {
  const isHotel = id === "hotel";
  const color = isHotel ? "#fff" : TRIP.dayColors[p.days[0]];
  return L.divIcon({
    className: "",
    html: `<div class="pin${isHotel ? " hotel" : ""}" style="background:${color}"><span>${p.icon}</span></div>`,
    iconSize: isHotel ? [38, 38] : [30, 30],
    iconAnchor: isHotel ? [19, 38] : [15, 30],
    popupAnchor: [0, -30]
  });
}
function popupHtml(id, p) {
  const days = id === "hotel" ? "כל ימי הטיול" : p.days.map(n => `יום ${n}`).join(", ");
  return `<div class="pop-name">${esc(p.name)}</div><div class="pop-he">${esc(p.he)}</div><div class="pop-day">${days}</div>
          <a class="pop-btn" href="${navUrl(p.q)}" target="_blank" rel="noopener">ניווט ב-Google Maps</a>`;
}
function initMaps() {
  if (!window.L) { $("#tripMap").innerHTML = '<p style="padding:20px;text-align:center">המפה לא נטענה. אפשר להשתמש בכפתורי הניווט בכל מקום.</p>'; return; }
  const P = TRIP.places;

  // main map
  tripMap = L.map("tripMap", { scrollWheelZoom: false, tap: true }).setView([52.512, 13.37], 13);
  tiles().addTo(tripMap);
  Object.entries(P).forEach(([id, p]) => {
    markers[id] = L.marker([p.lat, p.lng], { icon: pinIcon(id, p), title: p.name, zIndexOffset: id === "hotel" ? 1000 : 0 })
      .bindPopup(popupHtml(id, p));
  });

  const filters = [{ k: "all", t: "כל המקומות" }, ...TRIP.days.map(d => ({ k: d.n, t: `יום ${d.n}`, c: TRIP.dayColors[d.n] }))];
  $("#mapFilters").innerHTML = filters.map(f =>
    `<button class="chip" type="button" data-f="${f.k}" aria-pressed="${f.k === "all"}">${f.c ? `<span class="dot" style="background:${f.c}"></span>` : ""}${f.t}</button>`).join("");
  $("#mapLegend").innerHTML = TRIP.days.map(d => `<span><i style="background:${TRIP.dayColors[d.n]}"></i>יום ${d.n}: ${esc(d.title)}</span>`).join("") + `<span>🏨 המלון</span>`;

  const applyFilter = k => {
    const visible = [];
    Object.entries(P).forEach(([id, p]) => {
      const show = k === "all" || p.days.includes(+k);
      if (show) { markers[id].addTo(tripMap); visible.push([id, p]); } else markers[id].remove();
    });
    // keep the airport out of the framing unless it is one of very few points
    const frame = visible.filter(([id]) => id !== "ber");
    const pts = (frame.length > 2 ? frame : visible).map(([, p]) => [p.lat, p.lng]);
    tripMap.fitBounds(pts, { padding: [36, 36], maxZoom: 15 });
    $$("#mapFilters .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.f === String(k)));
  };
  $("#mapFilters").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) applyFilter(c.dataset.f); });
  applyFilter("all");

  // "show on map" buttons in place cards
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-show-on-map]"); if (!b) return;
    const id = b.dataset.showOnMap, p = P[id];
    applyFilter("all");
    $("#map").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => { tripMap.setView([p.lat, p.lng], 16); markers[id].openPopup(); }, 500);
  });

  // hotel mini map
  const hm = L.map("hotelMap", { scrollWheelZoom: false, zoomControl: true }).setView([P.hotel.lat, P.hotel.lng], 15);
  tiles().addTo(hm);
  ["hotel", "kadewe", "wittenbergplatz", "tauentzien", "kudamm", "primark"].forEach(id =>
    L.marker([P[id].lat, P[id].lng], { icon: pinIcon(id, P[id]), title: P[id].name }).addTo(hm).bindPopup(popupHtml(id, P[id])));
  hm.fitBounds(["hotel", "kadewe", "kudamm", "primark"].map(id => [P[id].lat, P[id].lng]), { padding: [24, 24] });
  setTimeout(() => { tripMap.invalidateSize(); hm.invalidateSize(); }, 300);
}

/* =========================================================
   Credits
   ========================================================= */
function renderCredits() {
  const all = [...Object.values(TRIP.places), ...Object.values(TRIP.extraPhotos)].filter(p => p.img);
  const seen = new Set();
  $("#creditsList").innerHTML = all.filter(p => !seen.has(p.img) && seen.add(p.img)).map(p =>
    `<li><a href="${fileUrl(p.img)}" target="_blank" rel="noopener" dir="ltr">${esc(p.img)}</a>${p.by ? ` - <bdi dir="ltr">${esc(p.by)}</bdi>` : ""}</li>`).join("");
}

/* =========================================================
   UI: nav, share, print, scroll-to-top, reveal
   ========================================================= */
function initUI() {
  const links = $("#navLinks"), mb = $("#menuBtn");
  mb.addEventListener("click", () => { const o = links.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
  links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); mb.setAttribute("aria-expanded", false); } });

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-action]"); if (!a) return;
    if (a.dataset.action === "share") {
      const url = location.href.split("#")[0];
      window.open(`https://wa.me/?text=${encodeURIComponent(TRIP.shareText + " " + url)}`, "_blank", "noopener");
    }
    if (a.dataset.action === "print") {
      $$(".day").forEach(d => d.classList.add("open"));
      window.print();
    }
  });

  const top = $("#toTop");
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 700), { passive: true });

  // active nav link
  const navAs = $$("#navLinks a");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navAs.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));

  // reveal on scroll
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: .08 });
  $$(".reveal").forEach(el => rv.observe(el));
}

/* ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  renderFlights();
  renderHotel();
  renderDays();
  renderTransport();
  renderCredits();
  wirePhotos();
  initUI();
  initMaps();
});
