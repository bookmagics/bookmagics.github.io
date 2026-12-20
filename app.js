/* Kitob Sehri — standalone website. Runs fully in the browser.
   Each visitor uses their own free Gemini API key, stored only in their browser. */
const $app = document.getElementById('app');
const GEMINI_MODEL = 'gemini-3.8-flash';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
const SECONDS = 20;
const POINTS = { oson: 1, orta: 2, qiyin: 3 };
const LEVELS = { oson: 'Oson', orta: 'O‘rta', qiyin: 'Qiyin' };

const BOOKS = [
  ['O‘tkan kunlar', 'Abdulla Qodiriy', 'uz'], ['Mehrobdan chayon', 'Abdulla Qodiriy', 'uz'],
  ['Kecha va kunduz', 'Cho‘lpon', 'uz'], ['Shum bola', 'G‘afur G‘ulom', 'uz'],
  ['Dunyoning ishlari', 'O‘tkir Hoshimov', 'uz'], ['Ufq', 'Said Ahmad', 'uz'],
  ['Sariq devni minib', 'Xudoyberdi To‘xtaboyev', 'uz'],
  ['Atom odatlar', 'Jeyms Klir', 'jahon'], ['Jinoyat va jazo', 'Fyodor Dostoyevskiy', 'jahon'],
  ['Alkimyogar', 'Paulo Koelo', 'jahon'], ['Kichkina shahzoda', 'Antuan de Sent-Ekzyuperi', 'jahon'],
  ['Chol va dengiz', 'Ernest Xeminguey', 'jahon'], ['1984', 'Jorj Oruell', 'jahon'],
].map(([title, author, cat]) => ({ title, author, cat }));

const QUOTES = [
  ['Go‘zallik dunyoni qutqaradi', 'Fyodor Dostoyevskiy', '«Idiot»', 'lady', 'Ezgulik va go‘zallik odamlarni yaxshi tomonga o‘zgartira oladi.'],
  ['Barcha baxtli oilalar bir-biriga o‘xshaydi, har bir baxtsiz oila esa o‘zicha baxtsiz', 'Lev Tolstoy', '«Anna Karenina»', 'house', 'Baxt oddiy va o‘xshash, muammolar esa har oilada o‘ziga xos bo‘ladi.'],
  ['Bo‘lmoq yoki bo‘lmaslik — masala shu', 'Uilyam Shekspir', '«Gamlet»', 'skull', 'Qiyinchilikka qarshi kurashish kerakmi yoki taslim bo‘lishmi — Gamletning ikkilanishi.'],
  ['Odami ersang, demagil odami, Oniki yo‘q xalq g‘amidin g‘ami', 'Alisher Navoiy', '', 'domes', 'Haqiqiy inson faqat o‘zini emas, xalqning dardini ham o‘ylaydi.'],
  ['Eng muhim narsani ko‘z bilan ko‘rib bo‘lmaydi. Faqat qalb hushyor', 'Antuan de Sent-Ekzyuperi', '«Kichkina shahzoda»', 'rose2', 'Do‘stlik, sevgi kabi eng qimmatli narsalar ko‘zga emas, qalbga ko‘rinadi.'],
  ['Sen qo‘lga o‘rgatganing uchun umrbod javobgarsan', 'Antuan de Sent-Ekzyuperi', '«Kichkina shahzoda»', 'lights', 'Kimnidir o‘zingga bog‘lab qo‘ysang, unga g‘amxo‘rlik qilish burching bo‘ladi.'],
  ['Inson mag‘lubiyat uchun yaratilmagan. Uni yo‘q qilish mumkin, ammo yengib bo‘lmaydi', 'Ernest Xeminguey', '«Chol va dengiz»', 'fire', 'Odamni jismonan yengish mumkin, lekin irodasi sinmasa, u yutqazmagan.'],
  ['Agar biror narsani chin dildan istasang, butun olam uning amalga oshishiga ko‘maklashadi', 'Paulo Koelo', '«Alkimyogar»', 'openbook', 'Orzungga chin dildan intilsang, yo‘l o‘zi ochila boshlaydi.'],
  ['Soddalik, ezgulik va haqiqat bo‘lmagan joyda buyuklik ham yo‘q', 'Lev Tolstoy', '«Urush va tinchlik»', 'snow', 'Yaxshilik va rostgo‘ylik bo‘lmasa, hech qanday shon-shuhrat haqiqiy ulug‘lik emas.'],
  ['Haqiqiy muhabbat yo‘li hech qachon ravon bo‘lmagan', 'Uilyam Shekspir', '«Yoz kechasidagi tush»', 'lady', 'Chin sevgi doim sinovlardan o‘tadi.'],
  ['Tilga ixtiyorsiz — elga e’tiborsiz', 'Alisher Navoiy', '«Mahbub ul-qulub»', 'domes', 'So‘zini tiya olmagan odam el orasida hurmat topmaydi.'],
  ['Har kimki vafo qilsa, vafo topgusidur, Har kimki jafo qilsa, jafo topgusidur', 'Zahiriddin Muhammad Bobur', 'ruboiy', 'candle', 'Yaxshilik qilsang yaxshilik, yomonlik qilsang yomonlik qaytadi.'],
  ['Tarbiya biz uchun yo hayot — yo mamot, yo najot — yo halokat, yo saodat — yo falokat masalasidir', 'Abdulla Avloniy', '«Turkiy guliston yoxud axloq»', 'book', 'Xalqning kelajagi — omon qolishi yoki halok bo‘lishi — tarbiyaga bog‘liq.'],
  ['Fikrlayapman, demak, mavjudman', 'Rene Dekart', '', 'candle', 'Hamma narsaga shubha qilsa bo‘ladi, ammo o‘ylayotganim — mavjudligimning isboti.'],
  ['Men faqat hech narsa bilmasligimni bilaman', 'Suqrot', '', 'skull', 'Donolik — bilimingiz chegarasini tan olishdan boshlanadi.'],
  ['Ilm olish — igna bilan quduq qazishdir', 'Xalq maqoli', '', 'openbook', 'Bilim sekin, sabr va mehnat bilan to‘planadi.'],
  ['Urush — bu tinchlik. Erkinlik — bu qullik. Jaholat — bu kuch', 'Jorj Oruell', '«1984»', 'fire', 'Zolim hokimiyat so‘zlarning ma’nosini teskari qilib, odamlarni aldaydi.'],
  ['Hamma dunyoni o‘zgartirishni o‘ylaydi, ammo hech kim o‘zini o‘zgartirishni o‘ylamaydi', 'Lev Tolstoy', '', 'snow', 'O‘zgarishni avvalo o‘zingdan boshlash kerak.'],
  ['Kitob — bilim manbai, uni sevinglar', 'Maksim Gorkiy', '', 'book', 'Kitobni sevgan odam bilimga yo‘l topadi.'],
  ['Kimki bir ko‘ngli buzug‘ning ko‘nglin obod aylagay, Oni Haq bir Ka’bani qilg‘oncha obod aylagay', 'Alisher Navoiy', '', 'domes', 'Siniq ko‘ngilni ko‘tarish — eng ulug‘ savob ishlardan biri.'],
  ['Moziyga qaytib ish ko‘rish xayrlik, deydilar', 'Abdulla Qodiriy', '«O‘tkan kunlar»', 'domes', 'O‘tmishdan saboq olib ish qilish foydalidir.'],
  ['Har kimki chuchuk so‘z elga izhor aylagay, Har nechaki ag‘yor erur, yor aylagay', 'Alisher Navoiy', '', 'domes', 'Shirin so‘z begonani ham do‘stga aylantiradi.'],
  ['Butun dunyo — sahna, odamlar esa unda aktyorlar', 'Uilyam Shekspir', '«Sizga yoqqanicha»', 'candle', 'Hayotda har birimiz o‘z rolimizni o‘ynaymiz, rollar esa vaqt o‘tib almashadi.'],
  ['Har yaltiragan narsa ham oltin emas', 'Uilyam Shekspir', '«Venetsiya savdogari»', 'fire', 'Tashqi ko‘rinish aldamchi bo‘lishi mumkin.'],
  ['Bu zamonlarning eng yaxshisi edi, bu zamonlarning eng yomoni edi', 'Charlz Dikkens', '«Ikki shahar qissasi»', 'house', 'Bir davrning o‘zida ham umid, ham fojia yonma-yon yashaydi.'],
  ['Kim ko‘p o‘qisa va ko‘p yursa, ko‘p ko‘radi va ko‘p biladi', 'Migel de Servantes', '«Don Kixot»', 'openbook', 'O‘qish va sayohat odamning dunyoqarashini kengaytiradi.'],
  ['Eng kuchli ikki jangchi — sabr va vaqt', 'Lev Tolstoy', '«Urush va tinchlik»', 'candle', 'Sabr qilib, vaqtini kutgan odam ko‘p narsaga erishadi.'],
  ['Insonda hamma narsa go‘zal bo‘lishi kerak: yuzi ham, kiyimi ham, qalbi ham, fikrlari ham', 'Anton Chexov', '«Vanya tog‘a»', 'lady', 'Faqat tashqi ko‘rinish emas, ichki dunyo ham chiroyli bo‘lishi kerak.'],
  ['Dunyo hammani sindiradi, keyin ko‘pchilik singan joyidan kuchliroq bo‘ladi', 'Ernest Xeminguey', '«Alvido, qurol!»', 'fire', 'Qiyinchiliklar ko‘pchilikni chiniqtiradi va kuchliroq qiladi.'],
  ['Barcha hayvonlar teng, ammo ba’zilari boshqalardan ko‘ra tengroq', 'Jorj Oruell', '«Hayvonlar qo‘rg‘oni»', 'skull', 'Tenglik haqida gapiradigan hokimiyat ham ba’zan o‘ziga imtiyoz yaratadi.'],
  ['Barcha kattalar avval bola bo‘lgan, ammo buni kamdan-kam kishi eslaydi', 'Antuan de Sent-Ekzyuperi', '«Kichkina shahzoda»', 'lights', 'Kattalar bolalikdagi soddalik va xayolotni unutib qo‘yishadi.'],
  ['Orzuning ro‘yobga chiqishi mumkinligi hayotni qiziqarli qiladi', 'Paulo Koelo', '«Alkimyogar»', 'lights', 'Orzu ushalishiga ishonch hayotga ma’no va qiziqish beradi.'],
  ['Bir joyda qolish uchun ham bor kuching bilan yugurishing kerak', 'Lyuis Kerroll', '«Alisa ko‘zgu ortida»', 'openbook', 'Tez o‘zgaradigan dunyoda orqada qolmaslik uchun ham tinmay harakat qilish kerak.'],
  ['Shunday qilib, biz oqimga qarshi suzaveramiz, o‘tmish tomon tinimsiz qaytarilib', 'Frensis Skott Fitsjerald', '«Buyuk Getsbi»', 'lights', 'Odam oldinga intilsa ham, o‘tmish uni doim o‘ziga tortib turadi.'],
  ['Bilganingni bilaman de, bilmaganingni bilmayman de — mana shu bilimdir', 'Konfutsiy', '', 'candle', 'Bilmaganini tan olish ham bilimning bir qismi.'],
  ['Bizga berilgan umr qisqa emas — uni o‘zimiz qisqartiramiz', 'Seneka', '«Umrning qisqaligi haqida»', 'candle', 'Umr qisqa emas — biz uni behuda ishlarga sarflab qisqartiramiz.'],
  ['Ming chaqirimlik yo‘l ham bir qadamdan boshlanadi', 'Lao-szi', '', 'snow', 'Har qanday katta ish kichik birinchi qadamdan boshlanadi.'],
  ['Ta’limning ildizi achchiq, ammo mevasi shirin', 'Aristotel', '', 'book', 'O‘qish qiyin, ammo uning natijasi quvonch keltiradi.'],
  ['Har bir millatning dunyoda borligini ko‘rsatadurgan oynai hayoti til va adabiyotidur', 'Abdulla Avloniy', '«Turkiy guliston yoxud axloq»', 'book', 'Millatning borligini uning tili va adabiyoti ko‘rsatadi.'],
  ['Ikki til emas, to‘rt til lozim', 'Mahmudxo‘ja Behbudiy', '', 'openbook', 'Zamon bilan teng yurish uchun ko‘p til bilish kerak.'],
  ['Kitob — bilim bulog‘i', 'Xalq maqoli', '', 'openbook', 'Kitobdan bilim xuddi buloqdan suv kabi tinmay oqadi.'],
  ['O‘qigan o‘zar, o‘qimagan to‘zar', 'Xalq maqoli', '', 'book', 'O‘qigan odam oldinga ketadi, o‘qimagan esa orqada qoladi.'],
  ['Bilim — aql chirog‘i', 'Xalq maqoli', '', 'candle', 'Bilim aqlni yoritadi va to‘g‘ri yo‘lni ko‘rsatadi.'],
  ['Yaxshilik qil — suvga ot, baliq bilar, baliq bilmasa Xoliq bilar', 'Xalq maqoli', '', 'snow', 'Yaxshilikni minnatsiz qil, u albatta qadrlanadi.'],
  ['Butun inson donoligi ikki so‘zda: kutish va umid qilish', 'Aleksandr Dyuma', '«Monte-Kristo grafi»', 'fire', 'Sabr bilan kutish va umidni yo‘qotmaslik — eng katta donolik.'],
  ['Sevmoq yoki sevilgan bo‘lmoq — shuning o‘zi kifoya', 'Viktor Gyugo', '«Bechoralar»', 'rose2', 'Sevgi odamni baxtli qilishi uchun boshqa hech narsa kerak emas.'],
  ['Men qush emasman, hech qanday to‘r meni tutib qololmaydi', 'Sharlotta Bronte', '«Jeyn Eyr»', 'lights', 'Men erkin insonman, hech kim meni o‘z xohishimga qarshi bog‘lab qo‘ya olmaydi.'],
  ['Do‘zax — sevishga qodir bo‘lmaslik azobidir', 'Fyodor Dostoyevskiy', '«Aka-uka Karamazovlar»', 'fire', 'Eng katta azob — hech kimni seva olmaslikdir.'],
  ['Boy bo‘ydoq yigitning rafiqaga muhtojligi — hammaga ma’lum haqiqat', 'Jeyn Ostin', '«G‘urur va xurofot»', 'house', 'Kinoya: jamiyat boy yigit albatta uylanishi kerak, deb hisoblaydi.'],
  ['Har bir sargardon ham yo‘ldan adashgan emas', 'Jon R. R. Tolkin', '«Uzuklar hukmdori»', 'snow', 'Ko‘rinishdan maqsadsiz kezib yurgan odamning ham o‘z yo‘li va maqsadi bo‘lishi mumkin.'],
];
// a different quote every day (Tashkent time); a shuffled order so neighbours don't repeat the same author
const dayNum = () => Math.floor((Date.now() + 5 * 3600e3) / 864e5);              // Tashkent calendar day
const dayQuote = () => { const n = QUOTES.length; let step = 7; const g = (x, y) => y ? g(y, x % y) : x; while (g(step, n) !== 1) step++;
  return QUOTES[(dayNum() * step) % n]; };
/* if the page stays open past midnight, the quote changes by itself */
(function midnight() { const ms = 864e5 - ((Date.now() + 5 * 3600e3) % 864e5) + 1500;
  setTimeout(() => {                                    // daily quote, passage and article all turn over at 00:00 Tashkent
    const h = location.hash || '#home';
    if (!QUIZ && ['#home', '#paragraf', '#maqola'].includes(h)) route();
    midnight(); }, ms); })();
/* a tab left in the background past midnight refreshes when it comes back */
let shownDay = dayNum();
document.addEventListener('visibilitychange', () => { if (!document.hidden && dayNum() !== shownDay) { shownDay = dayNum();
  if (!QUIZ && ['#home', '#paragraf', '#maqola', ''].includes(location.hash)) route(); } });


/* original sepia "engravings" for the quote of the day (drawn in code, viewBox 92x116) */
const ART_DEFS = `<defs>
  <linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3020"/><stop offset=".55" stop-color="#6b5532"/><stop offset="1" stop-color="#2a1f12"/></linearGradient>
  <linearGradient id="aNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1430"/><stop offset="1" stop-color="#3a3350"/></linearGradient>
  <radialGradient id="aGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd890" stop-opacity=".9"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
  <radialGradient id="aVig" cx=".5" cy=".45" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
  <pattern id="aHatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v3" stroke="#000" stroke-opacity=".18" stroke-width=".8"/></pattern>
</defs>`;
const TWINKLE = (x, y, d = 0) => `<path class="tw" style="animation-delay:${d}s" d="M${x} ${y - 4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff1c4"/>`;
const ART = {
  // a lady in an oval-arched portrait, winding road and hills behind her
  lady: `<rect width="92" height="116" fill="url(#aSky)"/>
    <path d="M0 62c10-8 18-4 26-10s14-4 20-2M60 48c8-3 18 2 32-4v20H58z" fill="#4a3c22" opacity=".8"/>
    <path d="M0 70c14-6 22 2 34-4M70 58c6 2 12 0 22 4" stroke="#8a7445" fill="none" stroke-width="1"/>
    <path d="M14 76c6-6 2-10 10-14" stroke="#b39a62" fill="none" stroke-width="1.4"/>
    <path d="M70 66c-4 4 2 8-4 12" stroke="#b39a62" fill="none" stroke-width="1.2"/>
    <path d="M22 116c2-22 10-34 24-36s22 14 24 36z" fill="#2c2214"/>
    <path d="M30 116c2-14 7-22 16-24 9 2 14 10 16 24" fill="#3b2c19"/>
    <path d="M42 92q4 3 8 0" stroke="#c9a874" fill="none" stroke-width=".8"/>
    <rect x="42" y="72" width="8" height="12" fill="#c9a274"/>
    <path d="M30 62c0-18 6-30 16-30s16 12 16 30c0 8-4 14-6 18-2-10-2-8-2-14l-8-4-8 4c0 6 0 4-2 14-2-4-6-10-6-18z" fill="#2a1d10"/>
    <ellipse cx="46" cy="58" rx="9.5" ry="12.5" fill="#d7b582"/>
    <path d="M36.5 54c2-10 6-14 9.5-14s8 4 9.5 14c-3-6-6-8-9.5-8s-6.5 2-9.5 8z" fill="#2a1d10"/>
    <path d="M41.5 56.5q1.6-1 3 0M47.5 56.5q1.6-1 3 0" stroke="#5a4020" stroke-width=".8" fill="none"/>
    <path d="M46 58v4.5l-1 .8" stroke="#a88456" stroke-width=".6" fill="none"/>
    <path d="M43.5 66q2.5 1.4 5 0" stroke="#7a4a2a" stroke-width=".9" fill="none" stroke-linecap="round"/>
    <path d="M32 112c4-6 10-8 14-8s10 2 14 8" stroke="#1a120a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect width="92" height="116" fill="url(#aHatch)"/>`,
  // a snowy cottage, every window warm — "happy families"
  house: `<rect width="92" height="116" fill="url(#aNight)"/>
    ${TWINKLE(18, 18, 0)}${TWINKLE(70, 26, 1.3)}${TWINKLE(48, 12, 2.1)}
    <circle cx="74" cy="16" r="6" fill="#f4e6be"/><circle cx="76.5" cy="14.5" r="5.5" fill="#1a2040"/>
    <path d="M0 92c20-8 40-6 92-2v26H0z" fill="#d8d2c4"/>
    <path d="M14 92V62l24-20 24 20v30z" fill="#3a2614"/>
    <path d="M8 64l30-26 30 26" stroke="#e8e2d4" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <rect x="52" y="40" width="6" height="14" fill="#2a1a0e"/><rect x="51" y="38" width="8" height="3" fill="#e8e2d4"/>
    <path class="smoke" d="M55 36c-3-5 3-7 0-12s3-7 1-11" stroke="#b9b4c8" stroke-width="1.6" fill="none" opacity=".5"/>
    <circle cx="38" cy="58" r="12" fill="url(#aGlow)" class="flick"/>
    <rect x="21" y="68" width="10" height="10" fill="#ffcf6e" class="flick"/><rect x="45" y="68" width="10" height="10" fill="#ffcf6e" class="flick" style="animation-delay:-1.2s"/>
    <rect x="33" y="76" width="9" height="16" fill="#ffb84a"/>
    <path d="M26 68v10M21 73h10M50 68v10M45 73h10" stroke="#3a2614" stroke-width="1.2"/>
    <path d="M70 92l6-22 6 22zM72 82l4-14 4 14z" fill="#1d2a24"/>
    <rect width="92" height="116" fill="url(#aHatch)"/>`,
  // skull on a closed tome with a guttering candle
  skull: `<rect width="92" height="116" fill="#1e150c"/>
    <circle cx="66" cy="44" r="28" fill="url(#aGlow)" class="flick"/>
    <rect x="62" y="52" width="8" height="30" fill="#e8dcc0"/><path d="M62 54c2 2 4-1 8 2" stroke="#c9bb98" fill="none"/>
    <path d="M66 52c-4-6 0-12 0-16 3 5 5 10 0 16z" fill="#ffcf6e" class="flame"/>
    <path d="M10 98h72l4-10H14z" fill="#5a1e18"/><path d="M14 88h72" stroke="#d9b45f" stroke-width="1"/>
    <path d="M10 98h72v6H10z" fill="#3a120e"/><path d="M12 101h68" stroke="#e6d6b0" stroke-width="1.2"/>
    <path d="M22 86c-6-18 2-36 18-36s24 16 18 34l-4 2v6H28v-6z" fill="#e4d5b2"/>
    <path d="M22 86c-6-18 2-36 18-36" stroke="#8a7a58" fill="none" stroke-width="1"/>
    <ellipse cx="33" cy="72" rx="5.5" ry="6" fill="#1e150c"/><ellipse cx="47" cy="72" rx="5.5" ry="6" fill="#1e150c"/>
    <path d="M40 76l-2.5 6h5z" fill="#1e150c"/>
    <path d="M31 88v4M35 88v4M39 88v4M43 88v4M47 88v4" stroke="#7a6a4a" stroke-width=".9"/>
    <path d="M18 30l20 14" stroke="#e6d6b0" stroke-width="1.3"/><path d="M14 26c6 0 10 2 6 8z" fill="#efe3c8"/>
    <rect width="92" height="116" fill="url(#aHatch)"/>`,
  // domes and a minaret under a crescent
  domes: `<rect width="92" height="116" fill="url(#aNight)"/>
    ${TWINKLE(20, 22, .4)}${TWINKLE(52, 14, 1.7)}${TWINKLE(80, 40, 2.6)}
    <circle cx="68" cy="22" r="9" fill="#f4e6be"/><circle cx="72" cy="19" r="8" fill="#141a38"/>
    <path d="M0 116V96h92v20z" fill="#2a1d12"/>
    <rect x="12" y="38" width="10" height="60" fill="#6a5432"/><path d="M10 38h14l-7-12z" fill="#3a6a72"/><rect x="11" y="56" width="12" height="3" fill="#d9b45f"/>
    <path d="M28 98V74h40v24z" fill="#7a6038"/>
    <path d="M32 74c0-16 8-24 16-24s16 8 16 24z" fill="#2f7682"/><path d="M48 50v-6" stroke="#d9b45f" stroke-width="1.4"/>
    <path d="M40 98V84a8 8 0 0 1 16 0v14z" fill="#3a2614"/>
    <path d="M40 98V84a8 8 0 0 1 16 0v14" stroke="#d9b45f" fill="none" stroke-width=".9"/>
    <path d="M30 74h36" stroke="#d9b45f" stroke-width="1.2"/>
    <path d="M68 98V82c0-8 6-12 10-12s10 4 10 12v16z" fill="#6a5432"/><path d="M70 82c0-8 4-12 8-12s8 4 8 12z" fill="#2f7682"/>
    <circle cx="48" cy="90" r="7" fill="url(#aGlow)" class="flick"/>
    <rect width="92" height="116" fill="url(#aHatch)"/>`,
  // an open book glowing with stars rising out of it
  book: `<rect width="92" height="116" fill="#1e150c"/>
    <circle cx="46" cy="66" r="34" fill="url(#aGlow)" class="flick"/>
    ${TWINKLE(30, 40, 0)}${TWINKLE(58, 30, .9)}${TWINKLE(46, 20, 1.8)}${TWINKLE(66, 48, 2.4)}
    <path d="M12 84c12-6 24-6 34 0 10-6 22-6 34 0v8c-12-6-24-6-34 0-10-6-22-6-34 0z" fill="#5a1e18"/>
    <path d="M14 80c11-7 22-7 32 0v8c-10-6-21-6-32 0zM46 80c10-7 21-7 32 0v8c-11-6-22-6-32 0z" fill="#efe3c8"/>
    <path d="M18 82c8-3 16-3 24 0M18 85c8-3 16-3 24 0M50 82c8-3 16-3 24 0M50 85c8-3 16-3 24 0" stroke="#9a8a6a" stroke-width=".6" fill="none"/>
    <rect width="92" height="116" fill="url(#aHatch)"/>`,
};
const PHOTO = {
  lady: ['Red_rose_with_black_background.jpg', 'Qizil atirgul — Wikimedia Commons, CC BY-SA'],
  house: ['View_of_a_frosty_evening_through_a_window_on_a_Scottish_farm.jpg', 'Qishki oqshom — Wikimedia Commons, CC BY-SA'],
  skull: ['Cezanne_-_Stilleben_mit_Totenkopf,_Kerze_und_Buch.jpg', 'P. Sezann, «Bosh suyagi, sham va kitob» (1866) — jamoat mulki'],
  domes: ['Registan_-_Sherdor_madrasa.jpg', 'Registon, Sherdor madrasasi — Wikimedia Commons, CC BY 3.0'],
  book: ['Old_book_bindings.jpg', 'Eski kitoblar, Merton kolleji — Wikimedia Commons, CC BY-SA'],
  rose2: ['Rose_Prickles.jpg', 'Atirgul — Noodle snacks, Wikimedia Commons, CC BY-SA'],
  lights: ['Light_pillars_over_Laramie_Wyoming_in_winter_night.jpg', 'Qishki tun yog‘dusi — Wikimedia Commons, CC BY-SA'],
  fire: ['Snow_and_fire.jpg', 'Qor va olov — Wikimedia Commons, CC BY-SA'],
  openbook: ['Aufgeschlagenes_Buch_--_2020_--_4195-201.jpg', 'Ochiq kitob — Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0'],
  snow: ['Snowy_garden_in_Bois_de_Roly_(DSC00089).jpg', 'Qorli bog‘ — Trougnouf, Wikimedia Commons, CC BY'],
  candle: ['Kerze_--_2021_--_5335.jpg', 'Sham — Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0'],
};
/* a picture chosen for each quote's book or theme (Wikimedia Commons) */
const QPHOTO = [
  ["Go‘zallik dunyoni", "Kramskoy Portrait of a Woman.jpg", "I. Kramskoy, «Ayol portreti» (1883)"],
  ["Barcha baxtli oilalar", "Anna Karenina - a novel (1919) (14578124148).jpg", "«Anna Karenina» nashri (1919) rasmi"],
  ["Bo‘lmoq yoki", "Eugène Delacroix - La mort d'Ophélie, 1853 (Louvre).jpg", "E. Delakrua, «Ofeliyaning o‘limi» (1853)"],
  ["Odami ersang", "Divan of Nava'i, in Chaghatay Turkish -Painted covers over illuminated manuscript- - Lower cover (Or1374).jpg", "Navoiy devoni muqovasi, Britaniya kutubxonasi"],
  ["Eng muhim narsani", "Sahara Night Sky (229876491).jpeg", "Sahro osmoni — Wikimedia Commons, CC BY-SA 3.0"],
  ["Sen qo‘lga", "Night Skies at Little Sahara (49991333898).jpg", "Cho‘l ustidagi yulduzlar — jamoat mulki"],
  ["Inson mag‘lubiyat", "Winslow Homer - The Gulf Stream - Metropolitan Museum of Art.jpg", "U. Xomer, «Golfstrim» (1899)"],
  ["Agar biror narsani", "Night Skies at Little Sahara (49991333898).jpg", "Cho‘l ustidagi yulduzlar — jamoat mulki"],
  ["Soddalik, ezgulik", "Battle of Borodino.jpg", "L.-F. Lejen, «Borodino jangi» (1822)"],
  ["Haqiqiy muhabbat", "Sir Joseph Noel Paton - The Quarrel of Oberon and Titania - Google Art Project 2.jpg", "J. N. Peyton, «Oberon va Titaniya» (1849)"],
  ["Tilga ixtiyorsiz", "Registan Samarkand Uzbekistan.JPG", "Registon, Samarqand — Wikimedia Commons, CC BY-SA 2.0"],
  ["Har kimki vafo", "Clouds and horses detail, from - Divan of Nava'i, in Chaghatay Turkish -Painted covers over illuminated manuscript- - Lower cover (Or1374) (cropped).jpg", "Temuriylar davri qo‘lyozmasi bezagi"],
  ["Tarbiya biz uchun", "Nizami's Divan - Nasta'liq calligraphy style.jpg", "Nasta’liq xati, qo‘lyozma"],
  ["Fikrlayapman", "A Scholar at his Desk (SM 441).png", "«Stol ustidagi olim» — jamoat mulki"],
  ["Men faqat hech", "David - The Death of Socrates.jpg", "J.-L. David, «Suqrotning o‘limi» (1787)"],
  ["Ilm olish", "Old Library, History Reading Room, 1964 (3926511830).jpg", "Eski kutubxona o‘quv zali (1964)"],
  ["Hamma dunyoni", "Tula Oblast. Yasnaya Polyana. Leo Tolstoy House P5131474 2800.jpg", "Yasnaya Polyana — Wikimedia Commons, CC BY-SA 4.0"],
  ["Kitob — bilim manbai", "Old Library, History Reading Room, 1964 (3926511550).jpg", "Eski kutubxona o‘quv zali (1964)"],
  ["Kimki bir ko‘ngli", "Islamic Manuscript by Muhammad Baqir al-Sabzevari- 1641 AD - 1050 A.H.jpg", "Qo‘lyozma (1641)"],
  ["Moziyga qaytib", "Shohi-Zinda majmuasi (Shah-i-Zinda, Шахи-Зинда).jpg", "Shohi Zinda, Samarqand — Wikimedia Commons, CC BY-SA 4.0"],
  ["Har kimki chuchuk", "Islamic Manuscript by Muhammad Jafar Sabzevari- محمد جعفر سبزواری ،روئت الهلال قبل از زوال.jpg", "Qadimiy qo‘lyozma"],
  ["Butun dunyo — sahna", "Francis Hayman (1708-1776) - The Wrestling Scene from 'As You Like It' - N06206 - National Gallery.jpg", "F. Xeyman, «Sizga yoqqanicha» sahnasi"],
  ["Har yaltiragan", "Ca' Rezzonico - Canal Grande da Palazzo Balbi a Rialto C.1722 - Canaletto.jpg", "Kanaletto, «Venetsiya, Katta kanal» (1722)"],
  ["Bu zamonlarning", "Charles Dickens- A Tale of Two Cities-With Illustrations by H K Browne, 1859.jpg", "Fiz, «Ikki shahar qissasi» (1859)"],
  ["Kim ko‘p o‘qisa", "Don Quixote 1.jpg", "G. Dore, «Don Kixot» uchun gravyura"],
  ["Eng kuchli ikki", "Battle of Borodino 1812.png", "«Borodino jangi, 1812»"],
  ["Insonda hamma", "Levitan Zolotaya Osen.jpg", "I. Levitan, «Oltin kuz» (1895)"],
  ["Dunyo hammani", "Sella da Ciandepinëi.jpg", "Alp tog‘lari — Wikimedia Commons, CC BY-SA 3.0"],
  ["Barcha hayvonlar", "Farm scene with horses, pigs and chickens by John Frederick Herring, Sr.jpg", "J. F. Xerring, «Ferma manzarasi»"],
  ["Barcha kattalar", "Sahara Night Sky (229876491).jpeg", "Sahro osmoni — Wikimedia Commons, CC BY-SA 3.0"],
  ["Bir joyda qolish", "John Tenniel Alice and the Knitting Sheep.jpeg", "J. Tenniel, «Alisa» uchun rasm (1871)"],
  ["Bilganingni", "Confucius and His Disciples Yanzi and Huizi at the Apricot Altar (Confucius).jpg", "Konfutsiy shogirdlari bilan — Xitoy rasmi"],
  ["Bizga berilgan", "A Scholar at his Desk (SM 441).png", "«Stol ustidagi olim» — jamoat mulki"],
  ["Ming chaqirimlik", "Zhang Lu-Laozi Riding an Ox (cropped).jpg", "Chjan Lu, «Ho‘kizga mingan Lao-szi»"],
  ["Ta’limning ildizi", "\"The School of Athens\" by Raffaello Sanzio da Urbino.jpg", "Rafael, «Afina maktabi» (1511)"],
  ["Har bir millatning", "Nizami's Divan - Nasta'liq calligraphy style.jpg", "Nasta’liq xati, qo‘lyozma"],
  ["Ikki til emas", "Southern dome of Bibi-Khanym Mosque, Samarkand, Uzbekistan (2025).jpg", "Bibixonim, Samarqand — Wikimedia Commons, CC BY-SA 4.0"],
  ["Kitob — bilim bulog‘i", "Old Library, History Reading Room, 1964 (3925726829).jpg", "Eski kutubxona o‘quv zali (1964)"],
  ["Yaxshilik qil", "Madeira The old man and the sea (2066611125).jpg", "Dengizdagi qayiq — Wikimedia Commons, CC BY-SA 2.0"],
  ["Butun inson donoligi", "Château d'If @ Baie de Marseille 01.jpg", "If qal’asi, Marsel — Wikimedia Commons, CC BY-SA 4.0"],
  ["Sevmoq yoki", "Cosette-sweeping-les-miserables-emile-bayard-1862.jpg", "E. Bayar, Kozetta (1862)"],
  ["Men qush emasman", "Haworth Moor in August - geograph.org.uk - 5900070.jpg", "Xouort yaylovlari — Wikimedia Commons, CC BY-SA 2.0"],
  ["Boy bo‘ydoq", "Houghton Typ 805.94.8320 - Pride and Prejudice, 1894, Hugh Thomson - superior dancing.jpg", "X. Tomson, «G‘urur va xurofot» uchun (1894)"],
  ["Do‘zax — sevishga", "St Panteleimon Russian Orthodox Church, Minneapolis 2018.jpg", "Pravoslav ibodatxonasi — Wikimedia Commons, CC BY-SA 4.0"],
  ["Orzuning ro‘yobga", "Night Skies at Little Sahara (49991333898).jpg", "Cho‘l ustidagi yulduzlar — jamoat mulki"],
  ["Barcha sayr", "Emigrants Crossing the Plains, or The Oregon Trail (Albert Bierstadt), 1869.jpg", "A. Birshtadt, «Uzoq yo‘l» (1869)"]
];
const photoUrl = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=360`;
const quoteArt0 = key => `<svg class="qart" viewBox="0 0 92 116" aria-hidden="true">${ART_DEFS}<g class="kb">${ART[key] || ART.book}</g><rect width="92" height="116" fill="url(#aVig)"/></svg>`;
const quoteArt = (key, text = '', author = '') => {
  const words = author.replace(/[«»"]/g, '').split(/\s+/).filter(w => /^[A-ZА-ЯЁO‘G‘SH]/.test(w));
  if (!author || /maqol/i.test(author) || !words.length) return quoteArt0(key);
  const last = words[words.length - 1].replace(/\.$/, ''), ini = (words.length > 1 ? words[0][0] : '') + last[0];
  return `<svg class="cameo" viewBox="0 0 112 140" aria-hidden="true">
    <defs><radialGradient id="cmIn" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#7a2a1c"/><stop offset=".7" stop-color="#3e120b"/><stop offset="1" stop-color="#1e0805"/></radialGradient></defs>
    <ellipse cx="56" cy="66" rx="50" ry="60" fill="url(#iGold)"/><ellipse cx="56" cy="66" rx="45" ry="55" fill="#2a1606"/>
    <ellipse cx="56" cy="66" rx="42" ry="52" fill="url(#cmIn)"/>
    <ellipse cx="56" cy="66" rx="37" ry="47" fill="none" stroke="#e6c06a" stroke-opacity=".45" stroke-dasharray="1.5 3"/>
    <path d="M36 30q20-10 40 0M36 102q20 10 40 0" fill="none" stroke="#e6c06a" stroke-opacity=".6" stroke-width="1.2"/>
    <text x="56" y="${ini.length > 1 ? 80 : 82}" text-anchor="middle" font-family="Great Vibes, cursive" font-size="${ini.length > 1 ? 44 : 52}" fill="url(#iGold)">${esc(ini)}</text>
    <path d="M10 118h92l-6 9 6 9H10l6-9z" fill="#8e2a22" stroke="#e6c06a" stroke-width=".8"/>
    <text x="56" y="131" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="${last.length > 9 ? 8.5 : 10}" letter-spacing="1" fill="#f6e3b0">${esc(last.toUpperCase())}</text>
  </svg>`; };

const ICON = {
  test: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9',
  book: 'M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z',
  cup: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
  audio: 'M3 14v-2a9 9 0 0 1 18 0v2M3 14h4v6H3zM17 14h4v6h-4z',
  chart: 'M3 3v18h18M7 15l4-4 3 3 5-6',
  key: 'M15 7a4 4 0 1 1-3.5 6H9v2H7v2H4v-3l6.5-6.5A4 4 0 0 1 15 7zM16 9h.01',
};

/* ---------- storage (browser only) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
};
const getKey = () => store.get('ks_key', '');
const hist = () => store.get('ks_hist', []);

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const corners = ['tl', 'tr', 'bl', 'br'].map(p => `<svg class="c ${p}" aria-hidden="true"><use href="#flour"/></svg>`).join('');
const initials = n => esc(String(n).split(' ').map(w => w[0]).slice(-2).join(''));
const gradeOf = (r, t) => { const g = t ? Math.round(10 * r / t) : 0; return [g, g === 10 ? '🤩' : g >= 8 ? '😄' : g >= 6 ? '🙂' : g >= 4 ? '😐' : g >= 2 ? '😞' : '😑']; };
const ICON_SOUND = on => on ? 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' : 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6';

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2800);
}
const FOOTER = `<footer class="credit">
  <svg class="cf l" aria-hidden="true"><use href="#flour"/></svg><svg class="cf r" aria-hidden="true"><use href="#flour"/></svg>
  <div class="cr-by">Created by</div>
  <div class="cr-name">
    <svg class="cn-orn l" viewBox="0 0 60 20" aria-hidden="true"><path d="M58 10H22c-6 0-8-6-13-6S2 8 4 11s7 2 6-1M22 10c-4 0-6 5-11 5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="58" cy="10" r="1.8" fill="currentColor"/></svg>
    <span class="cn-text">Alisher Shamshiyev</span>
    <svg class="cn-orn r" viewBox="0 0 60 20" aria-hidden="true"><path d="M58 10H22c-6 0-8-6-13-6S2 8 4 11s7 2 6-1M22 10c-4 0-6 5-11 5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="58" cy="10" r="1.8" fill="currentColor"/></svg>
  </div>
  <div class="cr-school"><span>✦</span> <b class="cs-text">Student of TIIAME</b> <span>✦</span></div>
  <div class="cr-tg">For questions: <a class="tg" href="https://t.me/aiisherbro" target="_blank" rel="noopener" aria-label="Telegram: @aiisherbro">
    <svg class="tg-emb" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="20" cy="20" r="15.5" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="1.5 2"/>
      <path d="M9 19.5 30 11l-4 19-6.5-5.2-3.4 3.4.4-5.2L27 14l-12.6 8.2z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>
    <span>@aiisherbro</span></a></div>
  <div class="cr-img">Rasmlar: Wikimedia Commons, Open Library · Musiqa: Pixabay</div>
</footer>`;
const KEY_JOKES = ['Sehrli kalit eshikni ochdi — kutubxonachi hatto qo‘rqib ketdi 😄', 'Boyo‘g‘li kalitni tekshirib, «zo‘r!» dedi 🦉',
  'Endi savollar sizdan qo‘rqadi 😎', 'Kalit tishlari joyida, qulf xursand 🗝️', 'Gemini salom aytdi va choy qo‘ydi ☕'];
const FUNNY = {
  quiz: ['Kutubxonachi chang bosgan javonlardan kitobingizni qidiryapti…', 'Boyo‘g‘li savollarni xatga o‘rab, yo‘lga chiqdi',
    'Sehrli pat o‘zi yozyapti — faqat siyohi tugab qolmasa bo‘ldi…', 'Sahifalar «meni ham so‘ra!» deb talashib qolishdi',
    'Shamni o‘chirmang, savollar qorong‘ida adashib qoladi', 'Muallifning o‘zidan maslahat so‘radik… hali javob bermadi',
    'Oson savollarni qiyinlashtirib, qiyinlarini… yana qiyinlashtiryapmiz', 'Ko‘zoynagingizni taqing — sehr boshlanmoqda',
    'Varaqlarni sanab bo‘lgach, nafasimizni rostlayapmiz…', 'Javoblarni ko‘chirib olishga urinmang, pat hammasini ko‘rib turibdi'],
  result: ['Ballaringizni oltin tarozida tortyapmiz', 'Sehrgar natijangizni qadimiy daftarga yozyapti…',
    'Konfetti tayyorlanmoqda… ehtimol', 'Boyo‘g‘li baholarni tekshirib chiqyapti', 'Muallif natijangizni eshitib, ko‘zoynagini to‘g‘rilab qo‘ydi'],
};
let funnyT = null;
/* an old parchment with a quill writing lines of ink, drawn in SVG; lines are random "handwriting" scribbles */
/* ---------- waiting screen: a quill really writes a short letter in script on burnt-edged parchment ---------- */
const LETTERS = {
  quiz: ['Aziz kitobxon,', 'kitobingiz sahifalaridan', 'eng sehrli savollarni', 'saralab yozmoqdamiz…', '— Kutubxonachi'],
  result: ['Javoblaringiz', 'oltin tarozida', 'birma-bir tortilmoqda,', 'natija tayyor bo’lmoqda…', '— Boyo’g’li pochtasi'],
};
function QUILL_SCENE(kind) {
  const L = LETTERS[kind] || LETTERS.quiz;
  const lines = L.map((t, i) => `<g class="ln"><clipPath id="lc${i}"><rect class="lcr" x="40" y="${50 + i * 34 - 34}" width="0" height="46"/></clipPath>
      <text class="hand${i === L.length - 1 ? ' sign' : ''}" x="${i === L.length - 1 ? 330 : 46}" y="${50 + i * 34}" ${i === L.length - 1 ? 'text-anchor="end"' : ''} clip-path="url(#lc${i})">${esc(t)}</text></g>`).join('');
  return `<div class="quill-scene" aria-hidden="true"><svg viewBox="0 0 380 240">
    <defs>
      <filter id="burn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="7"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter>
      <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="2" result="n"/><feColorMatrix in="n" values="0 0 0 0 .45 0 0 0 0 .32 0 0 0 0 .15 0 0 0 .18 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      <radialGradient id="pg" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="#fbf0d2"/><stop offset=".55" stop-color="#ecd7a4"/><stop offset=".85" stop-color="#c99f5c"/><stop offset="1" stop-color="#7a4f1e"/></radialGradient>
      <radialGradient id="ink" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1a0f05"/><stop offset=".7" stop-color="#2b1a0b"/><stop offset="1" stop-color="#2b1a0b" stop-opacity="0"/></radialGradient>
      <linearGradient id="feather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#efe3c8"/><stop offset="1" stop-color="#c9b48a"/></linearGradient>
      <radialGradient id="iwGlass" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#4a5a7a"/><stop offset=".35" stop-color="#1d2538"/><stop offset=".8" stop-color="#0a0d16"/><stop offset="1" stop-color="#05060a"/></radialGradient>
      <radialGradient id="iwInk" cx=".45" cy=".25" r=".9"><stop offset="0" stop-color="#1a2a55"/><stop offset=".5" stop-color="#0b1230"/><stop offset="1" stop-color="#03040a"/></radialGradient>
      <linearGradient id="iwBrass" x1="0" x2="1"><stop offset="0" stop-color="#5a3a12"/><stop offset=".25" stop-color="#c9963f"/><stop offset=".45" stop-color="#fff0c0"/><stop offset=".6" stop-color="#d9a84a"/><stop offset="1" stop-color="#4a2e0e"/></linearGradient>
      <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stop-color="#1b2433"/><stop offset=".35" stop-color="#3b4a63"/><stop offset=".5" stop-color="#9fb2cf" stop-opacity=".7"/><stop offset=".65" stop-color="#2c3850"/><stop offset="1" stop-color="#121822"/></linearGradient>
    </defs>
    <g filter="url(#burn)"><rect x="14" y="12" width="352" height="214" rx="6" fill="#3a200b"/><rect x="18" y="16" width="344" height="206" rx="5" fill="url(#pg)"/></g>
    <rect x="18" y="16" width="344" height="206" fill="#000" filter="url(#paper)" opacity=".9"/>
    <g stroke="#8a6a32" stroke-opacity=".16">${[0, 1, 2, 3, 4].map(i => `<line x1="40" x2="340" y1="${54 + i * 34}" y2="${54 + i * 34}"/>`).join('')}</g>
    <ellipse cx="318" cy="70" rx="10" ry="7" fill="url(#ink)" opacity=".55"/><circle cx="332" cy="80" r="1.8" fill="#2b1a0b" opacity=".5"/>
    ${lines}
    <g transform="translate(24 176)">
      <ellipse cx="23" cy="42" rx="27" ry="5.5" fill="#2a1606" opacity=".45"/><ellipse cx="23" cy="41.5" rx="20" ry="3.2" fill="#000" opacity=".35"/>
      <path d="M2 29 C2 18 9 14.5 14 13.5 L32 13.5 C37 14.5 44 18 44 29 C44 37.5 35 41 23 41 C11 41 2 37.5 2 29 Z" fill="url(#iwGlass)"/>
      <path d="M5 30 C5 24 10 21 23 21 C36 21 41 24 41 30 C41 36 34 38.6 23 38.6 C12 38.6 5 36 5 30 Z" fill="url(#iwInk)" opacity=".92"/>
      <path d="M7 24 C9 19 13 17 17 16.4" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M8.5 28 C8.5 32 10.5 35 13.5 36.5" stroke="#cfe0ff" stroke-opacity=".22" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M36 18.5 C39 21 40.5 24 40.6 27" stroke="#fff" stroke-opacity=".25" stroke-width="1" fill="none"/>
      <path d="M15 14 L13 40 M23 14 V41 M31 14 L33 40" stroke="#fff" stroke-opacity=".06" stroke-width="1"/>
      <path d="M2.4 30.5 C4 38 12 41 23 41 C34 41 42 38 43.6 30.5 L43.6 32.8 C42 39.8 34 43.2 23 43.2 C12 43.2 4 39.8 2.4 32.8 Z" fill="url(#iwBrass)"/>
      <path d="M4 34.6 C8 39.6 16 41.4 23 41.4 C30 41.4 38 39.6 42 34.6" stroke="#5a3a12" stroke-width=".5" fill="none" stroke-dasharray="1.2 1.6"/>
      <path d="M11 14.6 C11 12 13 11.4 15 11.4 L31 11.4 C33 11.4 35 12 35 14.6 C35 16.2 30 17 23 17 C16 17 11 16.2 11 14.6 Z" fill="url(#iwBrass)"/>
      ${[14, 19, 23, 27, 32].map(x => `<circle cx="${x}" cy="${x === 23 ? 15.6 : 15.2}" r=".75" fill="#fff3c9" opacity=".8"/>`).join('')}
      <rect x="14" y="4.5" width="18" height="7.5" rx="1.2" fill="url(#iwBrass)"/>
      <path d="M14 7 H32 M14 9.6 H32" stroke="#6b4a18" stroke-width=".55" opacity=".8"/>
      <path d="M16 4.6 v7.2" stroke="#fff6d6" stroke-opacity=".55" stroke-width="1"/>
      <ellipse cx="23" cy="4.8" rx="9.6" ry="2.8" fill="url(#iwBrass)"/><ellipse cx="23" cy="4.8" rx="7.6" ry="2" fill="#07080d"/>
      <ellipse cx="21" cy="4.4" rx="3.2" ry=".7" fill="#6a7fae" opacity=".55"/>
      <path d="M30.6 5.6 C31.4 7.4 31.2 9.6 30.8 11.2" stroke="#0b0d14" stroke-width="1.2" stroke-linecap="round" fill="none"/>
      <circle cx="30.8" cy="11.6" r=".9" fill="#0b0d14"/>
    </g>
    <g class="quill"><g transform="rotate(-32) translate(-3 -96)">
      <path d="M0 96 L3 72 C-16 52 -10 14 22 0 C18 22 20 46 8 70 Z" fill="url(#feather)" stroke="#a8946c" stroke-width=".8"/>
      <path d="M3 72 C10 48 15 24 22 0" fill="none" stroke="#8a7a5a" stroke-width="1"/>
      ${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${5 + k * 2.4} ${64 - k * 10} l${-9 + k} ${-6}" stroke="#bfae88" stroke-width=".6"/>`).join('')}
      <path d="M0 96 L3 72" stroke="#1a0f05" stroke-width="2.2" stroke-linecap="round"/></g></g>
    <circle cx="336" cy="196" r="13" fill="#8e2a22"/><circle cx="336" cy="196" r="8.5" fill="none" stroke="#5a1410" stroke-width="1.2"/>
    <text x="336" y="200" text-anchor="middle" font-family="Almendra,serif" font-size="11" fill="#f1c9a0" opacity=".85">K</text>
  </svg></div>`;
}
function animateQuill() {
  const svg = document.querySelector('.quill-scene svg'); if (!svg) return;
  const texts = [...svg.querySelectorAll('.hand')], rects = [...svg.querySelectorAll('.lcr')], quill = svg.querySelector('.quill');
  const go = () => {
    const W = texts.map(t => { try { return t.getComputedTextLength(); } catch (e) { return 200; } });
    const X0 = texts.map((t, i) => t.classList.contains('sign') ? 330 - W[i] : 46);
    rects.forEach((r, i) => { r.setAttribute('x', X0[i] - 4); });
    const speed = .11, gap = 420, dip = 900;                     // px per ms; pause between lines; inkwell dip
    const starts = []; let acc = 600;
    W.forEach((w, i) => { starts.push(acc); acc += w / speed + gap + (i === 1 || i === 3 ? dip : 0); });
    const total = acc + 2600; let t0 = performance.now();
    const ink = { x: 46, y: 182 };
    (function frame(t) {
      if (!document.body.contains(svg)) return;
      let e = Math.max(0, t - t0); if (e > total) { t0 = t; e = 0; }
      let px = ink.x, py = ink.y, writing = false;
      for (let i = 0; i < W.length; i++) {
        const k = Math.min(1, Math.max(0, (e - starts[i]) / (W[i] / speed)));
        rects[i].setAttribute('width', k > 0 ? W[i] * k + 6 : 0);
        const y = 50 + i * 34;
        if (e >= starts[i] && k < 1) { px = X0[i] + W[i] * k; py = y - 4 + Math.sin(e / 38) * 3.2; writing = true; }
        else if (k >= 1 && (i === W.length - 1 || e < starts[i + 1])) {
          // travelling to the next line (or back to the inkwell)
          const next = i + 1 < W.length ? { x: X0[i + 1], y: 50 + (i + 1) * 34 } : ink;
          const segEnd = i + 1 < W.length ? starts[i + 1] : total - 1800, segStart = starts[i] + W[i] / speed;
          const f = Math.min(1, (e - segStart) / Math.max(1, segEnd - segStart)), ease = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          const dipping = (i === 1 || i === 3) && f < .6;
          const tx = dipping ? ink.x : next.x, ty = dipping ? ink.y : next.y;
          px = X0[i] + W[i] + (tx - X0[i] - W[i]) * ease; py = y + (ty - y) * ease - Math.sin(ease * Math.PI) * 18;
        }
      }
      if (e > total - 1800) { const f = (e - (total - 1800)) / 1800; svg.style.opacity = 1 - Math.max(0, f - .6) * 2.5; } else svg.style.opacity = 1;
      quill.setAttribute('transform', `translate(${px} ${py}) rotate(${writing ? Math.sin(e / 90) * 2 : 0})`);
      requestAnimationFrame(frame);
    })(t0);
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);
}
function render(html, footer) {
  clearInterval(funnyT);
  $app.innerHTML = `<div class="fade" style="display:flex;flex-direction:column;gap:16px">${html}</div>${footer ? FOOTER : ''}`; window.scrollTo(0, 0);
  FX.loadCovers($app);
  $app.querySelectorAll('.grid,.list').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 12))));
}
const words = s => esc(s).split(' ').map((w, k) => `<span style="--k:${k}">${w}</span>`).join(' ');
function loading(text, music, kind = music ? 'quiz' : 'result') {
  FX.bgm.stop(); if (music) FX.music.start(); else FX.music.stop();
  const lines = FUNNY[kind].slice().sort(() => Math.random() - .5);
  render(`${QUILL_SCENE(kind)}
    <h2 class="center wait-title"><span class="wt-orn">❦</span>${esc(text)}<span class="wt-orn r">❦</span></h2>
    <p class="whisper" id="funny">${words(lines[0])}</p>`, true);
  animateQuill();
  let i = 0;
  funnyT = setInterval(() => { const el = document.getElementById('funny'); if (!el) return clearInterval(funnyT);
    el.classList.add('out'); setTimeout(() => { el.innerHTML = words(lines[++i % lines.length]); el.classList.remove('out'); }, 600); }, 4200);
}
function setTab(name) {
  document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === name));
  document.getElementById('tabbar').classList.toggle('hidden', name === 'quiz');
}
/* ---------- illustrated, engraved-gold icons (original drawings) ---------- */
const ILL = {
  wand: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M10 56L42 24M13 58L44 27" /><path d="M10 56l3 2M40 26l4 4M33 33l4 4M35 31l4 4" />
      <path d="M14 52l2 2M18 48l2 2M22 44l2 2M26 40l2 2" class="hatch"/>
      <path d="M50 6l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" class="fillg"/>
      <path d="M50 1v3M50 25v3M38 15h3M60 15h3M42 7l2 2M58 23l-2-2" class="hatch"/>
      <circle cx="58" cy="32" r="1" class="dot"/><circle cx="36" cy="8" r="1" class="dot"/></g></svg>`,
  book: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M6 46c9-5 18-5 26 1 8-6 17-6 26-1V52c-9-5-18-5-26 1-8-6-17-6-26-1z"/>
      <path d="M32 47v6"/><path d="M8 44c8-4 16-4 24 1M32 45c8-5 16-5 24-1"/>
      <path d="M11 41c6-3 13-3 19 1M11 38c6-3 13-3 19 1M34 42c6-4 13-4 19-1M34 39c6-4 13-4 19-1" class="hatch"/>
      <path d="M28 30c-5-6-12-6-16-2 4 0 7 2 9 5 2-3 4-3 7-3zM36 22c4-6 10-7 14-4-4 1-6 3-7 6-2-2-4-2-7-2z"/>
      <path d="M17 29c3 0 5 1 7 3M41 19c2 0 4 1 5 2" class="hatch"/>
      <circle cx="42" cy="31" r="1" class="dot"/><circle cx="23" cy="20" r="1" class="dot"/><circle cx="52" cy="28" r="1" class="dot"/></g></svg>`,
  potion: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M26 6h12v8H26z"/><path d="M28 6v8M32 6v8M36 6v8" class="hatch"/>
      <path d="M27 14h10v8c8 3 13 10 13 18 0 10-8 17-18 17s-18-7-18-17c0-8 5-15 13-18z"/>
      <path d="M16 40c5-3 11 1 16-1s11-4 16 0"/>
      <path d="M18 45h28M19 49h26M22 53h20" class="hatch"/>
      <path d="M21 30c-2 4-3 7-3 10" class="hatch"/>
      <circle cx="27" cy="34" r="1.6"/><circle cx="35" cy="30" r="1.1"/><circle cx="31" cy="24" r=".9"/></g></svg>`,
  key: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M23 26c-8-10-18-10-20-4 4-1 7 0 9 2-4 0-7 2-8 5 4-2 8-1 11 1-3 1-5 3-5 6 5-4 10-5 14-3"/>
      <path d="M41 26c8-10 18-10 20-4-4-1-7 0-9 2 4 0 7 2 8 5-4-2-8-1-11 1 3 1 5 3 5 6-5-4-10-5-14-3"/>
      <path d="M10 23c4 0 7 1 10 4M54 23c-4 0-7 1-10 4M9 30c4-1 7 0 10 2M55 30c-4-1-7 0-10 2" class="hatch"/>
      <circle cx="32" cy="24" r="8"/><circle cx="32" cy="24" r="4"/>
      <path d="M30 32v24h4V32M34 47h6v3h-6M34 52h4v3h-4"/>
      <circle cx="48" cy="12" r="1" class="dot"/><circle cx="15" cy="42" r="1" class="dot"/></g></svg>`,
  scroll: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M12 12h30c3 0 5 2 5 5v32H16c-3 0-5-2-5-5V15c0-2 0-3 1-3z"/>
      <path d="M10 12c-3 0-4 2-4 4s1 4 4 4h3v-5c0-2-1-3-3-3z"/>
      <path d="M17 22h22M17 27h20M17 32h22M17 37h14" class="hatch"/>
      <path d="M58 4c-10 4-16 14-18 26l2 1c4-10 10-18 16-27z"/><path d="M55 8l-5 1M52 12l-5 1M49 17l-4 1" class="hatch"/>
      <path d="M40 30l-2 7"/>
      <path d="M42 50c0-5 3-7 7-7s7 2 7 7v6H42zM44 40h10v3H44z"/><path d="M44 52h10M44 55h10" class="hatch"/></g></svg>`,
  gramo: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M8 44h36v14H8zM8 47h36M8 55h36"/><path d="M12 50h28M12 52h28" class="hatch"/>
      <ellipse cx="25" cy="43" rx="14" ry="2.4"/>
      <path d="M36 43V34l2-4M37 31l7-5c2-10 8-18 16-20 2 8-2 18-10 24z"/>
      <ellipse cx="55" cy="17" rx="5.5" ry="11.5" transform="rotate(38 55 17)"/>
      <path d="M46 24c2-6 5-11 10-14M44 27c3-4 6-7 11-9" class="hatch"/>
      <path d="M14 30c1.6 0 2.6 1 2.6 2.6S15.6 35 14 35s-2.6-1-2.6-2.4V22l5.4-1.6M24 22c1.3 0 2.2.8 2.2 2s-.9 2.1-2.2 2.1-2.2-.8-2.2-2V15l4.4-1.2"/></g></svg>`,
  orb: `<svg viewBox="0 0 64 64"><g class="eng"><circle cx="32" cy="28" r="18"/><path d="M20 20c3-5 8-8 14-8" class="hatch"/><path d="M24 30c4 4 12 4 16 0M27 24c3 2 7 2 10 0" class="hatch"/>
    <path d="M18 46h28l4 10H14z"/><path d="M20 51h24" class="hatch"/><path d="M44 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" class="fillg"/><circle cx="30" cy="26" r="1.2" class="dot"/></g></svg>`,
  paper: `<svg viewBox="0 0 64 64"><g class="eng">
      <path d="M10 12h40v40c0 3 2 5 5 5H15c-3 0-5-2-5-5z"/><path d="M50 22h6v30c0 3-2 5-5 5"/>
      <path d="M16 18h28M16 22h28" /><path d="M16 29h12v10H16z" class="fillg"/>
      <path d="M32 30h12M32 34h12M32 38h12M16 44h28M16 48h22" class="hatch"/>
      <circle cx="56" cy="10" r="1" class="dot"/><path d="M58 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" class="fillg"/></g></svg>`,
};
const LOCK = `<svg viewBox="0 0 20 20" aria-hidden="true" class="lock"><rect x="4" y="9" width="12" height="9" rx="1.6" fill="none" stroke="#d9b45f" stroke-width="1.3"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="#d9b45f" stroke-width="1.3"/><path d="M10 12.5v2.5" stroke="#d9b45f" stroke-width="1.3"/></svg>`;
const backBtn = (to = '#home') => `<button class="back" onclick="location.hash='${to}'">‹ Orqaga</button>`;
const tile = (icon, title, sub, onclick, cls = '') => `
  <button class="tile ill ${cls}" onclick="${onclick}">
    ${['tl', 'tr', 'bl', 'br'].map(p => `<svg class="fl ${p}" aria-hidden="true"><use href="#flour"/></svg>`).join('')}
    ${cls.includes('soon') ? `<span class="tlock">${LOCK}</span>` : `<span class="tstar" aria-hidden="true"><svg><use href="#spark"/></svg></span>`}
    <span class="icon-ill" aria-hidden="true">${ILL[icon] || ''}</span>
    <span class="tt"><b>${title}</b>${sub ? `<small>${sub}${cls.includes('soon') ? ` <i class="lk">${LOCK}</i>` : ''}</small>` : ''}</span>
  </button>`;
function toggleSound(btn) { FX.setMuted(!FX.muted); if (!FX.muted) FX.bgm.play(); if (btn) btn.innerHTML = svg(ICON_SOUND(!FX.muted)); if (!FX.muted) FX.play('tap'); toast(FX.muted ? 'Ovoz o‘chirildi' : 'Ovoz yoqildi'); }

/* ---------- AI (Gemini, called straight from the browser) ---------- */
const FOCUS = ['bosh va ikkinchi darajali qahramonlar', 'voqealar joyi va vaqti', 'kitob boshlanishi', 'kitob o‘rtasidagi burilish nuqtalari',
  'kitob yakuni', 'qahramonlar o‘rtasidagi munosabatlar', 'muallifning asosiy g‘oyalari', 'ramzlar va detallar', 'sabab-oqibat bog‘liqliklari',
  'qahramonlarning qarorlari va ularning natijasi', 'kitobdagi muhim tushunchalar va misollar', 'kam e’tibor beriladigan, lekin muhim tafsilotlar'];
const askedKey = t => 'ks_asked_' + String(t).toLowerCase().replace(/\s+/g, ' ').trim();
const PROMPT = (title, author, count, level, avoid, focus) => `«${title}»${author ? ` (${author})` : ''} kitobi bo‘yicha ${count} ta test savoli tuz.
Bu safar asosan quyidagilarga e’tibor qarat: ${focus.join('; ')}. Har safar yangi, boshqacha savollar bo‘lsin.
${avoid.length ? `Bu savollar avval berilgan — ularni va ularga o‘xshashlarini TAKRORLAMA:\n${avoid.map(q => '- ' + q).join('\n')}\n` : ''}
Daraja — ${{ oson: 'oson: asosiy qahramonlar, voqea joyi, asosiy syujet yoki asosiy g‘oyalar', orta: 'o‘rta: voqealar ketma-ketligi, sabab-oqibat, asosiy tushunchalar', qiyin: 'qiyin: chuqur g‘oya, ramzlar, nozik tafsilotlar va ularning ma’nosi' }[level]}.
Talablar:
- O‘zbek tilida (lotin), savol qisqa (1 jumla) va ma’noli bo‘lsin, kitobni haqiqatan o‘qiganini tekshirsin.
- Har savolda 4 ta variant, faqat bittasi to‘g‘ri; noto‘g‘rilari ishonarli bo‘lsin.
- Faqat ishonchli biladigan faktlardan foydalan. Ishonching komil bo‘lmagan tafsilotni so‘rama.
- Agar bu kitobni yaxshi bilmasang yoki bunday kitob yo‘q bo‘lsa, faqat [] qaytar.
- Kitobdan uzun parcha ko‘chirma.
- "explanation" — 1 jumlali izoh.
Faqat JSON qaytar, boshqa hech narsa yozma:
[{"q":"...","options":["...","...","...","..."],"answer":0,"explanation":"..."}]`;

const FEEDBACK = (title, author, right, total, log) => {
  const wrong = log.filter(x => !x.ok), timeouts = log.filter(x => x.timeout).length;
  const fastWrong = log.filter(x => !x.ok && !x.timeout && x.secs <= 4).length, avg = Math.round(log.reduce((s, x) => s + x.secs, 0) / Math.max(1, log.length));
  return `Sen — eski sehrli kutubxonaning mehribon, lekin talabchan kutubxonachisisan. O‘quvchi «${title}»${author ? ` (${author})` : ''} kitobi bo‘yicha test yechdi: ${right}/${total} to‘g‘ri.
O‘rtacha javob vaqti: ${avg} soniya. Vaqti tugab qolgan savollar: ${timeouts}. 4 soniyadan tez berib, xato chiqqan javoblar: ${fastWrong}.
Xato qilgan savollari:
${wrong.map(w => `- ${w.q} (to‘g‘ri javob: ${w.right})`).join('\n') || '- yo‘q'}

O‘zbek tilida (lotin), 6-8 jumladan iborat do‘stona, hazilomuz «dakki» xat yoz:
- Natijaga qarab ohangni tanla: yuqori bo‘lsa — chin dildan maqta, lekin dimog‘i ko‘tarilmasin deb hazillash; o‘rtacha bo‘lsa — yumshoq dakki ber; past bo‘lsa — kulgili tarzda koyi, ammo ruhlantir.
- Agar tez javob berib xato qilgan bo‘lsa, «kutishga sabringiz yetmagan edi — endi kitobni oxirigacha o‘qib chiqing» degan ma’noda hazil qil. Vaqti tugagan bo‘lsa, shoshmaslik va diqqat haqida eslat.
- Kitobning qaysi qism yoki mavzularini qayta o‘qishi kerakligini aniq ayt (faqat ishonchli biladiganlaringni nomla).
- Hammasi to‘g‘ri bo‘lsa, keyingi o‘qish uchun bitta o‘xshash kitob tavsiya qil.
- Haqorat qilma, iliq va samimiy bo‘l. Oxirida qisqa dalda so‘zi bilan tugat. Faqat xat matnini yoz, sarlavhasiz.`;
};

class AIError extends Error {}
/* Free-tier quotas differ per model and per key. We ask Google which Flash models this key can use,
   and when one answers 429 (quota) we quietly move to the next one. The model that worked is remembered. */
const API = 'https://generativelanguage.googleapis.com/v1beta';
let MODELS = null;
async function modelList(key) {
  if (MODELS) return MODELS;
  const pref = [store.get('ks_model', ''), GEMINI_MODEL].filter(Boolean);
  let found = [];
  try {
    const r = await fetch(`${API}/models?pageSize=200`, { headers: { 'x-goog-api-key': key } });
    if (r.ok) {
      const d = await r.json();
      found = (d.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
        .map(m => m.name.replace('models/', ''))
        .filter(n => /^gemini-[\d.]+-flash(-lite)?(-latest)?$/.test(n) || /^gemini-flash(-lite)?-latest$/.test(n))
        .sort((x, y) => {
          const v = n => parseFloat((n.match(/gemini-([\d.]+)/) || [0, 0])[1]) || 0;
          const lite = n => n.includes('lite') ? 1 : 0;
          return lite(x) - lite(y) || v(y) - v(x);
        });
    }
  } catch (e) {}
  MODELS = [...new Set([...pref, ...found, 'gemini-flash-latest', 'gemini-flash-lite-latest'])];
  return MODELS;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function ask(prompt, maxTokens, creative) {
  const key = getKey();
  if (!key) throw new AIError('NO_KEY');
  const models = await modelList(key);
  let lastStatus = 0, lastMsg = '';
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const v3 = /gemini-(3|[4-9])/.test(model);
      const cfg = { maxOutputTokens: maxTokens, ...(v3 ? { thinkingConfig: { thinkingLevel: 'low' } } : { thinkingConfig: { thinkingBudget: 0 } }),
        ...(creative ? { temperature: 1.0, topP: 0.97, seed: Math.floor(Math.random() * 1e9) } : {}) };
      let res;
      try {
        res = await fetch(`${API}/models/${model}:generateContent`, { method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: cfg }) });
      } catch (e) { throw new AIError('Internetga ulanib bo‘lmadi. Aloqani tekshiring.'); }
      if (res.ok) {
        store.set('ks_model', model);
        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        return parts.filter(p => !p.thought).map(p => p.text || '').join('');
      }
      lastStatus = res.status;
      let body = {}; try { body = await res.json(); } catch (e) {}
      lastMsg = body?.error?.message || '';
      if (res.status === 401 || res.status === 403 || /API key not valid|API_KEY_INVALID/i.test(lastMsg)) throw new AIError('BAD_KEY');
      if (res.status === 429) {
        // "limit: 0" or a daily quota → this model is closed for this key, try the next one now
        const retry = (body?.error?.details || []).find(d => d.retryDelay)?.retryDelay;
        const secs = retry ? parseFloat(retry) : 0;
        if (attempt === 0 && secs && secs <= 12 && !/limit: 0|PerDay/i.test(lastMsg)) { await sleep(secs * 1000 + 300); continue; }
        break;
      }
      if (res.status === 404 || res.status === 400) break;          // model unknown / option unsupported → next model
      await sleep(1500 * (attempt + 1));                              // 500/503: busy, try again once
    }
  }
  if (lastStatus === 429) throw new AIError('LIMIT');
  throw new AIError('Google AI hozir band. Birozdan keyin qayta urinib ko‘ring.');
}

async function makeQuestions(book, level, count) {
  const asked = store.get(askedKey(book.title), []);
  const focus = FOCUS.slice().sort(() => Math.random() - .5).slice(0, 3);
  const text = await ask(PROMPT(book.title, book.author, count, level, asked.slice(0, 40), focus), 6000, true);
  const m = text.match(/\[[\s\S]*\]/);
  let items;
  try { items = JSON.parse(m ? m[0] : text); } catch (e) { throw new AIError('AI javobi tushunarsiz chiqdi. Qayta urinib ko‘ring.'); }
  const out = [];
  for (const it of items) {
    const opts = (it.options || []).slice(0, 4).map(String), ans = +it.answer;
    if (opts.length !== 4 || !(ans >= 0 && ans < 4)) continue;
    const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    out.push({ q: String(it.q), options: order.map(i => opts[i]), answer: order.indexOf(ans), explanation: String(it.explanation || '') });
  }
  const seen = new Set(asked.map(s => s.toLowerCase()));
  const fresh = out.filter(q => !seen.has(q.q.toLowerCase()));
  const pick = (fresh.length >= Math.min(count, out.length) ? fresh : out.sort((x, y) => seen.has(x.q.toLowerCase()) - seen.has(y.q.toLowerCase()))).slice(0, count);
  if (pick.length) store.set(askedKey(book.title), [...pick.map(q => q.q), ...asked].slice(0, 80));
  if (pick.length) return pick;
  if (!out.length) throw new AIError('AI bu kitobni yaxshi tanimadi. Nomi va muallifini to‘liq, to‘g‘ri yozib qayta urinib ko‘ring.');
  return out.slice(0, count);
}

const HOURGLASS = `<svg class="hg" viewBox="0 0 120 160" aria-hidden="true">${ART_DEFS}
  <defs><linearGradient id="hgG" x1="0" x2="1"><stop offset="0" stop-color="#7a5522"/><stop offset=".5" stop-color="#f3d98e"/><stop offset="1" stop-color="#7a5522"/></linearGradient>
    <clipPath id="hgTop"><path d="M30 26h60c0 26-22 34-28 52h-4C52 60 30 52 30 26z"/></clipPath>
    <clipPath id="hgBot"><path d="M58 82h4c6 18 28 26 28 52H30c0-26 22-34 28-52z"/></clipPath></defs>
  <circle cx="60" cy="80" r="58" fill="url(#aGlow)" opacity=".5" class="flick"/>
  <path d="M30 26h60c0 26-22 34-28 52v4c6 18 28 26 28 52H30c0-26 22-34 28-52v-4C52 60 30 52 30 26z" fill="rgba(255,250,235,.18)" stroke="#e9d6a6" stroke-width="1.5"/>
  <g clip-path="url(#hgTop)"><rect class="sandTop" x="20" y="40" width="80" height="60" fill="#e7b75a"/></g>
  <g clip-path="url(#hgBot)"><rect class="sandBot" x="20" y="120" width="80" height="60" fill="#e7b75a"/></g>
  <line class="stream" x1="60" y1="78" x2="60" y2="132" stroke="#f3c96c" stroke-width="2" stroke-dasharray="3 4"/>
  <rect x="18" y="14" width="84" height="12" rx="3" fill="url(#hgG)"/><rect x="18" y="134" width="84" height="12" rx="3" fill="url(#hgG)"/>
  <rect x="22" y="26" width="5" height="108" fill="url(#hgG)"/><rect x="93" y="26" width="5" height="108" fill="url(#hgG)"/>
  ${TWINKLE(10, 40, 0)}${TWINKLE(110, 60, 1.2)}${TWINKLE(14, 120, 2.1)}
</svg>`;
const INKBLOT = `<svg class="hg" viewBox="0 0 120 160" aria-hidden="true">${ART_DEFS}
  <circle cx="60" cy="86" r="56" fill="url(#aGlow)" opacity=".35" class="flick"/>
  <path d="M30 120c-8-10 2-20 12-16 0-14 18-20 26-8 10-8 26 0 20 14 12 2 12 18 0 20-4 10-20 10-26 4-8 8-26 4-24-6-10 2-14-2-8-8z" fill="#2b1a0b"/>
  <circle cx="98" cy="102" r="4" fill="#2b1a0b"/><circle cx="24" cy="100" r="3" fill="#2b1a0b"/><circle cx="88" cy="140" r="2.5" fill="#2b1a0b"/>
  <g transform="rotate(-35 60 60)"><path d="M58 104 L62 78 C48 56 54 26 78 14 C76 36 76 60 66 80 Z" fill="#f3ead6" stroke="#9b8a6a"/>
  <path d="M62 78 C68 56 72 36 78 14" fill="none" stroke="#8a7a5a"/><path d="M58 104 L62 78" stroke="#2b1a0b" stroke-width="2"/></g>
</svg>`;
let errT = null;
function aiErrorScreen(e, retry) {
  FX.music.stop(); FX.bgm.play(); clearInterval(errT);
  if (e.message === 'NO_KEY') { location.hash = '#settings'; toast('Avval bepul Gemini kalitingizni kiriting'); return; }
  if (e.message === 'BAD_KEY') { location.hash = '#settings'; toast('Kalit noto‘g‘ri yoki faol emas. Tekshirib qayta kiriting.'); return; }
  const limit = e.message === 'LIMIT';
  const title = limit ? 'Sehr kuchi biroz tindi…' : 'Siyoh to‘kilib ketdi!';
  const text = limit
    ? 'Google’ning bepul kvotasi shu daqiqa uchun tugadi. Qum soati to‘lishi bilan o‘zim qayta urinaman — choy ichib keling ☕'
    : (e.message || 'Nimadir xato ketdi');
  const tips = limit ? `<ul class="err-tips">
      <li>Savollar sonini <b>5</b> yoki <b>10</b> ta qiling — kamroq kuch sarflanadi</li>
      <li>Bir necha daqiqa kutsangiz, limit o‘zi tiklanadi</li>
      <li>Kunlik limit tugagan bo‘lsa, ertaga yana to‘ladi</li></ul>` : '';
  render(`${backBtn('#books')}
    <section class="parch errcard center">${corners}<div class="ribbon">${limit ? 'TANAFFUS' : 'XATOLIK'}</div>
      ${limit ? HOURGLASS : INKBLOT}
      <h2 class="err-title">${title}</h2>
      <p class="err-text">${esc(text)}</p>${tips}
    </section>
    <button class="btn wide" id="retry"><span id="retryTxt">QAYTA URINISH</span></button>`);
  const btn = document.getElementById('retry'), txt = document.getElementById('retryTxt');
  btn.onclick = () => { clearInterval(errT); retry(); };
  if (limit) {
    let left = 45; btn.style.setProperty('--p', 0);
    errT = setInterval(() => {
      if (!document.body.contains(btn)) return clearInterval(errT);
      left--; btn.style.setProperty('--p', (45 - left) / 45);
      txt.textContent = left > 0 ? `QAYTA URINISH · ${left}` : 'URINYAPMIZ…';
      if (left <= 0) { clearInterval(errT); retry(); }
    }, 1000);
    txt.textContent = `QAYTA URINISH · ${left}`;
  }
}

/* score medallion: a gold coin with the points; a white owl flies in, lands on it, blinks, then circles and flies away */
const OWL = `<svg class="owl" viewBox="0 0 80 70" aria-hidden="true">
  <defs><radialGradient id="owlB" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#eef0f2"/><stop offset="1" stop-color="#c9ccd2"/></radialGradient>
    <radialGradient id="owlE" cx=".4" cy=".35" r=".6"><stop offset="0" stop-color="#fff6b0"/><stop offset=".55" stop-color="#f2c21b"/><stop offset="1" stop-color="#b07a05"/></radialGradient></defs>
  <g class="wing wl"><path d="M28 34 C10 26 2 36 0 48 C8 42 14 44 20 48 C22 42 26 40 30 42 Z" fill="url(#owlB)" stroke="#aab0b8" stroke-width=".6"/>
    <path d="M6 44l4-3M12 44l3-4M18 45l2-4" stroke="#9aa0a8" stroke-width=".7"/></g>
  <g class="wing wr"><path d="M52 34 C70 26 78 36 80 48 C72 42 66 44 60 48 C58 42 54 40 50 42 Z" fill="url(#owlB)" stroke="#aab0b8" stroke-width=".6"/>
    <path d="M74 44l-4-3M68 44l-3-4M62 45l-2-4" stroke="#9aa0a8" stroke-width=".7"/></g>
  <ellipse cx="40" cy="46" rx="15" ry="18" fill="url(#owlB)" stroke="#b9bec5" stroke-width=".6"/>
  <g fill="#7d838c" opacity=".7"><path d="M34 44l2 1-2 1zM44 48l2 1-2 1zM38 54l2 1-2 1zM46 42l2 1-2 1zM33 52l2 1-2 1z"/></g>
  <g class="head"><ellipse cx="40" cy="27" rx="15" ry="13" fill="url(#owlB)" stroke="#b9bec5" stroke-width=".6"/>
    <path d="M27 24c4-5 9-6 13-3 4-3 9-2 13 3" fill="none" stroke="#cfd3d8" stroke-width="1.2"/>
    <g class="eyes"><circle cx="34" cy="27" r="5" fill="url(#owlE)"/><circle cx="46" cy="27" r="5" fill="url(#owlE)"/>
      <circle cx="34.6" cy="27.4" r="2.3" fill="#120c04"/><circle cx="46.6" cy="27.4" r="2.3" fill="#120c04"/><circle cx="35.4" cy="26.2" r=".8" fill="#fff"/><circle cx="47.4" cy="26.2" r=".8" fill="#fff"/></g>
    <g class="lids"><ellipse cx="34" cy="27" rx="5.4" ry="5.4" fill="#e9ecef"/><ellipse cx="46" cy="27" rx="5.4" ry="5.4" fill="#e9ecef"/></g>
    <path d="M40 30l-2 3h4z" fill="#3b3226"/></g>
  <path d="M35 63l-2 4M37 63v4M45 63l2 4M43 63v4" stroke="#3b3226" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;
function medallion(score) {
  return `<div class="medal-wrap" aria-label="Jami ball: ${score}">
    <div class="nseal"><b>${score}</b><small>BALL</small>
      <span class="ntick" aria-hidden="true">${Array.from({ length: 9 }, (_, k) => `<i style="--d:${(k * .55).toFixed(2)}s;--x:${(Math.random() * 26 - 13).toFixed(1)}px;--s:${(1.5 + Math.random() * 2).toFixed(1)}px"></i>`).join('')}${(r => r ? `<em class="nrank" title="${r[1]}">${r[2]}</em>` : `<svg viewBox="0 0 20 20"><path d="M4.5 10.5l3.6 3.6L15.8 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`)(typeof rankOf === 'function' ? rankOf(store.get('ks_shelf', []).length) : null)}</span></div>
    ${(r => r ? `<button class="nrank-name" onclick="location.hash='#quick'" title="Kitob javonim">${r[1]}</button>` : '')(typeof rankOf === 'function' ? rankOf(store.get('ks_shelf', []).length) : null)}
    <div class="owl-perch">${OWL}</div>
  </div>`;
}
/* the owl fades in on the seal, blinks, stretches one wing, then fades away; again a while later */
let owlT = null;
function owlShow() {
  clearTimeout(owlT);
  const p = document.querySelector('.owl-perch'); if (!p) return;
  p.classList.remove('stretch', 'show'); void p.offsetWidth;
  p.classList.add('show');
  owlT = setTimeout(() => { if (!document.body.contains(p)) return; p.classList.add('stretch');
    owlT = setTimeout(() => { if (!document.body.contains(p)) return; p.classList.remove('show');
      owlT = setTimeout(() => document.body.contains(p) && owlShow(), 40000); }, 5200); }, 4200);
}

/* house-points style score: a small glass column that fills with rubies, gold caps, number on a banner */
function pointsGlass(score) {
  const n = Math.min(26, Math.round(Math.sqrt(score) * 2.2));
  let gems = '';
  for (let k = 0; k < n; k++) { const row = Math.floor(k / 4), col = k % 4; gems += `<circle cx="${15 + col * 6 + (row % 2) * 3}" cy="${78 - row * 5}" r="2.8" fill="url(#ruby)"/>`; }
  return `<div class="points" aria-label="Jami ball: ${score}">
    <svg viewBox="0 0 48 96" aria-hidden="true">
      <defs><radialGradient id="ruby" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#ffb3a6"/><stop offset=".35" stop-color="#e0283a"/><stop offset="1" stop-color="#6a0612"/></radialGradient>
        <linearGradient id="pGold" x1="0" x2="1"><stop offset="0" stop-color="#7a5522"/><stop offset=".5" stop-color="#ffe9a8"/><stop offset="1" stop-color="#7a5522"/></linearGradient>
        <linearGradient id="pGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".05"/><stop offset=".75" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient>
        <clipPath id="pClip"><path d="M10 14h28v28c0 6-8 8-8 12s8 6 8 12v18H10V66c0-6 8-8 8-12s-8-6-8-12z"/></clipPath></defs>
      <path d="M10 14h28v28c0 6-8 8-8 12s8 6 8 12v18H10V66c0-6 8-8 8-12s-8-6-8-12z" fill="rgba(20,10,4,.55)"/>
      <g clip-path="url(#pClip)">${gems}<circle class="fall" cx="24" cy="40" r="2.4" fill="url(#ruby)"/>
        <circle cx="16" cy="22" r="2.4" fill="url(#ruby)"/><circle cx="22" cy="20" r="2.4" fill="url(#ruby)"/><circle cx="28" cy="22" r="2.4" fill="url(#ruby)"/><circle cx="34" cy="20" r="2.4" fill="url(#ruby)"/></g>
      <path d="M10 14h28v28c0 6-8 8-8 12s8 6 8 12v18H10V66c0-6 8-8 8-12s-8-6-8-12z" fill="url(#pGlass)" stroke="rgba(255,240,210,.55)" stroke-width=".8"/>
      <rect x="5" y="6" width="38" height="8" rx="2" fill="url(#pGold)"/><rect x="5" y="84" width="38" height="8" rx="2" fill="url(#pGold)"/>
      <circle cx="24" cy="4" r="3" fill="url(#pGold)"/>
    </svg>
    <div class="points-num"><b>${score}</b><small>ball</small></div>
  </div>`;
}

/* ---------- screens ---------- */
function home() {
  setTab('home');
  const [text, author, source, art, mean] = dayQuote();
  const h = hist(), score = h.reduce((s, a) => s + (a.score || 0), 0);
  const name = store.get('ks_name', '');
  render(`
    <div class="top">
      <div><h1 class="brand">Kitob Sehri</h1><div class="hello">${name ? `Assalomu alaykum, ${esc(name)}` : 'O‘qigan kitobingizni sinab ko‘ring'}</div></div>
      <div style="display:flex;align-items:center;gap:10px">
        <button class="icon-btn" aria-label="Ovozni yoqish yoki o‘chirish" onclick="toggleSound(this)">${svg(ICON_SOUND(!FX.muted))}</button>
        ${medallion(score)}
      </div>
    </div>
    <div class="divider" aria-hidden="true"></div>
    <section class="parch" style="margin-top:6px">${corners}
      <div class="ribbon">KUN IBORASI</div>
      <div class="quote">
        <div class="portrait">${quoteArt(art, text, author)}</div>
        <div><div class="quote-text">${('«' + text + '»').split(' ').map((w, k, all) => `<span class="w hl" style="--k:${k}">${esc(w)}${k < all.length - 1 ? ' ' : ''}</span>`).join('')}</div>
        <div class="quote-by">— ${esc(author)}${source ? ', ' + esc(source) : ''}</div>${mean ? `<div class="quote-mean"><b>Ma’nosi:</b> ${esc(mean)}</div>` : ''}</div>
      </div>
    </section>
    ${getKey() ? '' : `<button class="item keycard" style="text-align:left;color:inherit" onclick="location.hash='#settings'">
      ${['tl', 'tr', 'bl', 'br'].map(p => `<svg class="fl ${p}" aria-hidden="true"><use href="#flour"/></svg>`).join('')}
      <span class="kmedal" aria-hidden="true">${ILL.key}</span>
      <div class="grow"><div class="t">Bepul AI kalitni ulang</div><div class="s">2 daqiqa: Google AI Studio’dan kalit oling va shu yerga qo‘ying</div></div></button>`}
    <div class="grid">
      ${tile('wand', 'Test yechish', 'istalgan kitob', "location.hash='#books'")}
      ${tile('book', 'Kitoblar', 'o‘zbek va jahon', "location.hash='#books'")}
      ${tile('potion', 'Natijalarim', h.length ? h.length + ' ta test' : '', "location.hash='#results'")}
      ${tile('key', 'AI kalit', getKey() ? 'ulangan ✓' : 'ulanmagan', "location.hash='#settings'")}
      ${tile('scroll', 'Kitobdan parcha', typeof dayPara === 'function' ? '«' + dayPara().title + '»' : '', "location.hash='#paragraf'")}
      ${tile('gramo', 'Audio kitoblar', 'tez orada', "toast('Tez orada qo‘shiladi ✨')", 'soon')}
      ${tile('wand', 'Chaqmoq sinov ⚡', (n => n ? `javoningizda ${n} ta kitob — hammasidan 7 ta chaqmoq savol` : 'o‘qigan kitoblaringizni javonga qo‘ying — hammasidan aralash 7 ta savol')(store.get('ks_shelf', []).length), "location.hash='#quick'", 'wide')}
      ${tile('orb', 'Sehrli hikoyalar', 'janr va darajani tanlang — AI siz uchun yangi hikoya to‘qiydi', "location.hash='#hikoya'", 'wide')}
      ${tile('paper', 'Kun maqolasi', typeof dayArticle === 'function' ? dayArticle().title : '', "location.hash='#maqola'", 'wide')}
    </div>`, true);
  FX.revealQuote && FX.revealQuote($app);
  setTimeout(owlShow, 700);
}

let PICK = null;
function customBook(form) {
  const title = form.title.value.trim(), author = form.author.value.trim();
  if (title.length < 2) return toast('Kitob nomini yozing');
  PICK = { title, author }; location.hash = '#setup';
}
function pickBook(i) { PICK = BOOKS[i]; location.hash = '#setup'; }

function books() {
  setTab('books');
  const counts = {}; hist().forEach(a => { counts[a.title] = (counts[a.title] || 0) + 1; });
  const group = cat => BOOKS.map((b, i) => [b, i]).filter(([b]) => b.cat === cat).map(([b, i]) => `
    <div class="item">
      ${FX.cover(b.title, b.author)}
      <div class="grow"><div class="t">${esc(b.title)}</div>
        <div class="s">${esc(b.author)}${counts[b.title] ? ` · siz ${counts[b.title]} marta yechgansiz` : ''}</div></div>
      <button class="btn mini" onclick="pickBook(${i})">TEST</button>
    </div>`).join('');
  render(`
    <form class="parch" onsubmit="event.preventDefault(); customBook(this)" style="display:flex;flex-direction:column;gap:10px">${corners}
      <div class="ribbon">ISTALGAN KITOB</div>
      <label class="q" for="ctitle" style="font-size:18px;margin-top:4px">Qaysi kitobni o‘qidingiz?</label>
      <input class="field" id="ctitle" name="title" maxlength="120" placeholder="Masalan: Atom odatlar" autocomplete="off" style="letter-spacing:0">
      <input class="field" name="author" maxlength="80" placeholder="Muallif (ixtiyoriy): Jeyms Klir" autocomplete="off" style="letter-spacing:0" aria-label="Muallif">
      <button class="btn wide">DAVOM ETISH</button>
    </form>
    <h2 class="title">Yoki ro‘yxatdan tanlang</h2>
    <div class="label">O‘ZBEK ADABIYOTI</div><div class="list">${group('uz')}</div>
    <div class="label">JAHON ADABIYOTI</div><div class="list">${group('jahon')}</div>`);
}

function setup() {
  setTab('books');
  if (!PICK) { location.hash = '#books'; return; }
  const b = PICK, st = store.get('ks_last', { level: 'orta', count: 10 });
  const seg = (key, opts) => `<div class="seg" data-key="${key}">${opts.map(([v, t]) =>
    `<button type="button" data-v="${v}" class="${st[key] == v ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  render(`
    ${backBtn('#books')}
    <section class="parch">${corners}<div class="ribbon">YANGI TEST</div>${FX.cover(b.title, b.author, 'lg')}</section>
    <div class="label">QIYINLIK DARAJASI</div>
    ${seg('level', Object.entries(LEVELS))}
    <div style="color:var(--muted);font-size:14px;font-style:italic">Har to‘g‘ri javob: oson 1, o‘rta 2, qiyin 3 ball. Tez javob uchun +1 bonus.</div>
    <div class="label">SAVOLLAR SONI</div>
    ${seg('count', [[5, '5'], [10, '10'], [15, '15'], [20, '20']])}
    <div class="label">ISMINGIZ</div>
    <input class="field" id="pname" maxlength="40" value="${esc(store.get('ks_name', ''))}" placeholder="Ism va familiyangiz" style="letter-spacing:0;width:100%" autocomplete="name">
    <div style="color:var(--muted);font-size:13px;font-style:italic;margin-top:-6px">Ismingiz va natijangiz sayt egasiga yuboriladi.</div>
    ${!getKey() && freeTestOk(b) ? '<div class="free-note">🎁 Birinchi testingiz bepul — AI kalitsiz, tayyor savollar bilan (10 tagacha).</div>' : ''}
    <button class="btn wide" id="go">TESTNI BOSHLASH</button>`);
  $app.querySelectorAll('.seg').forEach(s => s.addEventListener('click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    st[s.dataset.key] = btn.dataset.v; FX.buzz('select');
    s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === btn));
  }));
  const start = async () => {
    const nm = (document.getElementById('pname')?.value ?? store.get('ks_name', '')).trim();
    if (nm.length < 2) { toast('Ismingizni yozing'); document.getElementById('pname')?.focus(); return; }
    store.set('ks_name', nm);
    store.set('ks_last', st);
    if (!getKey()) {
      if (freeTestOk(b)) {
        store.set('ks_free_used', true);
        toast('Birinchi test — sovg‘a! AI kalitsiz 🎁');
        return startQuiz(b, st.level, bankQuestions(b.title, st.level, Math.min(+st.count, 10)));
      }
      if (store.get('ks_free_used', false)) toast('Bepul sinov testingiz ishlatildi — endi bepul AI kalit kerak');
      return aiErrorScreen(new AIError('NO_KEY'));
    }
    loading('Sehrli savollar tayyorlanmoqda…', true);
    try { startQuiz(b, st.level, await makeQuestions(b, st.level, +st.count)); }
    catch (e) { aiErrorScreen(e, start); }
  };
  document.getElementById('go').onclick = start;
}

/* ---------- quiz ---------- */
let QUIZ = null;
const freeTestOk = b => typeof bankFor === 'function' && !store.get('ks_free_used', false) && !!bankFor(b.title, 'orta');
function startQuiz(book, level, qs, extra = {}) {
  FX.music.stop(); FX.bgm.stop();
  QUIZ = { book, level, qs, started: Date.now(), i: 0, right: 0, score: 0, log: [], warnings: 0, timer: null, answered: false, ...extra };
  setTab('quiz'); showQuestion();
}
function bookTab(raw) {
  const m = String(raw).match(/^«?([^»(]+?)»?\s*(?:\((.+)\))?\s*$/) || [], t = (m[1] || raw).trim();
  const a = m[2] || (typeof catalog === 'function' && (catalog().find(c => c.t === t) || {}).a) || '';
  return `<div class="qbook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 6v14" stroke="currentColor" stroke-width="1.2"/></svg><span><b>${esc(t)}</b>${a ? `<small>${esc(a)}</small>` : ''}</span></div>`;
}
function showQuestion() {
  const q = QUIZ.qs[QUIZ.i]; QUIZ.answered = false;
  render(`
    <div class="top"><span class="label">SAVOL ${QUIZ.i + 1} / ${QUIZ.qs.length}</span><span class="pts" id="sec">${QUIZ.secs || SECONDS}s</span></div>
    <div class="timer${QUIZ.secs ? ' quick' : ''}"><i id="bar"></i></div>
    ${q.book ? bookTab(q.book) : ''}
    <section class="parch qpage"><span class="qp-ribbon" aria-hidden="true"></span><div class="q">${esc(q.q)}</div>
      <div class="qp-num">— ${QUIZ.i + 1} —</div></section>
    <div class="opts">${q.options.map((o, i) => `<button class="opt" data-i="${i}" style="--i:${i}"><span class="olt">${'ABCD'[i]}</span><span class="otx">${esc(o)}</span></button>`).join('')}</div>
    <div id="after"></div>`);
  $app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
  FX.play('page');
  const t0 = performance.now(), total = (QUIZ.secs || SECONDS) * 1000;
  QUIZ.t0 = t0; clearInterval(QUIZ.timer);
  QUIZ.timer = setInterval(() => {
    const left = Math.max(0, total - (performance.now() - t0));
    const bar = document.getElementById('bar'), sec = document.getElementById('sec');
    if (bar) bar.style.transform = `scaleX(${left / total})`;
    const secs = Math.ceil(left / 1000);
    if (sec && sec.textContent !== secs + 's') { sec.textContent = secs + 's'; if (secs <= 5 && secs > 0) FX.play('tick'); }
    if (left <= 0) answer(-1);
  }, 100);
}
function answer(choice) {
  if (!QUIZ || QUIZ.answered) return;
  QUIZ.answered = true; clearInterval(QUIZ.timer);
  const q = QUIZ.qs[QUIZ.i], elapsed = (performance.now() - QUIZ.t0) / 1000;
  const ok = choice === q.answer, pts = ok ? POINTS[QUIZ.level] + (elapsed <= (QUIZ.secs || SECONDS) / 2 ? 1 : 0) : 0;
  QUIZ.right += ok; QUIZ.score += pts;
  QUIZ.streak = ok ? (QUIZ.streak || 0) + 1 : 0;
  QUIZ.log.push({ q: q.q, ok, right: q.options[q.answer], secs: Math.round(elapsed), timeout: choice === -1 });
  if (ok) FX.burstSides();
  if (ok && QUIZ.streak >= 4 && QUIZ.streak % 4 === 0) setTimeout(suspicious, 500);
  FX.play(ok ? 'correct' : 'wrong'); FX.buzz(ok ? 'success' : 'error');
  $app.querySelectorAll('.opt').forEach(b => {
    const i = +b.dataset.i; b.disabled = true;
    if (i === q.answer) { b.classList.add('right'); if (ok) FX.sparkle(b); } else if (i === choice) b.classList.add('wrong');
  });
  const last = QUIZ.i + 1 >= QUIZ.qs.length;
  document.getElementById('after').innerHTML = `
    <aside class="explain qnote ${ok ? 'ok' : 'no'}"><span class="qn-clip" aria-hidden="true"></span>
      <div class="qn-head">${choice === -1 ? '⌛ Vaqt tugadi' : ok ? `To‘g‘ri! +${pts} ball` : 'Afsus, noto‘g‘ri'}</div>
      <div class="qn-body">${esc(q.explanation)}</div><div class="qn-sign">— kutubxonachi izohi</div></aside>
    <button class="btn wide" id="next">${last ? 'NATIJANI KO‘RISH' : 'KEYINGI SAVOL'}</button>`;
  document.getElementById('next').onclick = () => last ? finish() : (QUIZ.i++, showQuestion());
}

const SUS = ['Ko‘chirib olmayapsizmi?..', 'Hmm… kitobni yod olib qo‘yganmisiz?', 'Bu qanaqa sehr? Rostdan o‘qiganmisiz?',
  'Boyo‘g‘li shubhalanib qoldi…', 'Kitob qo‘lingizda ochiq turmaganmi?', 'Bunaqa tezlikka kutubxonachi ham hayron!'];
function suspicious() {
  const el = document.createElement('div'); el.className = 'sus';
  const face = Math.random() < .5 ? '🧐' : '🤔', line = SUS[Math.floor(Math.random() * SUS.length)];
  el.innerHTML = `<div class="sus-face">${face}</div><div class="sus-text">${words(line)}</div>`;
  document.body.appendChild(el); FX.play('page');
  setTimeout(() => el.classList.add('out'), 3200); setTimeout(() => el.remove(), 4000);
}

async function finish() {
  const Q = QUIZ; QUIZ = null;
  const total = Q.qs.length, [grade, emoji] = gradeOf(Q.right, total);
  loading('Natijangiz tahlil qilinmoqda…');
  let feedback = '';
  try { feedback = (await ask(FEEDBACK(Q.book.title, Q.book.author, Q.right, total, Q.log), 1600)).trim(); } catch (e) {}
  const rec = { title: Q.book.title, author: Q.book.author, level: Q.level, right: Q.right, total, score: Q.score, grade, emoji, feedback, at: Date.now(), ...(Q.book.quick ? { quick: true } : {}) };
  store.set('ks_hist', [rec, ...hist()].slice(0, 100));
  if (typeof sendResult === 'function') sendResult({ ...rec, name: store.get('ks_name', ''), seconds: Math.round((Date.now() - (Q.started || Date.now())) / 1000) });
  showResult(rec, true);
}

function showResult(r, fresh) {
  FX.music.stop(); FX.bgm.play();
  setTab('results');
  render(`
    ${fresh ? '' : backBtn('#results')}
    <section class="parch center">${corners}<div class="ribbon">NATIJA</div>
      <div style="font-size:72px;line-height:1;margin-top:10px" role="img" aria-label="Baho stikeri"><span class="emoji-pop">${r.emoji}</span></div>
      <div class="big" style="margin-top:6px"><span id="gradeNum">${fresh ? 0 : r.grade}</span><span style="font-size:24px">/10</span></div>
      <div class="quote-by" style="margin-top:0">«${esc(r.title)}»ni tushunish darajasi</div>
      <p class="q" style="font-size:17px;margin:12px 0 0">${r.right} / ${r.total} to‘g‘ri · ${r.score} ball · ${LEVELS[r.level]}</p>
    </section>
    ${r.feedback ? `<section class="parch letter">${corners}<div class="ribbon">KUTUBXONACHI MAKTUBI</div>
      <div class="letter-body">${r.feedback.split(/\n+/).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="letter-sign">— Kutubxonachi</div></section>` : ''}
    <button class="btn wide" id="shareRes">NATIJANI ULASHISH</button>
    ${r.quick ? `<button class="btn wide ghost" onclick="location.hash='#quick'">YANA QISQA QUIZ ⚡</button>` : `<button class="btn wide ghost" onclick="PICK={title:${esc(JSON.stringify(r.title))},author:${esc(JSON.stringify(r.author || ''))}};location.hash='#setup'">YANA BIR BOR YECHISH</button>`}
    <button class="btn wide ghost" onclick="location.hash='#home'">BOSH SAHIFA</button>`);
  if (fresh) {
    FX.play('finish'); FX.buzz('success');
    FX.countUp(document.getElementById('gradeNum'), r.grade);
    if (r.grade >= 6) setTimeout(() => FX.confetti(), 250);
  }
  document.getElementById('shareRes').onclick = async () => {
    const text = `📚 Men «${r.title}» kitobini ${r.grade}/10 ga tushundim ${r.emoji}\nSen-chi? Kitob Sehri’da sinab ko‘r: ${location.origin}`;
    try { await navigator.clipboard.writeText(text); toast('Natija nusxalandi — xohlagan joyingizga joylang'); }
    catch (e) { window.open(`https://t.me/share/url?url=${encodeURIComponent(location.origin)}&text=${encodeURIComponent(text)}`, '_blank'); }
  };
}

function results() {
  setTab('results');
  const h = hist();
  render(`
    <h1 class="title">Natijalarim</h1>
    <div class="list">${h.map((a, i) => `
      <button class="item" style="text-align:left;color:inherit" onclick="showResult(hist()[${i}])">
        ${FX.cover(a.title, a.author)}
        <div class="grow"><div class="t">${esc(a.title)}</div>
          <div class="s">${LEVELS[a.level]} · ${a.right}/${a.total} to‘g‘ri · ${new Date(a.at).toLocaleDateString('uz-UZ')}</div></div>
        <span class="pts">${a.emoji} ${a.grade}/10</span></button>`).join('') || '<p class="empty">Hali test yechmadingiz. Birinchi kitobni tanlang!</p>'}</div>
    ${h.length ? '' : `<button class="btn wide" onclick="location.hash='#books'">TEST YECHISH</button>`}`);
}

function settings() {
  setTab('settings');
  const key = getKey(), name = store.get('ks_name', '');
  render(`
    <h1 class="title">Sozlamalar</h1>
    <form class="parch" id="keyForm" style="display:flex;flex-direction:column;gap:10px">${corners}
      <div class="ribbon">BEPUL AI KALIT</div>
      <p class="q" style="font-size:17px;margin:6px 0 0">Savollarni Google Gemini tuzadi. Kalit bepul va faqat shu brauzerda saqlanadi.</p>
      <ol style="margin:0;padding-left:20px;line-height:1.5;color:var(--brown)">
        <li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:#7a4a12;text-decoration:underline">aistudio.google.com/apikey</a> saytiga Google akkauntingiz bilan kiring</li>
        <li><b>Create API key</b> tugmasini bosing va kalitni nusxalang</li>
        <li>Pastdagi maydonga joylashtiring va <b>Saqlash</b>ni bosing</li>
      </ol>
      <label class="label" for="gkey" style="color:#7a5522">GEMINI API KALIT</label>
      <div class="row">
        <input class="field" id="gkey" name="key" type="password" autocomplete="off" spellcheck="false" placeholder="${key ? 'Kalit saqlangan ✓' : 'Kalitni shu yerga joylashtiring'}" style="letter-spacing:0">
        <button type="button" class="btn ghost paste" id="pasteKey" aria-label="Nusxalangan kalitni qo‘yish">QO‘YISH</button>
      </div>
      <div class="row">
        <button class="btn" style="flex:1">SAQLASH</button>
        ${key ? '<button type="button" class="btn ghost" id="delKey" style="color:#7a1f1a;border-color:#a8823e">O‘CHIRISH</button>' : ''}
      </div>
    </form>
    <div class="label">ISMINGIZ</div>
    <form class="row" id="nameForm"><input class="field" name="name" maxlength="40" value="${esc(name)}" placeholder="Ismingiz" style="letter-spacing:0" aria-label="Ismingiz"><button class="btn">OK</button></form>
    <button class="btn wide ghost" onclick="toggleSound(); settings()">OVOZ: ${FX.muted ? 'O‘CHIQ' : 'YONIQ'}</button>
    <p class="explain" style="font-size:14px">Kalitingiz hech qayerga yuborilmaydi — faqat Google’ga savol tuzish uchun ishlatiladi. Ismingiz va test natijalaringiz (kitob, ball) sayt egasiga yuboriladi.</p>`);
  document.getElementById('keyForm').onsubmit = async e => {
    e.preventDefault();
    const v = e.target.key.value.trim();
    if (!v) return toast(key ? 'Kalit allaqachon saqlangan' : 'Kalitni joylashtiring');
    store.set('ks_key', v);
    toast('Kalit tekshirilmoqda…');
    try {
      await ask('Faqat "ok" deb javob ber.', 20);
      const joke = KEY_JOKES[Math.floor(Math.random() * KEY_JOKES.length)];
      toast('✅ Kalit ishlayapti! ' + joke); FX.play('finish'); FX.confetti(60);
      setTimeout(() => { location.hash = '#books'; }, 2200);
    }
    catch (err) {
      if (err.message === 'BAD_KEY') { store.del('ks_key'); toast('Bu kalit qulfga tushmadi 🙈 To‘liq nusxalab, qayta qo‘ying.'); FX.play('wrong'); settings(); }
      else { toast('Kalit saqlandi. ' + (err.message || '')); location.hash = '#books'; }
    }
  };
  document.getElementById('pasteKey').onclick = async () => {
    try {
      const t = (await navigator.clipboard.readText()).trim();
      if (!t) return toast('Buferda hech narsa yo‘q — avval kalitni nusxalang');
      document.getElementById('gkey').value = t;
      toast('Kalit qo‘yildi, tekshiryapmiz… 🔮');
      document.getElementById('keyForm').requestSubmit();
    } catch (e) { document.getElementById('gkey').focus(); toast('Brauzer ruxsat bermadi — maydonni bosib turib «Qo‘yish»ni tanlang'); }
  };
  const del = document.getElementById('delKey');
  if (del) del.onclick = () => { store.del('ks_key'); toast('Kalit o‘chirildi'); settings(); };
  document.getElementById('nameForm').onsubmit = e => { e.preventDefault(); store.set('ks_name', e.target.name.value.trim()); toast('Saqlandi'); };
}

/* ---------- router ---------- */
function route() {
  if (QUIZ) return;
  FX.music.stop(); FX.bgm.play();
  const [h, arg] = (location.hash.slice(1) || 'home').split('/');
  FX.play('page');
  if (h === 'paragraf' && typeof paragraf === 'function') return paragraf(arg);
  if (h === 'maqola' && typeof maqola === 'function') return maqola(arg);
  if (h === 'hikoya' && typeof hikoya === 'function') return hikoya(arg);
  if (h === 'admin' && typeof admin === 'function') return admin();
  if (h === 'quick' && typeof quick === 'function') return quick();
  ({ books, setup, results, settings }[h] || home)();
}
window.addEventListener('beforeunload', e => { if (QUIZ) { e.preventDefault(); e.returnValue = ''; } });
FX.init();
window.addEventListener('hashchange', route);
route();
