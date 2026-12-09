/* =====================================================================
   הפלז'ון חוגג 50 בברלין · קובץ הנתונים המרכזי
   ---------------------------------------------------------------------
   כאן מעדכנים מסעדות, שעות ופרטי סיורים. אין צורך לגעת בקבצים אחרים.
   • ערך null מוצג באתר כ"תעודכן בהמשך".
   • טקסט חופשי נכתב בין גרשיים: 'כך' או "כך".
   • אחרי עדכון: שמרו, העלו ל-GitHub, ורעננו את הדף.
   ===================================================================== */

window.TRIP = {

  /* ----- 1. עדכונים שוטפים (כאן משנים הכי הרבה) -------------------- */
  updates: {
    // ארוחת יום ההולדת · יום שישי 15.1
    fridayDinner: { restaurant: null, time: null, address: null, link: null },
    // הסיור הקולינרי עם אמיר · שבת 16.1
    tour: { startTime: null, meetingPoint: null },
    // ארוחת ערב משותפת · שבת 16.1
    saturdayDinner: { restaurant: null, time: null, address: null, link: null },
    // הסעות (שם החברה / שעת איסוף / טלפון)
    transferIn: { company: null, pickup: null, phone: null },
    transferOut: { company: null, pickup: null, phone: null }
  },

  /* ----- 2. פרטים כלליים ------------------------------------------- */
  meta: {
    title: "הפלז'ון חוגג 50 בברלין",
    shortTitle: "הפלז'ון 50",
    dates: '14-17 בינואר 2027',
    tagline: "ארבעה ימים, ארבעה מטיילים, עיר אחת ופלז'ון אחד שחוגג 50!",
    slogan: '50 YEARS - PERFECTLY ROASTED',
    travelers: 4,
    // תחילת הטיול לספירה לאחור: 14.1.2027 12:00 שעון ישראל (UTC+2)
    countdownTarget: '2027-01-14T12:00:00+02:00',
    // כתובת האתר ב-GitHub Pages (לשיתוף בוואטסאפ מתוך תצוגה מקדימה)
    siteUrl: 'https://avcohn.github.io/berlin50/'
  },

  /* ----- 3. קבצי המיתוג (מוצגים תמיד בשלמותם: לא לשנות, לא לחתוך) ---- */
  brand: {
    hero: 'assets/berlin-hero.webp',          // 1536x1024, התמונה המקורית
    heroSmall: 'assets/berlin-hero-960.webp', // אותה תמונה בגודל קטן יותר, לטלפונים
    logo: 'assets/birthday-logo.webp',        // 1312x1199, הלוגו המקורי
    logoSmall: 'assets/birthday-logo-400.webp'
  },

  /* ----- 4. תמונות (ויקישיתוף, רישיונות חופשיים · קרדיטים בעמוד "קרדיטים") */
  images: {
    brandenburg: {"cap": "שער ברנדנבורג בשעת ערב", "author": "Thomas Wolf, www.foto-tw.de", "license": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_abends.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/960px-Brandenburger_Tor_abends.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/1280px-Brandenburger_Tor_abends.jpg"},
    ber: {"cap": "טרמינל 1 בנמל התעופה BER בלילה", "author": "Arne Müseler", "license": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Berlin_Brandenburg_Airport_Terminal_1_at_night.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Berlin_Brandenburg_Airport_Terminal_1_at_night.jpg/960px-Berlin_Brandenburg_Airport_Terminal_1_at_night.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Berlin_Brandenburg_Airport_Terminal_1_at_night.jpg/1920px-Berlin_Brandenburg_Airport_Terminal_1_at_night.jpg"},
    kadewe: {"cap": "בית הכלבו KaDeWe בפינת Wittenbergplatz", "author": "Gunnar Klack", "license": null, "page": "https://commons.wikimedia.org/wiki/File:2025-07-31-KaDeWe.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/2025-07-31-KaDeWe.jpg/960px-2025-07-31-KaDeWe.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/2025-07-31-KaDeWe.jpg/1920px-2025-07-31-KaDeWe.jpg"},
    tauentzien: {"cap": "רחוב Tauentzienstraße במבט מ-KaDeWe", "author": "A.Savin, Wikipedia", "license": "Free Art License", "page": "https://commons.wikimedia.org/wiki/File:Tauentzienstr_from_KaDeWe.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Tauentzienstr_from_KaDeWe.jpg/960px-Tauentzienstr_from_KaDeWe.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Tauentzienstr_from_KaDeWe.jpg/1920px-Tauentzienstr_from_KaDeWe.jpg"},
    kudamm: {"cap": "Kurfürstendamm ליד Joachimsthaler Straße, ברקע כנסיית הזיכרון", "author": "Aazarus", "license": "CC BY-SA 2.0 DE", "page": "https://commons.wikimedia.org/wiki/File:Kurf%C3%BCrstendamm_2003.JPG", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Kurf%C3%BCrstendamm_2003.JPG/960px-Kurf%C3%BCrstendamm_2003.JPG", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Kurf%C3%BCrstendamm_2003.JPG/1920px-Kurf%C3%BCrstendamm_2003.JPG"},
    sign: {"cap": "שלט הזיכרון \"Orte des Schreckens\" בכניסה לתחנת Wittenbergplatz", "author": null, "license": null, "page": "https://commons.wikimedia.org/wiki/File:Gedenktafel_Wittenbergplatz_(Sch%C3%B6n)_Orte_des_Schreckens.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Gedenktafel_Wittenbergplatz_(Sch%C3%B6n)_Orte_des_Schreckens.jpg/960px-Gedenktafel_Wittenbergplatz_(Sch%C3%B6n)_Orte_des_Schreckens.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Gedenktafel_Wittenbergplatz_(Sch%C3%B6n)_Orte_des_Schreckens.jpg/1280px-Gedenktafel_Wittenbergplatz_(Sch%C3%B6n)_Orte_des_Schreckens.jpg"},
    signwide: {"cap": "שלט הזיכרון ליד תחנת Wittenbergplatz", "author": null, "license": null, "page": "https://commons.wikimedia.org/wiki/File:Holocaust_memorial_at_U-Bahnhof_Wittenbergplatz.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Holocaust_memorial_at_U-Bahnhof_Wittenbergplatz.jpg/960px-Holocaust_memorial_at_U-Bahnhof_Wittenbergplatz.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Holocaust_memorial_at_U-Bahnhof_Wittenbergplatz.jpg/1920px-Holocaust_memorial_at_U-Bahnhof_Wittenbergplatz.jpg"},
    wittenberg: {"cap": "כיכר Wittenbergplatz ובניין התחנה", "author": null, "license": null, "page": "https://commons.wikimedia.org/wiki/File:Wittenbergplatz,_Berlin_19-04-2025.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Wittenbergplatz,_Berlin_19-04-2025.jpg/960px-Wittenbergplatz,_Berlin_19-04-2025.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Wittenbergplatz,_Berlin_19-04-2025.jpg/1920px-Wittenbergplatz,_Berlin_19-04-2025.jpg"},
    mall: {"cap": "Mall of Berlin ב-Leipziger Platz", "author": "Lukas Beck", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Leipziger_Platz_12_Mall_of_Berlin.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Leipziger_Platz_12_Mall_of_Berlin.jpg/960px-Leipziger_Platz_12_Mall_of_Berlin.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Leipziger_Platz_12_Mall_of_Berlin.jpg/1920px-Leipziger_Platz_12_Mall_of_Berlin.jpg"},
    alex: {"cap": "Alexanderplatz והשעון העולמי", "author": null, "license": null, "page": "https://commons.wikimedia.org/wiki/File:Alexanderplatz_and_the_Urania_World_Clock.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Alexanderplatz_and_the_Urania_World_Clock.jpg/960px-Alexanderplatz_and_the_Urania_World_Clock.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Alexanderplatz_and_the_Urania_World_Clock.jpg/1920px-Alexanderplatz_and_the_Urania_World_Clock.jpg"},
    spree: {"cap": "נהר השפרה, הקתדרלה ומגדל הטלוויזיה", "author": "Klaus Bärwinkel", "license": null, "page": "https://commons.wikimedia.org/wiki/File:2019_Berlin_Fernsehturm_Spree_Dom.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/2019_Berlin_Fernsehturm_Spree_Dom.jpg/960px-2019_Berlin_Fernsehturm_Spree_Dom.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/2019_Berlin_Fernsehturm_Spree_Dom.jpg/1920px-2019_Berlin_Fernsehturm_Spree_Dom.jpg"},
    zoo: {"cap": "תחנת Zoologischer Garten", "author": "Ralf Roletschek", "license": null, "page": "https://commons.wikimedia.org/wiki/File:15-02-05-Berlin-Bahnhof-Zoo-RalfR-DSCF2051-04.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/15-02-05-Berlin-Bahnhof-Zoo-RalfR-DSCF2051-04.jpg/960px-15-02-05-Berlin-Bahnhof-Zoo-RalfR-DSCF2051-04.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/15-02-05-Berlin-Bahnhof-Zoo-RalfR-DSCF2051-04.jpg/1920px-15-02-05-Berlin-Bahnhof-Zoo-RalfR-DSCF2051-04.jpg"},
    reichstag: {"cap": "בניין הרייכסטאג מצד מערב", "author": "Norbert Nagel", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Bundestag_Berlin_Deutschland_Reichstagsgeb%C3%A4ude_-_04.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Bundestag_Berlin_Deutschland_Reichstagsgeb%C3%A4ude_-_04.jpg/960px-Bundestag_Berlin_Deutschland_Reichstagsgeb%C3%A4ude_-_04.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Bundestag_Berlin_Deutschland_Reichstagsgeb%C3%A4ude_-_04.jpg/1920px-Bundestag_Berlin_Deutschland_Reichstagsgeb%C3%A4ude_-_04.jpg"},
    holocaust: {"cap": "האנדרטה לזכר היהודים שנרצחו באירופה", "author": "N0TABENE", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Memorial_to_the_Murdered_Jews_of_Europe_Berlin_DSC_0800.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Memorial_to_the_Murdered_Jews_of_Europe_Berlin_DSC_0800.jpg/960px-Memorial_to_the_Murdered_Jews_of_Europe_Berlin_DSC_0800.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Memorial_to_the_Murdered_Jews_of_Europe_Berlin_DSC_0800.jpg/1920px-Memorial_to_the_Murdered_Jews_of_Europe_Berlin_DSC_0800.jpg"},
    cafe: {"cap": "החצרות של Hackesche Höfe במיטה", "author": "Schlaier", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Hackesche_H%C3%B6fe_Berlin1.JPG", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hackesche_H%C3%B6fe_Berlin1.JPG/960px-Hackesche_H%C3%B6fe_Berlin1.JPG", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hackesche_H%C3%B6fe_Berlin1.JPG/1920px-Hackesche_H%C3%B6fe_Berlin1.JPG"},
    currywurst: {"cap": "קארי-וורסט, קלאסיקה ברלינאית (תמונת אווירה)", "author": "Benreis", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Currywurst_Pommes.JPG", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Currywurst_Pommes.JPG/960px-Currywurst_Pommes.JPG", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Currywurst_Pommes.JPG/1920px-Currywurst_Pommes.JPG"},
    eberswalder: {"cap": "קו U2 העילי בתחנת Eberswalder Straße", "author": "Ingolf from Berlin", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Berlin_-_U-Bahnhof_Eberswalder_Stra%C3%9Fe_(9550974616).jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Berlin_-_U-Bahnhof_Eberswalder_Stra%C3%9Fe_(9550974616).jpg/960px-Berlin_-_U-Bahnhof_Eberswalder_Stra%C3%9Fe_(9550974616).jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Berlin_-_U-Bahnhof_Eberswalder_Stra%C3%9Fe_(9550974616).jpg/1920px-Berlin_-_U-Bahnhof_Eberswalder_Stra%C3%9Fe_(9550974616).jpg"},
    mauerpark: {"cap": "שוק הפשפשים במאואר-פארק", "author": "Ji-Elle", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Berlin-Mauerpark-Flohmarkt_(1).jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Berlin-Mauerpark-Flohmarkt_(1).jpg/960px-Berlin-Mauerpark-Flohmarkt_(1).jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Berlin-Mauerpark-Flohmarkt_(1).jpg/1920px-Berlin-Mauerpark-Flohmarkt_(1).jpg"},
    mauerpark2: {"cap": "דוכנים בשוק הפשפשים במאואר-פארק", "author": "Ji-Elle", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Berlin-Mauerpark-Flohmarkt_(2).jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Berlin-Mauerpark-Flohmarkt_(2).jpg/960px-Berlin-Mauerpark-Flohmarkt_(2).jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Berlin-Mauerpark-Flohmarkt_(2).jpg/1920px-Berlin-Mauerpark-Flohmarkt_(2).jpg"},
    arkona: {"cap": "שוק הפשפשים ב-Arkonaplatz", "author": "Andreas Praefcke", "license": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Berlin_Arkonaplatz_Flohmarkt.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Berlin_Arkonaplatz_Flohmarkt.jpg/960px-Berlin_Arkonaplatz_Flohmarkt.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Berlin_Arkonaplatz_Flohmarkt.jpg/1920px-Berlin_Arkonaplatz_Flohmarkt.jpg"},
    dom: {"cap": "הקתדרלה של ברלין מנהר השפרה", "author": "BrokenSphere", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Berliner_Dom_from_Spree_River_5.JPG", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Berliner_Dom_from_Spree_River_5.JPG/960px-Berliner_Dom_from_Spree_River_5.JPG", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Berliner_Dom_from_Spree_River_5.JPG/1920px-Berliner_Dom_from_Spree_River_5.JPG"},
    museumsinsel: {"cap": "Bode-Museum בקצה אי המוזיאונים, ומגדל הטלוויזיה ברקע", "author": "Thomas Wolf, www.foto-tw.de", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Berlin_Museumsinsel_Fernsehturm.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Berlin_Museumsinsel_Fernsehturm.jpg/960px-Berlin_Museumsinsel_Fernsehturm.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Berlin_Museumsinsel_Fernsehturm.jpg/1920px-Berlin_Museumsinsel_Fernsehturm.jpg"},
    humboldt: {"cap": "ארמון ברלין המשוחזר, Humboldt Forum", "author": "Asio otus", "license": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Berlin-BerlinerSchloss-3-Asio.JPG", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Berlin-BerlinerSchloss-3-Asio.JPG/960px-Berlin-BerlinerSchloss-3-Asio.JPG", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Berlin-BerlinerSchloss-3-Asio.JPG/1920px-Berlin-BerlinerSchloss-3-Asio.JPG"},
    lustgarten: {"cap": "Altes Museum במבט מהלוסטגרטן", "author": "Avda", "license": null, "page": "https://commons.wikimedia.org/wiki/File:Altes_Museum,_Berlin_2012.jpg", "m": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Altes_Museum,_Berlin_2012.jpg/960px-Altes_Museum,_Berlin_2012.jpg", "l": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Altes_Museum,_Berlin_2012.jpg/1920px-Altes_Museum,_Berlin_2012.jpg"}
  },

  /* ----- 5. טיסות --------------------------------------------------- */
  flights: [
    {
      id: 'out', label: 'טיסת הלוך', day: 'thu', date: 'יום חמישי, 14.1.2027',
      airline: 'אל על', number: 'LY2373',
      from: { code: 'TLV', city: 'תל אביב', time: '16:45' },
      to: { code: 'BER', city: 'ברלין', time: '20:15' },
      duration: '4 שעות ו-30 דקות'
    },
    {
      id: 'back', label: 'טיסת חזור', day: 'sun', date: 'יום ראשון, 17.1.2027',
      airline: 'אל על', number: 'LY2374',
      from: { code: 'BER', city: 'ברלין', time: '21:25' },
      to: { code: 'TLV', city: 'תל אביב', time: '02:25', note: 'יום שני, 18.1.2027' },
      duration: '4 שעות'
    }
  ],
  airlineLinks: {
    site: 'https://www.elal.com',
    checkin: 'https://www.elal.com/CheckIn/Home/New_Identification/c?language=heb'
  },

  /* ----- 6. המלון --------------------------------------------------- */
  hotel: {
    name: "Crowne Plaza Berlin City Centre Ku'damm",
    address: 'Nürnberger Straße 65, 10787 Berlin',
    phone: '+49 30 210070',
    checkin: { date: '14.1.2027', note: 'צ׳ק אין מ-15:00 (לפי אתר המלון)' },
    checkout: { date: '17.1.2027', note: 'צ׳ק אאוט עד 12:00 (לפי אתר המלון)' },
    nights: 3,
    url: 'https://www.ihg.com/crowneplaza/hotels/us/en/berlin/bercc/hoteldetail',
    text: "מלון במיקום מרכזי במערב ברלין, במרחק הליכה מרחוב הקניות Ku'damm, בית הכלבו KaDeWe, תחנת Wittenbergplatz ואזור גן החיות. יש בו בריכה מקורה, למי שמתחשק לשחות אחרי יום של שופינג.",
    stations: [
      { name: 'Wittenbergplatz', lines: ['U1', 'U2', 'U3'], place: 'wittenberg', note: 'התחנה הראשית שלנו, ממנה יוצא קו U2' },
      { name: 'Zoologischer Garten', lines: ['U2', 'U9', 'S3', 'S5', 'S7', 'S9'], place: 'zoo', note: 'תחנה מרכזית של U-Bahn ו-S-Bahn, ליד Primark ZOOM' },
      { name: 'Augsburger Straße', lines: ['U3'], note: 'נמצאת מתחת ל-Nürnberger Straße, הרחוב של המלון' }
    ]
  },

  /* ----- 7. מקומות (מיקומים מאומתים) -------------------------------
     day: thu / fri / sat / sun / hotel · nav: כתובת לניווט בגוגל מפות */
  places: {
    hotel: {
      name: "Crowne Plaza Berlin City Centre Ku'damm", he: 'המלון שלנו', day: 'hotel', icon: 'hotel',
      lat: 52.50398, lng: 13.34037, img: 'tauentzien',
      text: "הבית שלנו לשלושה לילות, בין Ku'damm ל-KaDeWe.",
      nav: "Crowne Plaza Berlin City Centre Ku'damm, Nürnberger Straße 65, 10787 Berlin",
      url: 'https://www.ihg.com/crowneplaza/hotels/us/en/berlin/bercc/hoteldetail'
    },
    ber: {
      name: 'Flughafen BER · Terminal 1', he: 'נמל התעופה של ברלין', day: 'thu', icon: 'plane-landing',
      lat: 52.363167, lng: 13.511105, img: 'ber',
      text: 'כאן נוחתים ביום חמישי בערב, ומכאן ממריאים חזרה ביום ראשון.',
      nav: 'Flughafen Berlin Brandenburg BER Terminal 1', url: 'https://ber.berlin-airport.de'
    },
    kudamm: {
      name: "Kurfürstendamm · Tauentzienstraße", he: "רחוב הקניות Ku'damm", day: 'fri', icon: 'shopping-bag',
      lat: 52.505, lng: 13.335, img: 'kudamm',
      text: 'הצומת של שני רחובות הקניות, ליד כנסיית הזיכרון שבכיכר Breitscheidplatz.',
      nav: 'Kaiser-Wilhelm-Gedächtniskirche, Breitscheidplatz, Berlin'
    },
    kadewe: {
      name: 'KaDeWe', he: 'בית הכלבו המפורסם', day: 'fri', icon: 'store',
      lat: 52.501667, lng: 13.341111, img: 'kadewe',
      text: 'אופנה, יוקרה, וקומת המעדנים המפורסמת בקומה השישית.',
      nav: 'KaDeWe, Tauentzienstraße 21-24, 10789 Berlin', url: 'https://www.kadewe.de'
    },
    wittenberg: {
      name: 'U-Bahnhof Wittenbergplatz', he: 'התחנה ושלט הזיכרון', day: 'fri', icon: 'train-front',
      lat: 52.50194, lng: 13.34306, img: 'sign',
      text: 'התחנה הקרובה למלון. בכניסה המערבית מוצב שלט הזיכרון.',
      nav: 'U-Bahnhof Wittenbergplatz, Berlin'
    },
    mall: {
      name: 'Mall of Berlin', he: 'קניון ענק ליד Potsdamer Platz', day: 'fri', icon: 'shopping-bag',
      lat: 52.51, lng: 13.3798, img: 'mall',
      text: 'קניון מקורה עם מאות חנויות ומתחם אוכל גדול.',
      nav: 'Mall of Berlin, Leipziger Platz 12, 10117 Berlin', url: 'https://www.mallofberlin.de'
    },
    alex: {
      name: 'Alexanderplatz', he: 'הכיכר של מזרח ברלין', day: 'fri', icon: 'landmark',
      lat: 52.5217, lng: 13.4136, img: 'alex',
      text: 'השעון העולמי, מגדל הטלוויזיה ומרכזי קניות.',
      nav: 'Alexanderplatz, Berlin'
    },
    tvtower: {
      name: 'Berliner Fernsehturm', he: 'מגדל הטלוויזיה', day: 'fri', icon: 'landmark',
      lat: 52.52083, lng: 13.40944, img: 'spree',
      text: 'המבנה הגבוה בגרמניה, 368 מטר, שנחנך ב-1969.',
      nav: 'Berliner Fernsehturm, Panoramastraße 1A, Berlin', url: 'https://tv-turm.de'
    },
    zoo: {
      name: 'Zoologischer Garten · Primark ZOOM', he: 'פרימרק ליד תחנת Zoo', day: 'fri', icon: 'shopping-bag',
      lat: 52.50722, lng: 13.3325, img: 'zoo',
      text: 'יורדים בתחנת Zoologischer Garten והולכים ל-Primark ZOOM.',
      nav: 'Primark Berlin ZOOM, Joachimsthaler Straße 3, 10623 Berlin'
    },
    eberswalder: {
      name: 'U-Bahnhof Eberswalder Straße', he: 'תחנת Eberswalder Straße', day: 'sat', icon: 'train-front',
      lat: 52.541875, lng: 13.412193, img: 'eberswalder',
      text: 'לפי אתר הסיור, זו נקודת המפגש הקבועה של הסיורים הקבוצתיים. ביום ראשון יורדים כאן גם בדרך למאואר-פארק.',
      nav: 'U-Bahnhof Eberswalder Straße, Berlin'
    },
    brandenburg: {
      name: 'Brandenburger Tor', he: 'שער ברנדנבורג', day: 'sat', icon: 'landmark',
      lat: 52.5163, lng: 13.3777, img: 'brandenburg',
      text: 'הסמל של ברלין, שנבנה בסוף המאה ה-18.',
      nav: 'Brandenburger Tor, Pariser Platz, Berlin'
    },
    reichstag: {
      name: 'Reichstagsgebäude', he: 'הרייכסטאג', day: 'sat', icon: 'landmark',
      lat: 52.51861, lng: 13.37611, img: 'reichstag',
      text: 'בית הפרלמנט הגרמני וכיפת הזכוכית שעל גגו.',
      nav: 'Reichstagsgebäude, Platz der Republik 1, Berlin', url: 'https://www.bundestag.de'
    },
    holocaust: {
      name: 'Denkmal für die ermordeten Juden Europas', he: 'אנדרטת השואה', day: 'sat', icon: 'flag',
      lat: 52.51389, lng: 13.37861, img: 'holocaust',
      text: 'שדה של 2,711 עמודי בטון, דקות הליכה משער ברנדנבורג.',
      nav: 'Denkmal für die ermordeten Juden Europas, Cora-Berliner-Straße 1, Berlin', url: 'https://www.stiftung-denkmal.de'
    },
    mauerpark: {
      name: 'Flohmarkt im Mauerpark', he: 'שוק הפשפשים במאואר-פארק', day: 'sun', icon: 'store',
      lat: 52.54361, lng: 13.40333, img: 'mauerpark',
      text: 'שוק הפשפשים המפורסם של ברלין, בצד המערבי של הפארק.',
      nav: 'Flohmarkt im Mauerpark, Bernauer Straße 63-64, 13355 Berlin',
      url: 'https://www.berlin.de/special/shopping/flohmaerkte/1998222-1724959-flohmarkt-am-mauerpark.html'
    },
    arkona: {
      name: 'Flohmarkt am Arkonaplatz', he: 'שוק הפשפשים בארקונהפלאץ', day: 'sun', icon: 'store',
      lat: 52.5368, lng: 13.4019, img: 'arkona',
      text: 'שוק קטן ואינטימי עם פריטי אספנות ונוסטלגיה.',
      nav: 'Arkonaplatz 1, 10435 Berlin',
      url: 'https://www.berlin.de/en/shopping/markets-and-flea-markets/1998213-2983302-flea-market-at-arkonaplatz.en.html'
    },
    spree: {
      name: 'Spree · Bode-Museum', he: 'נהר השפרה בקצה האי', day: 'sun', icon: 'waves',
      lat: 52.52241, lng: 13.39265, img: 'museumsinsel',
      text: 'הקצה הצפוני של אי המוזיאונים, במקום שבו השפרה מתפצלת.',
      nav: 'Bode-Museum, Am Kupfergraben, Berlin'
    },
    museumsinsel: {
      name: 'Museumsinsel', he: 'אי המוזיאונים', day: 'sun', icon: 'landmark',
      lat: 52.52139, lng: 13.39556, img: 'museumsinsel',
      text: 'חמישה מוזיאונים היסטוריים על אי אחד, אתר מורשת עולמית.',
      nav: 'Museumsinsel, Berlin', url: 'https://www.smb.museum'
    },
    lustgarten: {
      name: 'Lustgarten', he: 'הלוסטגרטן', day: 'sun', icon: 'trees',
      lat: 52.51861, lng: 13.39972, img: 'lustgarten',
      text: 'הגן והכיכר שבין Altes Museum לקתדרלה.',
      nav: 'Lustgarten, Berlin'
    },
    dom: {
      name: 'Berliner Dom', he: 'הקתדרלה של ברלין', day: 'sun', icon: 'church',
      lat: 52.51917, lng: 13.40111, img: 'dom',
      text: 'הכיפה הגדולה על גדת השפרה, שנחנכה ב-1905.',
      nav: 'Berliner Dom, Am Lustgarten, Berlin', url: 'https://www.berlinerdom.de'
    },
    humboldt: {
      name: 'Humboldt Forum', he: 'ארמון ברלין המשוחזר', day: 'sun', icon: 'castle',
      lat: 52.5175, lng: 13.40278, img: 'humboldt',
      text: 'הארמון ששוחזר ונפתח לקהל ב-2021, היום מרכז תרבות ומוזיאונים.',
      nav: 'Humboldt Forum, Schloßplatz, Berlin', url: 'https://www.humboldtforum.org'
    }
  },

  /* קווי הליכה/נסיעה במפה (סדר המקומות) */
  routes: [
    { day: 'thu', kind: 'drive', label: 'הסעה פרטית מהשדה למלון', stops: ['ber', 'hotel'] },
    { day: 'fri', kind: 'walk', label: "בוקר של שופינג: Ku'damm, Tauentzienstraße ו-KaDeWe", stops: ['hotel', 'kudamm', 'kadewe', 'wittenberg'] },
    { day: 'fri', kind: 'walk', label: 'הליכה חזרה מ-Zoo למלון', stops: ['zoo', 'hotel'] },
    { day: 'sat', kind: 'walk', label: 'הצעה לאחר הצהריים: שער ברנדנבורג, הרייכסטאג והאנדרטה', stops: ['reichstag', 'brandenburg', 'holocaust'] },
    { day: 'sun', kind: 'walk', label: 'מהתחנה לשווקים', stops: ['eberswalder', 'mauerpark', 'arkona'] },
    { day: 'sun', kind: 'walk', label: 'סיור הליכה באי המוזיאונים', stops: ['spree', 'museumsinsel', 'lustgarten', 'dom', 'humboldt'] }
  ],

  /* ----- 8. קו U2 (לפי BVG: סדר התחנות וזמני נסיעה ממוצעים מ-Pankow) */
  u2: {
    color: '#DA291C',
    east: 'Pankow',
    west: 'Ruhleben',
    // [שם התחנה, דקות מ-Pankow לפי BVG]
    stations: [
      ['Zoologischer Garten', 33], ['Wittenbergplatz', 30], ['Nollendorfplatz', 29], ['Bülowstraße', 27],
      ['Gleisdreieck', 25], ['Mendelssohn-Bartholdy-Park', 24], ['Potsdamer Platz', 22],
      ['Anton-Wilhelm-Amo-Straße', 21], ['Stadtmitte', 20], ['Hausvogteiplatz', 18], ['Spittelmarkt', 16],
      ['Märkisches Museum', 14], ['Klosterstraße', 13], ['Alexanderplatz', 11], ['Rosa-Luxemburg-Platz', 9],
      ['Senefelderplatz', 7], ['Eberswalder Straße', 5], ['Schönhauser Allee', 3], ['Vinetastraße', 1], ['Pankow', 0]
    ],
    key: {
      'Zoologischer Garten': { label: 'פרימרק', icon: 'shopping-bag', places: ['zoo', 'kudamm'], text: "יורדים כאן ל-Primark ZOOM (Joachimsthaler Straße 3). קרוב גם ל-Ku'damm ולכנסיית הזיכרון. מכאן אפשר לחזור למלון ברגל." },
      'Wittenbergplatz': { label: 'המלון ו-KaDeWe', icon: 'hotel', places: ['hotel', 'kadewe', 'wittenberg'], text: 'תחנת הבית שלנו: כמה דקות הליכה מהמלון, צמודה ל-KaDeWe. בכניסה המערבית שלט הזיכרון.' },
      'Anton-Wilhelm-Amo-Straße': { label: 'Mall of Berlin', icon: 'shopping-bag', places: ['mall'], text: 'עד אוגוסט 2025 נקראה התחנה Mohrenstraße, ובשלטים ישנים עוד אפשר לראות את השם הקודם. הכניסה הראשית לקניון ממש מול התחנה.' },
      'Alexanderplatz': { label: 'כיכר אלכסנדרפלאץ', icon: 'landmark', places: ['alex', 'tvtower'], text: 'השעון העולמי, מגדל הטלוויזיה, מרכזי קניות וסניף נוסף של Primark (Alexanderplatz 5-7).' },
      'Eberswalder Straße': { label: 'אזור Mauerpark', icon: 'store', places: ['mauerpark', 'arkona', 'eberswalder'], text: 'כאן הרכבת יוצאת מהמנהרה ונוסעת על גשר. מכאן הולכים למאואר-פארק ול-Arkonaplatz, ולפי אתר הסיור זו גם נקודת המפגש של הסיור הקולינרי.' }
    },
    links: [
      { label: 'מפות הרשת הרשמיות של BVG', url: 'https://www.bvg.de/de/Fahrinfo/Downloads/BVG-Liniennetz', icon: 'map' },
      { label: 'מתכנן הנסיעות של BVG', url: 'https://www.bvg.de/de/verbindungen/verbindungssuche', icon: 'route' },
      { label: 'עמוד קו U2 באתר BVG', url: 'https://www.bvg.de/de/verbindungen/linienuebersicht/u2', icon: 'train-front' },
      { label: 'שיבושים ועבודות בקווים', url: 'https://www.bvg.de/de/verbindungen/stoerungsmeldungen', icon: 'triangle-alert' }
    ]
  },

  /* ----- 9. הסיור הקולינרי (מידע מאומת מאתר הסיור) ------------------ */
  tour: {
    url: 'https://www.amirinberlin.com/culinary-tour',
    meetingMap: 'https://maps.app.goo.gl/6SMaRBrda2zU5BDV9',
    facts: [
      { icon: 'star', text: 'המדריך: אמיר, מדריך ישראלי שחי בברלין ומדריך בה מאז 2013' },
      { icon: 'clock', text: 'משך הסיור: כ-4 שעות, רובו ברגל, לפעמים עם קטע קצר בתחבורה ציבורית' },
      { icon: 'utensils', text: '6 תחנות אוכל לאורך הסיור' },
      { icon: 'globe', text: 'הסיורים הקבוצתיים מודרכים בעברית' },
      { icon: 'map-pin', text: 'הסיור מסתיים באזור Mitte, ליד תחבורה ציבורית' },
      { icon: 'info', text: 'יש תחליפים צמחוניים. לפי האתר, הסיור לא מתאים לטבעונים, לשומרי כשרות ולרגישים ללקטוז או לגלוטן' }
    ],
    schedule: 'לפי האתר, הסיורים הקבוצתיים יוצאים בימי חמישי ושבת ב-12:00 מהכניסה לתחנת Eberswalder Straße (קו U2 לכיוון Pankow).'
  },

  /* ----- 10. מסלול הטיול ------------------------------------------- */
  days: [
    {
      id: 'thu', date: '2027-01-14', dow: 'חמישי', dateLabel: '14.1.2027',
      card: 'חמישי - יוצאים לדרך', title: 'יוצאים לברלין!',
      summary: 'מהקיבוץ לנתב"ג, טיסת ערב לברלין והתמקמות במלון.',
      color: '#2E6FB0', cover: 'ber',
      gallery: ['ber', 'brandenburg', 'tauentzien'],
      activities: [
        { id: 'thu-depart', time: '12:00', icon: 'car', title: 'יציאה מקיבוץ מסילות לכיוון נתב"ג', text: 'דרכונים בתיק, מזוודות בבגאז׳, מצב רוח חגיגי. יאללה, יוצאים.' },
        { id: 'thu-flight', time: '16:45', icon: 'plane-takeoff', title: 'המראה בטיסת אל על LY2373', text: 'טיסה ישירה מנתב"ג לברלין, כ-4.5 שעות.', links: [{ label: 'לכרטיס הטיסה', hash: 'flights', icon: 'ticket' }] },
        { id: 'thu-land', time: '20:15', icon: 'plane-landing', title: 'נחיתה בברלין', place: 'ber', imgs: ['ber'], text: 'נחיתה בנמל התעופה BER, לפי שעון ברלין. בינואר ברלין מאחרת בשעה אחת אחרי ישראל, אז מכוונים שעונים.' },
        { id: 'thu-transfer', icon: 'car', title: 'הסעה פרטית משדה התעופה למלון', text: 'כ-25 ק"מ מהשדה למלון. לפי אתר המלון הנסיעה אורכת כ-40 עד 60 דקות.', update: 'transferIn' },
        { id: 'thu-hotel', icon: 'hotel', title: 'הגעה למלון Crowne Plaza Berlin City Centre', place: 'hotel', text: "Nürnberger Straße 65, בין Ku'damm ל-KaDeWe.", links: [{ label: 'פרטי המלון', hash: 'hotel', icon: 'hotel' }] },
        { id: 'thu-rooms', icon: 'bed-double', title: 'קבלת חדרים והתארגנות', text: 'לפי אתר המלון, הצ׳ק אין מתחיל ב-15:00, כך שבשעה שנגיע החדרים כבר יחכו.' },
        { id: 'thu-rest', icon: 'moon', title: 'ערב מנוחה במלון', text: 'בלי תוכניות ובלי לחץ. הערב רק נחים, ומחר מתחילים ברצינות.' }
      ],
      note: 'הערב הראשון מוקדש למנוחה בלבד. לא מתוכננות פעילויות נוספות.'
    },
    {
      id: 'fri', date: '2027-01-15', dow: 'שישי', dateLabel: '15.1.2027',
      card: 'שישי - שופינג וחגיגות', title: 'שופינג ביום, חוגגים בלילה!',
      summary: "Ku'damm, KaDeWe, קניונים ופרימרק. ובערב: ארוחת יום ההולדת.",
      color: '#801C16', cover: 'kadewe',
      activities: [
        { id: 'fri-breakfast', icon: 'coffee', title: 'ארוחת בוקר במלון', text: 'אוכלים טוב, כי לפנינו יום ארוך של הליכה ושקיות.' },
        { id: 'fri-kudamm', icon: 'shopping-bag', title: 'רחוב Kurfürstendamm ורחוב Tauentzienstraße', place: 'kudamm', imgs: ['kudamm', 'tauentzien'], text: "Ku'damm הוא רחוב הקניות המפורסם של מערב ברלין, שדרה רחבה באורך כ-3.5 ק\"מ עם בתי אופנה, מותגים בינלאומיים ובתי קפה. מכנסיית הזיכרון שבכיכר Breitscheidplatz ממשיך מזרחה רחוב Tauentzienstraße, עם חנויות רשת גדולות, עד KaDeWe ו-Wittenbergplatz.", walkFrom: 'hotel' },
        { id: 'fri-kadewe', icon: 'store', title: 'בית הכלבו KaDeWe', place: 'kadewe', imgs: ['kadewe'], text: 'בית הכלבו המפורסם של ברלין נפתח ב-1907 ומשתרע על יותר מ-60,000 מ"ר של אופנה, מותגי יוקרה ועיצוב. גולת הכותרת: קומת המעדנים (Feinschmecker-Etage) בקומה השישית, שפועלת מאז 1956, עם דלפקים שאפשר לטעום בהם במקום.', facts: ['ביום שישי פתוח 10:00–21:00 (לפי berlin.de)', 'Tauentzienstraße 21-24'] },
        { id: 'fri-marzipan', kind: 'mission', icon: 'gift', title: 'משימה משפחתית חשובה ביותר', text: 'לא לשכוח לקנות מרציפן לאבי!' },
        { id: 'fri-wittenberg', kind: 'memorial', icon: 'flag', title: 'תחנת Wittenbergplatz ושלט הזיכרון', place: 'wittenberg', imgs: ['sign', 'signwide', 'wittenberg'], text: 'תחנת הרכבת הסמוכה ל-KaDeWe, במבנה שתכנן האדריכל Alfred Grenander ב-1911–1913. מול הכניסה המערבית מוצב שלט זיכרון גבוה שעוצב כמו שלט רחוב: לוחות שחורים ועליהם, באותיות צהובות, שמות של מחנות ריכוז והשמדה. בראש השלט כתוב:', quoteDe: 'Orte des Schreckens, die wir niemals vergessen dürfen', quoteHe: 'מקומות האימה שאסור לנו לשכוח לעולם', text2: 'השלט הוצב ב-1967 ביוזמת הליגה לזכויות האדם ומועצת הרובע, כדי לעצור לרגע את שגרת היום. שמו של המחנה Trostenez נוסף מאוחר יותר, בעקבות יוזמה מ-1986.', note: 'כדאי לעצור כאן לרגע של שקט לפני שממשיכים.' },
        { id: 'fri-mall', icon: 'shopping-bag', title: 'קניון Mall of Berlin', place: 'mall', imgs: ['mall'], u2: ['Wittenbergplatz', 'Anton-Wilhelm-Amo-Straße'], text: 'קניון גדול ומקורה ב-Leipziger Platz, שנפתח ב-2014, עם כ-300 חנויות אופנה ומסעדות ומתחם אוכל גדול. הכניסה הראשית ממש מול יציאת התחנה.', facts: ['פתוח בימים ב׳–שבת 10:00–20:00 (לפי berlin.de)', 'התחנה Anton-Wilhelm-Amo-Straße נקראה עד 2025 Mohrenstraße'], steps: ['תחנת מוצא: Wittenbergplatz', 'קו הרכבת האדום U2', 'כיוון Pankow', 'ירידה בתחנת Anton-Wilhelm-Amo-Straße', 'הליכה קצרה לקניון'] },
        { id: 'fri-alex', icon: 'landmark', title: 'Alexanderplatz', place: 'alex', imgs: ['alex', 'spree'], u2: ['Anton-Wilhelm-Amo-Straße', 'Alexanderplatz'], text: 'הכיכר הגדולה של מזרח ברלין. בלב הכיכר עומד השעון העולמי (Weltzeituhr) מ-1969, שמראה את השעה בערים ברחבי העולם. מעליו מתנשא מגדל הטלוויזיה, 368 מטר, שנחנך באותה שנה. מסביב מרכזי קניות וסניף נוסף של Primark.', facts: ['ממשיכים באותו קו U2, כיוון Pankow'] },
        { id: 'fri-primark', icon: 'shopping-bag', title: 'Primark', place: 'zoo', imgs: ['zoo'], u2: ['Alexanderplatz', 'Zoologischer Garten'], text: 'חוזרים מערבה באותו קו ויורדים בתחנת Zoologischer Garten, משם הליכה קצרה לחנות Primark בבניין ZOOM.', facts: ['כתובת: Joachimsthaler Straße 3', 'יש גם סניף נוסף ב-Alexanderplatz (Alexanderplatz 5-7), למי שכבר שם'] },
        { id: 'fri-back', icon: 'hotel', title: 'חזרה למלון', place: 'hotel', walkFrom: 'zoo', text: 'מנוחה, מקלחת והתארגנות לקראת ארוחת הערב. מ-Zoologischer Garten אפשר לחזור ברגל, או לנסוע תחנה אחת ב-U2 עד Wittenbergplatz.' },
        { id: 'fri-birthday', kind: 'birthday', icon: 'party-popper', title: 'ארוחת ערב חגיגית: יום הולדת 50!' }
      ]
    },
    {
      id: 'sat', date: '2027-01-16', dow: 'שבת', dateLabel: '16.1.2027',
      card: 'שבת - ברלין דרך הצלחת', title: 'ברלין דרך הצלחת',
      summary: 'סיור קולינרי עם אמיר, אחר צהריים חופשי וארוחת ערב משותפת.',
      color: '#C45A12', cover: 'currywurst',
      activities: [
        { id: 'sat-breakfast', icon: 'coffee', title: 'ארוחת בוקר במלון', text: 'ארוחת בוקר קלה. האתר של הסיור ממליץ להגיע רעבים, ואת ההמלצה הזאת הפלז׳ון לוקח ברצינות.' },
        { id: 'sat-tour', kind: 'tour', icon: 'utensils', title: 'סיור קולינרי עם אמיר בברלין', imgs: ['currywurst', 'eberswalder'] },
        { id: 'sat-free', kind: 'suggestions', icon: 'compass', title: 'אחר הצהריים חופשי', text: 'אחרי הסיור הקולינרי כל אחד מוזמן ליהנות מברלין בקצב שלו: לשבת בבית קפה, לשוטט בעיר, לבקר באתרים נוספים או פשוט לחזור למלון ולנוח.', suggestions: ['brandenburg', 'reichstag', 'holocaust', 'cafe'] },
        { id: 'sat-dinner', icon: 'utensils', title: 'ארוחת ערב משותפת', update: 'saturdayDinner', text: 'מסיימים את היום ביחד, סביב שולחן אחד.' }
      ]
    },
    {
      id: 'sun', date: '2027-01-17', dow: 'ראשון', dateLabel: '17.1.2027',
      card: 'ראשון - ברלין כמו המקומיים', title: 'ברלין כמו המקומיים',
      summary: 'שוקי פשפשים, אי המוזיאונים וטיסה הביתה.',
      color: '#2F7D4F', cover: 'mauerpark',
      intro: 'יום של שוקי פשפשים, מציאות, תרבות, היסטוריה ואווירה ברלינאית.',
      activities: [
        { id: 'sun-breakfast', icon: 'coffee', title: 'ארוחת בוקר במלון', text: 'ארוחת הבוקר האחרונה בברלין.' },
        { id: 'sun-pack', icon: 'luggage', title: 'אריזת מזוודות והתארגנות', text: 'אורזים הכול. המזוודות יחכו לנו במלון עד אחר הצהריים.' },
        { id: 'sun-checkout', time: 'עד 12:00', icon: 'key-round', title: 'צ׳ק אאוט מהחדר של נאוה וצחי', text: 'לפי אתר המלון, הצ׳ק אאוט עד 12:00.' },
        { id: 'sun-mauerpark', time: '10:45', icon: 'store', title: 'שוק הפשפשים Mauerpark', place: 'mauerpark', imgs: ['mauerpark', 'mauerpark2'], u2: ['Wittenbergplatz', 'Eberswalder Straße'], text: 'שוק הפשפשים המפורסם של ברלין, בצד המערבי של מאואר-פארק, לאורך הרצועה שבה עבר בעבר הגבול בין מזרח ומערב. יש בו עתיקות, בגדי וינטג׳, תקליטים, אמנות, מזכרות מיוחדות ודוכני אוכל.', facts: ['פתוח בימי ראשון 10:00–18:00 (לפי berlin.de)', 'הכתובת: Bernauer Straße 63-64', 'הקריוקי המפורסם בפארק פועל רק מהאביב עד סוף הסתיו, אז בינואר שרים רק במקלחת במלון'] },
        { id: 'sun-arkona', time: '12:00', icon: 'store', title: 'שוק הפשפשים Arkonaplatz', place: 'arkona', imgs: ['arkona'], walkFrom: 'mauerpark', text: 'שוק פשפשים קטן ואינטימי יותר, עם פריטי אספנות, חפצים נוסטלגיים ומציאות מיוחדות. האווירה מקומית, והשוק נמצא במרחק הליכה מ-Mauerpark.', facts: ['בחורף פתוח 10:00–16:00 (לפי berlin.de)'] },
        { id: 'sun-lunch', time: '13:00', icon: 'utensils', title: 'ארוחת צהריים', text: 'עוצרים לארוחת צהריים באחד מבתי הקפה או המסעדות בשכונה.', search: { label: 'מסעדות ובתי קפה בסביבה', q: 'Restaurants Cafés near Arkonaplatz Berlin' } },
        { id: 'sun-museum', time: '14:00', kind: 'walk', icon: 'landmark', title: 'אי המוזיאונים', subtitle: 'Museumsinsel - הלב ההיסטורי של ברלין', text: 'שיטוט נינוח בין מבני המוזיאונים המרשימים, הקתדרלה, ארמון ברלין וגדות השפרה. הולכים, מצלמים ונהנים מהאדריכלות והאווירה, בלי חובה להיכנס למוזיאונים.', stops: ['spree', 'museumsinsel', 'lustgarten', 'dom', 'humboldt'], stopTitle: { spree: 'נהר השפרה', museumsinsel: 'Museumsinsel - אי המוזיאונים', lustgarten: 'Lustgarten - הגן והכיכר ההיסטורית', dom: 'Berliner Dom - הקתדרלה של ברלין', humboldt: 'Humboldt Forum - ארמון ברלין המשוחזר' }, stopText: {
            spree: 'בקצה הצפוני של האי, ליד Bode-Museum, השפרה מתפצלת לשתי זרועות. זו נקודה מצוינת לצילום, עם הכיפה של המוזיאון ומגדל הטלוויזיה ברקע.',
            museumsinsel: 'על האי עומדים חמישה מוזיאונים היסטוריים: Altes Museum, Neues Museum, Alte Nationalgalerie, Bode-Museum ו-Pergamonmuseum. ב-1999 הוכרז האי כאתר מורשת עולמית של אונסק״ו.',
            lustgarten: 'הגן והכיכר ההיסטורית שבין Altes Museum, הבניין עם העמודים שתכנן Karl Friedrich Schinkel, לבין הקתדרלה. מקום טוב לעצור ולהסתכל סביב.',
            dom: 'הקתדרלה של ברלין, עם הכיפה הגדולה, נחנכה ב-1905 ועומדת על גדת השפרה.',
            humboldt: 'ארמון ברלין ששוחזר בשנים האחרונות. מאז 2021 הוא פתוח לקהל כמרכז תרבות ומוזיאונים בשם Humboldt Forum.'
          } },
        { id: 'sun-hotel', time: '16:00', icon: 'hotel', title: 'חזרה למלון להתרעננות', place: 'hotel', text: 'חוזרים למלון להתרעננות לפני הדרך לשדה.' },
        { id: 'sun-luggage', icon: 'luggage', title: 'איסוף המזוודות והתארגנות' },
        { id: 'sun-transfer', time: '17:15', icon: 'car', title: 'הסעה משוערת לשדה התעופה', update: 'transferOut', text: 'הסעה מהמלון לנמל התעופה BER.' },
        { id: 'sun-flight', time: '21:25', icon: 'plane-takeoff', title: 'המראה בטיסת אל על LY2374', links: [{ label: 'לכרטיס הטיסה', hash: 'flights', icon: 'ticket' }] },
        { id: 'sun-land', time: '02:25', nextDay: true, icon: 'plane-landing', title: 'נחיתה בישראל', text: 'יום שני, 18.1, לפי שעון ישראל.' },
        { id: 'sun-home', icon: 'house', title: 'חזרה לקיבוץ', text: 'עייפים, מאושרים ועם הרבה מרציפן (בתקווה).' }
      ],
      notes: [
        'שעות הפעילויות וההסעה ביום ראשון הן משוערות.',
        'יש לאמת את פעילות השווקים בתאריך הנסיעה, בתקופת החורף.'
      ]
    }
  ],

  /* הצעות לאחר הצהריים החופשי בשבת (המלצות בלבד) */
  suggestions: {
    brandenburg: { title: 'שער ברנדנבורג', place: 'brandenburg', img: 'brandenburg', text: 'הסמל המפורסם של ברלין נבנה בסוף המאה ה-18 ועומד בקצה השדרה Unter den Linden. יפה במיוחד עם רדת החשכה, כשהאורות נדלקים.' },
    reichstag: { title: 'הרייכסטאג', place: 'reichstag', img: 'reichstag', text: 'בית הפרלמנט הגרמני, דקות הליכה מהשער. כדי לעלות לכיפת הזכוכית שעל הגג צריך להירשם מראש באתר הבונדסטאג.' },
    holocaust: { title: 'אנדרטת השואה', place: 'holocaust', img: 'holocaust', text: 'האנדרטה לזכר היהודים שנרצחו באירופה: 2,711 עמודי בטון בשדה של כ-19,000 מ"ר, בתכנון האדריכל Peter Eisenman. נחנכה במאי 2005. מקום שקט ומטלטל, כמה דקות דרומית לשער ברנדנבורג.' },
    cafe: { title: 'בתי קפה ושיטוט ברחובות', img: 'cafe', text: 'הסיור מסתיים באזור Mitte, ומשם אפשר לשוטט ברחובות, להיכנס לחצרות כמו Hackesche Höfe ולמצוא בית קפה חמים לשבת בו.', search: 'Cafés Berlin Mitte' }
  },

  /* ----- 11. מה עוד נשאר לסגור? ------------------------------------ */
  todos: [
    { id: 'todo-fri-restaurant', text: 'מסעדה חגיגית ליום שישי', day: 'fri' },
    { id: 'todo-tour', text: 'תיאום הסיור הקולינרי בשבת', day: 'sat' },
    { id: 'todo-sat-restaurant', text: 'מסעדה לשבת בערב', day: 'sat' },
    { id: 'todo-transfer-in', text: 'הסעה משדה התעופה למלון', day: 'thu' },
    { id: 'todo-transfer-out', text: 'הסעה מהמלון לשדה התעופה', day: 'sun' },
    { id: 'todo-room', text: 'תיאום חדר להתרעננות ביום ראשון', day: 'sun' }
  ]
};
