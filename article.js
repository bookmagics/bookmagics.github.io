/* Kitob Sehri — "Kun maqolasi": one well-researched article a day about the world, history, politics and science.
   ==text== gets the yellow highlighter, >> at the start of a line makes a pull-quote. Photos: Wikimedia Commons. */
const ARTICLES = [
  { cat: 'Tarix · Iqtisod', title: 'Buyuk Ipak yo‘li: dunyoni bog‘lagan karvonlar', read: 4,
    lede: 'Ikki ming yil avval Xitoydan O‘rta yer dengizigacha cho‘zilgan savdo yo‘llari faqat ipak emas — g‘oyalar, dinlar va ixtirolarni ham tashigan. Bu yo‘lning yuragi esa bizning yurtimizda urib turgan.',
    img: [['Catalan Atlas caravan drawing.jpg', 'Katalan atlasi (1375) dagi karvon tasviri — jamoat mulki'],
      ['The Silk Road, Khiva (Караван, Ичан Кала, Хива).jpg', 'Xiva, Ichan qal’a yonidagi karvon — Wikimedia Commons, CC BY-SA 4.0'],
      ['Kalan Minaret 02.jpg', 'Buxoro, Minorai Kalon (1127) — Wikimedia Commons, CC0'],
      ['Registan_-_Sherdor_madrasa.jpg', 'Samarqand, Registon — Wikimedia Commons, CC BY 3.0']],
    text: `Bu savdo yo‘llariga «Ipak yo‘li» degan nomni 1877-yilda nemis geografi ==Ferdinand fon Rixtgofen== o‘ylab topgan. Aslida bu bitta yo‘l emas, cho‘l, tog‘ va vohalar orqali o‘tgan ==minglab kilometrlik yo‘llar to‘ri== edi.
Yo‘l miloddan avvalgi II asrda, Xitoyning Xan sulolasi davrida jonlandi. Elchi Chjan Szyan G‘arbga qilgan safarlaridan qaytib, uzoq o‘lkalar haqida xabar keltirgach, karvonlar muntazam qatnay boshladi.
Sharqdan G‘arbga ipak, chinni va choy, G‘arbdan Sharqqa esa shisha, kumush va ot olib borilardi. Ammo eng qimmatli yuk — ==bilim va g‘oyalar== edi: buddizm, keyinroq islom shu yo‘llar bo‘ylab tarqaldi.
>> Ipak yo‘li bo‘ylab tovarlardan ham tezroq g‘oyalar yurgan.
Qog‘oz tayyorlash siri Xitoydan G‘arbga o‘tganida ==Samarqand qog‘ozi== butun islom olamida mashhur bo‘ldi. Samarqand, Buxoro, Xiva va Marv karvonsaroylari savdogarlar, olimlar va tarjimonlar uchrashadigan joyga aylandi.
Buxorodagi Minorai Kalon 1127-yilda qurilgan; qariyb 47 metrlik bu minora cho‘lda adashgan karvonlarga ==mayoq vazifasini ham o‘tagan==, deyiladi.
XV–XVI asrlarda Yevropa dengiz yo‘llarini ochgach, quruqlikdagi savdo susaydi. Lekin yo‘l izi o‘chmadi: 2014-yilda uning bir qismi YUNESKO Butunjahon merosi ro‘yxatiga kiritildi.
Bugun Markaziy Osiyo yana Sharq va G‘arb o‘rtasidagi temiryo‘l va avtomagistrallar chorrahasida turibdi. ==Tarix o‘zini aynan takrorlamaydi, lekin ohangdosh bo‘ladi.==`,
    q: ['Sizningcha, bugungi «Ipak yo‘li» nima — internetmi, temiryo‘lmi yoki boshqa narsami?', 'Qaysi g‘oya yoki ixtiro sizgacha eng uzoq yo‘l bosib kelgan deb o‘ylaysiz?'] },

  { cat: 'Siyosat · Tarix', title: 'Berlin devori: shaharni ikkiga bo‘lgan 28 yil', read: 4,
    lede: 'Bir kechada qurilgan devor oilalarni, ko‘chalarni va butun dunyoni ikki lagerga ajratdi. 1989-yilning noyabr kechasi esa u xuddi shunday kutilmaganda qulab tushdi.',
    img: [['BerlinWall-BrandenburgGate.jpg', 'Brandenburg darvozasi oldidagi devor — Wikimedia Commons, CC BY 3.0'],
      ['Berlin-Mauerfall-3-10-November-1989.jpg', 'Devor ochilgan kunlar, 1989-yil noyabr — Wikimedia Commons, CC0'],
      ['Berlin Wall near East Side Gallery.JPG', 'Bugungi East Side Gallery — Wikimedia Commons, CC BY-SA 3.0'],
      ['Brandenburg gate Berlin at night 2022-12-09 01.jpg', 'Brandenburg darvozasi bugun — Wikimedia Commons, CC0']],
    text: `Ikkinchi jahon urushidan keyin Germaniya va uning poytaxti Berlin g‘olib davlatlar o‘rtasida bo‘lingan edi. Sharqiy qismi Germaniya Demokratik Respublikasiga (GDR), g‘arbiy qismi esa G‘arb ittifoqchilariga qaradi.
1950-yillarda millionlab odamlar Sharqdan G‘arbga ko‘chib o‘tdi. Buni to‘xtatish uchun ==1961-yil 13-avgust tunida== GDR hukumati shaharni tikanli sim bilan o‘rab oldi; keyinroq u beton devorga aylandi.
Devor G‘arbiy Berlinni qariyb ==155 kilometr== uzunlikda o‘rab turardi. Uning ortida qo‘riqchi minoralar, «o‘lim yo‘lagi» deb atalgan bo‘sh maydon va signal tizimlari bor edi.
>> Bir ko‘chaning ikki tomonida yashagan qarindoshlar o‘n yillab bir-birini ko‘ra olmadi.
Tadqiqotlarga ko‘ra, devordan o‘tmoqchi bo‘lgan ==kamida 140 kishi== halok bo‘lgan. Shu bilan birga, minglab odamlar tunnellar, yashirin bo‘limli mashinalar va hatto havo shari yordamida qochib o‘tishga muvaffaq bo‘ldi.
1989-yilda Sharqiy Yevropada o‘zgarishlar boshlandi. 9-noyabr kuni GDR rasmiysi matbuot anjumanida chegaradan o‘tish qoidalari yengillashtirilganini e’lon qildi va savolga javoban bu ==«darhol» kuchga kirishini== aytib yubordi.
O‘sha kechasi minglab berlinliklar nazorat punktlariga yopirildi. Qo‘riqchilar oxiri darvozalarni ochdi, odamlar devorga chiqib, bolg‘a bilan uning bo‘laklarini sindira boshladi.
Oradan bir yil o‘tmay, ==1990-yil 3-oktabrda Germaniya qayta birlashdi==. Bugun devordan qolgan eng uzun bo‘lak — rassomlar bezagan East Side Gallery — tarixdan saboq beruvchi ochiq osmon ostidagi muzeyga aylangan.`,
    q: ['Bugun dunyoda qanday «ko‘rinmas devorlar» odamlarni ajratib turibdi?', 'Bitta noto‘g‘ri aytilgan so‘z tarixni o‘zgartirishi mumkinligi haqida nima deb o‘ylaysiz?'] },

  { cat: 'Dunyo · Siyosat', title: 'BMT qanday ishlaydi: 193 davlat bitta zalda', read: 4,
    lede: 'Ikki jahon urushidan keyin insoniyat bir xulosaga keldi: nizolarni urush maydonida emas, muzokara stolida hal qilish kerak. Shunday qilib Birlashgan Millatlar Tashkiloti tug‘ildi.',
    img: [['Headquarters of the United Nations, New York City, 20231001 1103 1006.jpg', 'BMT qarorgohi, Nyu-York — Wikimedia Commons, CC BY 4.0'],
      ['United Nations General Assembly Hall (2).jpg', 'Bosh Assambleya zali — Wikimedia Commons, CC BY-SA 3.0'],
      ['United Nations General Assembly Hall - Closeup of Emblem.jpg', 'BMT gerbi — Wikimedia Commons, CC BY-SA 3.0']],
    text: `BMT Nizomi 1945-yil 26-iyunda San-Fransiskoda imzolandi va ==1945-yil 24-oktabrda kuchga kirdi==. Shu sababli 24-oktabr har yili BMT kuni sifatida nishonlanadi.
Tashkilotni 51 davlat tuzgan edi, bugun esa uning ==193 a’zosi== bor. O‘zbekiston 1992-yil 2-martda BMTga a’zo bo‘lgan.
BMTning eng katta minbari — Bosh Assambleya. Unda har bir davlat, kattami-kichikmi, ==bitta ovozga ega==. Assambleya qarorlari asosan tavsiya xarakterida bo‘ladi.
>> Bosh Assambleyada kichik orol davlati ham, eng katta davlat ham bitta ovozga ega.
Eng qudratli organ — Xavfsizlik Kengashi. Unda 15 a’zo bor: 10 tasi ikki yilga saylanadi, beshtasi esa doimiy — ==AQSh, Rossiya, Xitoy, Buyuk Britaniya va Fransiya==. Doimiy a’zolarning har biri «veto» huquqiga ega, ya’ni bittasi qarshi chiqsa, qaror qabul qilinmaydi.
Tarafdorlar veto katta davlatlarni tizim ichida ushlab turishini aytadi; tanqidchilar esa u tufayli eng og‘ir inqirozlarda Kengash ==qaror qabul qila olmay qolishini== ta’kidlaydi. Kengashni isloh qilish haqidagi bahslar o‘n yillardan beri davom etmoqda.
BMT tizimiga yuzlab yo‘nalishdagi tashkilotlar kiradi: YUNISEF bolalar, JSST sog‘liq, YUNESKO ta’lim va madaniyat bilan shug‘ullanadi. Tinchlikparvar kuchlar esa ko‘k dubulg‘alari bilan tanilgan.
Tashkilotni Bosh kotib boshqaradi. U butun dunyo oldida muammolarni ko‘tarib chiqadi, ammo armiyasi ham, majburlov kuchi ham yo‘q — ==uning asosiy quroli so‘z va ishonch==.`,
    q: ['Sizningcha, veto huquqi dunyoni xavfsizroq qiladimi yoki adolatsizroqmi?', 'Agar BMT minbaridan bir daqiqa gapirish imkoni bo‘lsa, qaysi muammoni ko‘tarardingiz?'] },

  { cat: 'Fan · Kosmos', title: 'Oyga qo‘yilgan birinchi qadam', read: 4,
    lede: '1969-yil iyul oyida yarim milliard odam qora-oq televizor ekraniga tikilib turardi. Inson tarixda ilk bor boshqa osmon jismiga qadam qo‘ymoqda edi.',
    img: [['Apollo 11 Launch - GPN-2000-000630.jpg', '«Apollon-11» ning uchishi, 1969 — NASA, jamoat mulki'],
      ['Apollo 11 bootprint.jpg', 'Oy changidagi iz — NASA, jamoat mulki'],
      ['NASA-Apollo8-Dec24-Earthrise.jpg', '«Yer chiqishi», Apollon-8, 1968 — NASA, jamoat mulki']],
    text: `Kosmik poyga 1957-yilda SSSR birinchi sun’iy yo‘ldosh — «Sputnik-1» ni uchirganida boshlandi. 1961-yilda ==Yuriy Gagarin koinotga chiqqan birinchi inson== bo‘ldi.
Javoban AQSh prezidenti Jon Kennedi o‘n yil ichida odamni Oyga yuborib, xavfsiz qaytarishni maqsad qilib qo‘ydi. Bu loyiha o‘n minglab muhandis va olimlarni birlashtirdi.
1968-yil Rojdestvo arafasida Apollon-8 ekipaji Oy orbitasidan ko‘tarilayotgan Yerni suratga oldi. ==«Yer chiqishi»== deb nomlangan bu surat sayyoramizning naqadar kichik va mo‘rt ekanini ko‘rsatdi.
1969-yil 16-iyulda ulkan «Saturn-5» raketasi uch astronavtni — Nil Armstrong, Bazz Oldrin va Maykl Kollinzni koinotga olib chiqdi.
>> «Bu inson uchun kichik qadam, lekin insoniyat uchun ulkan sakrash.»
==20-iyul kuni== «Burgut» moduli Osoyishtalik dengiziga qo‘ndi. Armstrong va Oldrin Oy yuzasida ikki yarim soatcha yurib, asboblar o‘rnatdi va 20 kilogrammdan ortiq tuproq namunasini yig‘di. Kollinz esa bu vaqtda orbitada ularni kutib turdi.
Oyda shamol ham, yomg‘ir ham yo‘q. Shuning uchun ==astronavtlar qoldirgan izlar millionlab yillar saqlanib qolishi mumkin==.
1969–1972-yillarda jami 12 kishi Oyda yurdi. Shundan beri u yerga hech kim qadam bosmagan — lekin bugun bir qancha davlat ==Oyga qaytish rejalarini== tuzmoqda.`,
    q: ['Inson koinotni o‘rganishga sarflagan mablag‘ Yerdagi muammolarga sarflanishi kerakmidi?', '«Yer chiqishi» suratiga qarab, siz uchun «uy» tushunchasi qanday o‘zgaradi?'] },

  { cat: 'Tarix · Texnologiya', title: 'Gutenberg: dunyoni o‘zgartirgan bosma dastgoh', read: 3,
    lede: 'XV asrgacha har bir kitob qo‘lda ko‘chirilardi va bitta nusxa uchun oylar ketardi. Mayns shahridagi bir ustaxona buni abadiy o‘zgartirib yubordi.',
    img: [['Gutenberg Bible, Lenox Copy, New York Public Library, 2009. Pic 01.jpg', 'Gutenberg Injili, Nyu-York jamoat kutubxonasi — Wikimedia Commons, CC BY-SA 2.0'],
      ['Printing machine of Johanes Gutenbrg1.jpg', 'Gutenberg dastgohining nusxasi — jamoat mulki'],
      ['Musée de l\'imprimerie de Nantes - 075 - Presse à bras en bois, commandé par Gutenberg.jpg', 'Yog‘och bosma dastgoh, Nant bosmaxona muzeyi — Wikimedia Commons, CC BY-SA 4.0']],
    text: `Taxminan 1440-yillarda nemis ustasi ==Iogann Gutenberg== Mayns shahrida metalldan quyilgan, qayta ishlatsa bo‘ladigan harflar bilan bosish usulini yaratdi.
Uning siri bir nechta ixtironing uyg‘unligida edi: harflarni bir xil quyish uchun qolip, metallga yaxshi yopishadigan moyli siyoh va uzum siqish presslaridan andoza olingan dastgoh.
Qayta ishlatiladigan harflar bundan oldin ham bor edi: XI asrda Xitoyda Bi Shen loydan harflar yasagan, 1377-yilda Koreyada metall harflar bilan kitob bosilgan. Ammo aynan ==Gutenberg usuli Yevropada keng tarqaldi==.
>> Kitob boylarning xazinasidan oddiy odamning qo‘liga o‘tdi.
Taxminan 1455-yilda mashhur ==Gutenberg Injili== bosildi. Bugungi kungacha uning 40 dan ortiq nusxasi saqlanib qolgan va ular dunyodagi eng qimmat kitoblar qatoriga kiradi.
1500-yilga kelib Yevropadagi 200 dan ortiq shaharda bosmaxona ishlardi va ==millionlab kitob== chop etilgan edi. Kitob arzonlashdi, savodxonlik oshdi, olimlar kashfiyotlarini tezda bir-biriga yetkaza boshladi.
Ko‘plab tarixchilar bosma dastgohni Uyg‘onish davri, ilmiy inqilob va hatto zamonaviy gazetalar uchun asos deb hisoblaydi. Internet esa ba’zan ==«ikkinchi Gutenberg inqilobi»== deb ataladi.`,
    q: ['Bosma dastgoh kitobni arzonlashtirdi. Internet bilimni arzonlashtirdi. Unda nega hammamiz ham ko‘proq o‘qimaymiz?', 'Agar kitoblar bugun ham qo‘lda ko‘chirilganida, siz qaysi bitta kitobni saqlab qolgan bo‘lardingiz?'] },

  { cat: 'Tarix · Fan', title: 'Ulug‘bek rasadxonasi: Samarqanddan yulduzlarga', read: 4,
    lede: 'Amir Temurning nevarasi qilich emas, yulduzlar jadvali bilan tarixga kirdi. Uning Samarqanddagi rasadxonasi asrlar davomida dunyoning eng aniq astronomik markazlaridan biri bo‘lib qoldi.',
    img: [['Ulugh Beg observatory.JPG', 'Ulug‘bek rasadxonasi, Samarqand — Wikimedia Commons, CC BY-SA 2.5'],
      ['Observatie Ulugbek sextant.JPG', 'Ulkan sekstantning saqlanib qolgan yer osti qismi — Wikimedia Commons, CC BY-SA 4.0'],
      ['Antiquities of Samarkand. Madrasah of Ulugh Beg. Main Facade (Eastern) WDL3814.png', 'Ulug‘bek madrasasi, XIX asr albomidan — jamoat mulki'],
      ['Ulugh beg Madrasah.jpg', 'Registondagi Ulug‘bek madrasasi bugun — Wikimedia Commons, CC BY-SA 4.0']],
    text: `Mirzo Ulug‘bek ==1394-yilda== tug‘ilgan va yoshligidan Samarqandni boshqargan. U hukmdor bo‘lishi bilan birga matematika va astronomiyaga oshiq olim edi.
1417–1420-yillarda Registonda uning madrasasi qurildi. Bu yerda ilohiyot bilan birga ==matematika, astronomiya va falsafa== ham o‘qitilardi.
1420-yillarda Ko‘hak tepaligida uch qavatli rasadxona barpo etildi. Uning yuragi — radiusi qariyb 40 metr bo‘lgan ulkan ==meridian yoyi (sekstant)== edi. Asbob qanchalik katta bo‘lsa, o‘lchov shunchalik aniq chiqardi.
>> Teleskop hali ixtiro qilinmagan bir davrda Samarqandda yulduzlar ajoyib aniqlik bilan o‘lchangan.
Ulug‘bek va shogirdlari «Ziji Ko‘ragoniy» jadvallarini tuzdi. Unda ==mingdan ortiq yulduzning== o‘rni ko‘rsatilgan. Yil uzunligi ham hayratlanarli darajada aniq hisoblangan — farq bir daqiqaga ham yetmaydi.
Afsuski, 1449-yilda Ulug‘bek fojiali tarzda halok bo‘ldi, rasadxona esa keyinchalik vayron qilinib, unutildi.
Faqat ==1908-yilda arxeolog Vasiliy Vyatkin== qadimiy hujjatlar asosida uning o‘rnini topdi va sekstantning yer ostida saqlanib qolgan qismini qazib chiqardi.
Ulug‘bekning jadvallari keyinchalik Yevropada ham tarjima qilinib, nashr etildi. Bugun Oydagi bir krater va bir asteroid ==uning nomi bilan atalgan==.`,
    q: ['Nega ilmga qilingan sarmoya ba’zan hukmdorlarga qilichdan ko‘ra uzoqroq shon keltiradi?', 'Ulug‘bek bugun yashaganida qaysi fan sohasi bilan shug‘ullangan bo‘lardi deb o‘ylaysiz?'] },

  { cat: 'Dunyo · Siyosat', title: 'Yevropa Ittifoqi: ko‘mir va po‘latdan umumiy uygacha', read: 4,
    lede: 'Bir necha avlod mobaynida bir-biri bilan urushgan davlatlar qanday qilib umumiy pul, ochiq chegaralar va umumiy parlamentga ega bo‘ldi? Javob — 1950-yil may oyidagi bitta nutqda.',
    img: [['European Parliament Strasbourg Hemicycle - Diliff.jpg', 'Yevropa parlamenti majlislar zali, Strasburg — Wikimedia Commons, CC BY-SA 3.0'],
      ['Nicosia view with the European Union flag waving Cyprus presidency of the EU.JPG', 'Yevropa Ittifoqi bayrog‘i — Wikimedia Commons, CC BY-SA 3.0'],
      ['First European Assembly-Schuman Plan-Strasbourg - DPLA - 56dcacc9ae9130d71b00b5afd961d476.jpg', 'Shuman rejasi bo‘yicha birinchi assambleya — jamoat mulki']],
    text: `Ikkinchi jahon urushidan keyin Yevropa vayronaga aylangan edi. Fransiya tashqi ishlar vaziri Robert Shuman ==1950-yil 9-mayda== g‘alati tuyulgan taklif bilan chiqdi: Fransiya va Germaniyaning ko‘mir va po‘lat sanoatini umumiy boshqaruvga topshirish.
G‘oya oddiy edi: urush uchun eng zarur xomashyo birgalikda boshqarilsa, ==yangi urush «nafaqat aqlga sig‘maydigan, balki moddiy jihatdan imkonsiz»== bo‘lib qoladi.
1951-yilda oltita davlat — Fransiya, G‘arbiy Germaniya, Italiya, Belgiya, Niderlandiya va Lyuksemburg — Ko‘mir va po‘lat hamjamiyatini tuzdi. 1957-yilgi Rim shartnomasi esa ==umumiy bozor== yaratdi.
>> Urushda raqib bo‘lgan qo‘shnilar endi bir stol atrofida kelishishga o‘rgandi.
1992-yilgi Maastrixt shartnomasi bilan tashkilot 1993-yildan Yevropa Ittifoqi deb atala boshladi. 1999-yilda ==yevro== joriy etildi, 2002-yilda esa naqd pul sifatida muomalaga chiqdi.
Ittifoq vaqt o‘tib kengaydi; 2020-yilda Buyuk Britaniya undan chiqdi va a’zolar soni 27 taga tushdi. 2012-yilda Ittifoq Yevropada tinchlikni mustahkamlagani uchun ==Nobel tinchlik mukofotiga== sazovor bo‘ldi.
Tarafdorlar Ittifoq tinchlik, erkin savdo va harakat erkinligini ta’minlaganini ta’kidlaydi. Tanqidchilar esa milliy qarorlarning ko‘pi Bryusselga o‘tib ketganidan, byurokratiyadan shikoyat qiladi. Bu bahs Brexit ovoz berishida ayniqsa yaqqol ko‘rindi.
Har holda, Yevropa Ittifoqi tarixi bir haqiqatni eslatadi: ==iqtisodiy hamkorlik ba’zan eng yaxshi tinchlik shartnomasidan ham mustahkamroq bo‘ladi==.`,
    q: ['Qo‘shni davlatlar o‘rtasida qanday umumiy loyiha ularni do‘stroq qila oladi?', 'Hamkorlik uchun mustaqillikning bir qismidan voz kechishga arziydimi?'] },
];
const dayArticle = (n) => ARTICLES[((n ?? tashDay()) % ARTICLES.length + ARTICLES.length) % ARTICLES.length];

function maqola(arg) {
  setTab('home');
  const day = arg !== undefined && arg !== '' && !isNaN(arg) ? +arg : tashDay();
  const a = dayArticle(day);
  const d = new Date(Date.now() + 5 * 3600e3);
  const date = `${d.getUTCDate()}-${UZ_MONTHS[d.getUTCMonth()]}, ${d.getUTCFullYear()}`;
  const mk = s => esc(s).replace(/==(.+?)==/g, '<mark>$1</mark>');
  const lines = a.text.split('\n').map(s => s.trim()).filter(Boolean);
  const fig = ([f, cap], k) => `<figure class="ar-ph ph${k % 2}"><img src="${photoUrl(f).replace('width=360', 'width=800')}" alt="" loading="lazy" referrerpolicy="no-referrer"
      onload="this.parentNode.classList.add('ok')" onerror="this.parentNode.remove()"><figcaption>${esc(cap)}</figcaption></figure>`;
  // spread the photos through the text: hero first, the rest after every couple of paragraphs
  const rest = a.img.slice(1), step = Math.max(2, Math.floor(lines.length / (rest.length + 1)));
  let body = '', used = 0;
  lines.forEach((l, i) => {
    if (l.startsWith('>>')) body += `<blockquote class="ar-pull" style="--i:${i}">${mk(l.slice(2).trim())}</blockquote>`;
    else if (i === 0 && /^[A-Za-zА-Яа-я]/.test(l)) body += `<p style="--i:${i}"><span class="dc">${esc(l[0])}</span>${mk(l.slice(1))}</p>`;
    else body += `<p style="--i:${i}">${mk(l)}</p>`;
    if ((i + 1) % step === 0 && used < rest.length) body += fig(rest[used], ++used);
  });
  while (used < rest.length) body += fig(rest[used], ++used);
  render(`${backBtn()}
    <article class="ar" id="ar">
      <div class="ar-mast"><span class="ar-rule"></span><b>KITOB SEHRI GAZETASI</b><span class="ar-rule"></span></div>
      <div class="ar-meta"><span>${esc(a.cat)}</span><span>${date} · ~${a.read} daqiqa</span></div>
      <div class="ribbon">KUN MAQOLASI</div>
      <h1 class="ar-title">${esc(a.title)}</h1>
      <p class="ar-lede">${esc(a.lede)}</p>
      ${fig(a.img[0], 0)}
      <div class="ar-body">${body}</div>
      ${a.q && a.q.length ? `<section class="pg-q ar-q"><div class="pg-q-head"><span>❧</span> O‘ylab ko‘ring <span class="r">❧</span></div>
        ${a.q.map((q, k) => `<div class="pg-q-item"><b>${k + 1}</b><p>${esc(q)}</p></div>`).join('')}</section>` : ''}
      <div class="ar-end">❦ ❦ ❦</div>
    </article>
    <div class="row pg-btns"><button class="btn ghost" onclick="location.hash='#home'">BOSH SAHIFA</button></div>`, true);
  const el = document.getElementById('ar');
  requestAnimationFrame(() => el.classList.add('show'));
}
