/* Kitob Sehri — "Kitobdan parcha": every day one of the most meaningful passages from a great book,
   on a page dressed for its genre (love letter, detective's case file, winter tale, starry night, candlelit study, jazz age).
   ==text== marks the words that get the yellow highlighter. Translations of public-domain classics are our own. */
const PARA_THEMES = {
  love:   { label: 'Muhabbat maktubi', head: 'Sevgi haqida bir sahifa' },
  detect: { label: 'Detektiv daftari', head: 'Ish № 221B · Beyker-strit' },
  winter: { label: 'Qishki hikoya', head: 'Sovuq kechadan bir sahifa' },
  night:  { label: 'Yulduzlar ertagi', head: 'Yulduzlar ostidagi suhbat' },
  study:  { label: 'Mulohaza sahifasi', head: 'Sham yorug‘ida o‘qing' },
  deco:   { label: 'Jaz davri', head: 'Yashil chiroq tomon' },
  grief:  { label: 'Qayg‘uli muhabbat', head: 'Kuygan maktubdan qolgan satrlar' },
};
const WC = 'Wikimedia Commons';
const PARAS = [
  { theme: 'night', title: 'Kichkina shahzoda', orig: 'Le Petit Prince', author: 'Antuan de Sent-Ekzyuperi',
    img: [['Portrait of a red fox in Rautas fjällurskog.jpg', 'Tulki — ' + WC], ['Sahara Night Sky (229876491).jpeg', 'Sahro osmoni — ' + WC]],
    text: `— Alvido, — dedi tulki. — Endi senga sirimni aytaman. U juda oddiy: ==faqat yurak bilan ko‘rish mumkin.== ==Eng asosiy narsani ko‘z bilan ko‘rib bo‘lmaydi.==
— Eng asosiy narsani ko‘z bilan ko‘rib bo‘lmaydi, — deb takrorladi Kichkina shahzoda, buni eslab qolish uchun.
— Sening atirgulingni senga shu qadar qadrli qilgan narsa — ==unga sarflagan vaqtingdir.==
— Unga sarflagan vaqtim... — dedi Kichkina shahzoda, yodda saqlab qolish uchun.
— Odamlar bu haqiqatni unutib qo‘yishgan, — dedi tulki. — Lekin sen buni unutmasliging kerak. ==Sen o‘zing qo‘lga o‘rgatgan narsang uchun umrbod javobgarsan.== Sen o‘z atirguling uchun javobgarsan...` },

  { theme: 'detect', title: 'Bogemiyadagi janjal', orig: 'A Scandal in Bohemia', author: 'Artur Konan Doyl',
    img: [['Sherlock Holmes & Watson - The Adventure of the Empty House - Sidney Paget.jpg', 'Xolms va Uotson — S. Paget chizgan (1903)'], ['Magnifying glass on antique table.jpg', 'Lupa — ' + WC]],
    text: `— ==Siz ko‘rasiz, lekin kuzatmaysiz.== Farqi aniq. Masalan, dahlizdan shu xonaga ko‘tariladigan zinapoyani tez-tez ko‘rgansiz.
— Ha, tez-tez.
— Necha marta?
— Yuzlab marta bo‘lsa kerak.
— Unda ayting-chi, zinapoya necha pog‘ona?
— Necha pog‘ona? Bilmayman.
— Xuddi shunday! Siz kuzatmagansiz. Holbuki, ko‘rgansiz. Gap ham aynan shunda. Men esa uning o‘n yetti pog‘onaligini bilaman, chunki ==men ham ko‘rganman, ham kuzatganman.==` },

  { theme: 'love', title: 'G‘urur va xurofot', orig: 'Pride and Prejudice', author: 'Jeyn Ostin',
    img: [['Leighton-God Speed!.jpg', 'E. B. Leyton, «Oq yo‘l!» (1900)'], ['Red rose in bokeh (Unsplash).jpg', 'Atirgul — ' + WC]],
    text: `— Siz men bilan hazillashish uchun juda olijanobsiz, — dedi Darsi. — Agar tuyg‘ularingiz o‘tgan apreldagidek bo‘lsa, hoziroq ayting. ==Mening mehrim va orzularim o‘zgarmagan;== ammo ==sizning bir og‘iz so‘zingiz== meni bu haqda abadiy jim qiladi.
Elizabet uning qanchalik iztirobda ekanini sezib, endi gapirishga majbur bo‘ldi. Ravon bo‘lmasa-da, u darhol tushuntirdi: o‘sha paytdan beri uning tuyg‘ulari shu qadar o‘zgarib ketganki, endi bu so‘zlarni ==minnatdorlik va quvonch bilan== qabul qiladi.
Bu javob Darsiga, ehtimol, ==umrida hech qachon his qilmagan baxtni== berdi; va u qattiq sevgan odam bunday damda qanchalik dildan gapira olsa, shunchalik aqlli va shunchalik qaynoq gapirdi.` },

  { theme: 'winter', title: 'Hasrat', orig: 'Тоска', author: 'Anton Chexov',
    img: [['Nikolai Sverchkov - Winter Troika.jpg', 'N. Sverchkov, «Qishki troyka»']],
    text: `Ionaning g‘ami cheksiz. Agar uning ko‘ksi yorilib, g‘ami to‘kilsa, u butun dunyoni suv bosgandek bo‘lardi, ==ammo uni baribir hech kim ko‘rmaydi.==
Kechasi Iona otxonaga chiqadi. Ot pichan kavshab turibdi.
— Ana shunday, otginam... ==Kuzma Ionich yo‘q endi...== Olamdan o‘tdi... Bekordan-bekorga o‘ldi-ketdi... Endi, aytaylik, sening toychog‘ing bor, sen o‘sha toychoqning onasisan... Birdan o‘sha toychoq olamdan o‘tib qolsa... Achinarli-ku, a?
Otcha kavshab turib, quloq soladi va xo‘jayinining qo‘llariga iliq nafas puflaydi.
Iona berilib ketadi va ==unga hammasini aytib beradi...==` },

  { theme: 'grief', title: 'Shamolli tepaliklar', orig: 'Wuthering Heights', author: 'Emili Bronte',
    img: [['John Atkinson Grimshaw - A Wet Moon, Putney Road (1886).jpg', 'J. A. Grimshou, «Yomg‘irli oy» (1886)'], ['Person reading an open book with fallen leaves outdoors during autumn.jpg', 'Kuzgi kitob — ' + WC]],
    text: `— U mendan ko‘ra ko‘proq men o‘zimman. ==Qalblarimiz nimadan yaratilgan bo‘lmasin, uniki va meniki bir xil.==
Bu dunyodagi eng katta g‘amlarim — Xitklifning g‘amlari edi; men ularning har birini boshidan kuzatib, o‘zim his qildim. Hayotimdagi eng buyuk fikr — u. ==Agar hamma narsa yo‘q bo‘lib, faqat u qolsa, men ham borligimcha qolaveraman;== agar hamma narsa qolib, u yo‘q bo‘lsa, ==butun olam menga begona bo‘lib qoladi.==
Mening Lintonga muhabbatim o‘rmondagi barglarga o‘xshaydi: qish daraxtlarni o‘zgartirgandek, vaqt uni ham o‘zgartiradi. Xitklifga muhabbatim esa ==yer ostidagi mangu qoyalarga== o‘xshaydi: ko‘zni quvontirmaydi, lekin usiz bo‘lmaydi. ==Nelli, men — Xitklifman!==` },

  { theme: 'study', title: 'Bechoralar', orig: 'Les Misérables', author: 'Viktor Gyugo',
    img: [['Emile Bayard - Cosette.jpg', 'E. Bayar, Kozetta (1862)'], ['Kerze_--_2021_--_5335.jpg', 'Sham — D. Rabich, ' + WC]],
    text: `— Do‘stim, — dedi yepiskop, — ketishdan oldin mana bu shamdonlaringizni oling. Ular ham sizniki.
Keyin u Jan Valjanga yaqinlashib, past ovozda dedi:
— Hech qachon unutmang: ==siz bu kumushni halol odam bo‘lish uchun== sarflashga va’da berdingiz.
Jan Valjan hech qanday va’da berganini eslamasdi; u gangib qolgan edi. Yepiskop esa tantanali ohangda davom etdi:
— Jan Valjan, birodarim, ==siz endi yovuzlikka emas, ezgulikka tegishlisiz.== Men sizning qalbingizni sotib olyapman; ==uni qora o‘ylardan tortib olib, Xudoga topshiryapman.==` },

  { theme: 'deco', title: 'Buyuk Getsbi', orig: 'The Great Gatsby', author: 'F. Skott Fitsjerald',
    img: [['DSC 6585 A colorful fishing boat moored at night as a lone fisherman sits on the dock watching the harbor lights.jpg', 'Tungi bandargoh — ' + WC]],
    text: `Getsbi o‘sha ==yashil chiroqqa== ishonardi — yildan-yilga oldimizdan uzoqlashib borayotgan o‘sha jo‘shqin kelajakka.
U o‘shanda bizdan sirg‘alib qochgan edi, ammo bu muhim emas: ertaga biz yanada tezroq yuguramiz, qo‘llarimizni yanada uzoqroqqa cho‘zamiz... Va bir go‘zal tongda —
Shunday qilib, biz eshkak eshishda davom etamiz: ==oqimga qarshi suzayotgan qayiqlar kabi,== ==tinimsiz o‘tmish sari qaytarilib.==` },

  { theme: 'detect', title: 'To‘rtlik belgisi', orig: 'The Sign of the Four', author: 'Artur Konan Doyl',
    img: [['Sherlock Holmes - The Adventure of the Abbey Grange - Sidney Paget.jpg', 'Xolms va Uotson — S. Paget chizgan'], ['Sherlock Holmes and Professor Moriarty at the Reichenbach Falls - Sidney Paget.jpg', 'Raxenbax sharsharasi — S. Paget']],
    text: `— Unda u qanday kirgan? — deb so‘radim yana. — Eshik qulf, derazaga yetib bo‘lmaydi. Mo‘ri orqalimi?
— O‘choq juda tor, — deb javob berdi u. — Bu ehtimolni allaqachon o‘ylab ko‘rganman.
— Xo‘sh, qanday qilib?
— Siz qoidamni qo‘llamayapsiz, — dedi u bosh chayqab. — Necha marta aytganman: ==imkonsiz narsalarni chiqarib tashlaganingizdan so‘ng qolgan narsa, qanchalik aql bovar qilmas bo‘lmasin, haqiqatdir.== Eshikdan ham, derazadan ham, mo‘ridan ham kirmagani aniq. Xonada yashirinib turolmasligi ham aniq. Xo‘sh, unda qayerdan kelgan?
— ==Tomdagi tuynukdan!== — deb qichqirib yubordim.
— Albatta. Boshqa yo‘li yo‘q edi.` },

  { theme: 'grief', title: 'Romeo va Julyetta', orig: 'Romeo and Juliet', author: 'Uilyam Shekspir',
    img: [['Frank Bernard Dicksee - Romeo and Juliet, 1884.jpg', 'F. Diksi, «Romeo va Julyetta» (1884)'], ['036 Milky Way during Perseids seen from Oeschinensee with water reflections Photo by Giles Laurent.jpg', 'Yulduzli tun — G. Laurent, ' + WC]],
    text: `— Ey sevgilim! Ey rafiqam! Nafasingning asalini so‘rib olgan o‘lim ==go‘zalligingga hali kuch yetkaza olmabdi.== Lablaringda, yonoqlaringda hamon go‘zallik bayrog‘i qip-qizil hilpirab turibdi...
Ey aziz Julyetta, ==nega sen hamon bunchalik go‘zalsan?==
Men shu yerda, sen bilan qolaman va ==bu qorong‘i tun saroyidan boshqa hech qachon ketmayman.==
Ko‘zlar, so‘nggi bor boqinglar! Qo‘llar, ==so‘nggi bor quchinglar!== Lablar, ey nafas eshiklari, pok bo‘sa bilan muhr bosinglar...
Shunday qilib — ==bir bo‘sa bilan...==` },

  { theme: 'winter', title: 'Gugurt sotuvchi qizcha', orig: 'Den lille Pige med Svovlstikkerne', author: 'Hans Kristian Andersen',
    img: [['Match Girl 01.jpg', 'Gugurt sotuvchi qizcha — eski nashr rasmi'], ['Street lamps on a snowy corner of Rue Ontario at night, Montreal.jpg', 'Qorli tun — ' + WC]],
    text: `Sovuq tong pallasida, ikki uy orasidagi burchakda qizcha devorga suyanib o‘tirardi: yuzlari qizil, ==lablarida tabassum.== U eski yilning so‘nggi kechasida muzlab qolgan edi.
Yangi yil quyoshi kichkina jasad uzra ko‘tarildi. Qizcha qo‘lida ==bir dasta kuyib bitgan gugurt== bilan o‘tirardi.
— U isinmoqchi bo‘lgan ekan, — deyishdi odamlar.
Ammo ==uning qanday go‘zal narsalarni ko‘rganini,== buvisi bilan birga Yangi yil shodligiga qanday nur ichida kirib ketganini ==hech kim bilmadi.==` },

  { theme: 'love', title: 'Jeyn Eyr', orig: 'Jane Eyre', author: 'Sharlotta Bronte',
    img: [['Kerze_--_2021_--_5335.jpg', 'Sham — D. Rabich, ' + WC]],
    text: `— Siz meni his-tuyg‘usiz mashina deb o‘ylaysizmi? Og‘zimdagi bir burda nonim tortib olinsa, qadahimdagi bir tomchi obi hayot to‘kib yuborilsa ham chidayveraman deb o‘ylaysizmi?
==Men kambag‘al, nomsiz, xunuk va kichkina bo‘lganim uchun qalbim ham, yuragim ham yo‘q deb o‘ylaysizmi?== Adashasiz! ==Mening ham sizdek qalbim bor — va xuddi sizdek to‘la yuragim bor!==
Men siz bilan hozir na odatlar, na bu tana orqali gaplashyapman: ==mening ruhim sizning ruhingizga murojaat qilyapti== — go‘yo ikkimiz ham qabrdan o‘tib, Xudoning huzurida turgandek, ==teng holda — chunki biz tengmiz!==` },

  { theme: 'night', title: 'Baxtiyor Shahzoda', orig: 'The Happy Prince', author: 'Oskar Uayld',
    img: [['Plate 1 of The Happy Prince and Other Tales (1888).png', 'W. Kreyn, «Baxtiyor Shahzoda» (1888)'], ['Hirundo rustica - Barn Swallow 09.jpg', 'Qaldirg‘och — ' + WC]],
    text: `— Xayr, aziz Shahzoda! — dedi Qaldirg‘och. — Qo‘lingni o‘pishimga ruxsat berasanmi?
— Nihoyat Misrga uchib ketayotganingdan xursandman, kichkina Qaldirg‘och, — dedi Shahzoda. — Bu yerda juda uzoq qolib ketding. Ammo lablarimdan o‘p, ==chunki men seni sevaman.==
— Men Misrga ketmayapman, — dedi Qaldirg‘och. — Men O‘lim uyiga ketyapman. ==O‘lim — Uyquning ukasi-ku,== shunday emasmi?
U Baxtiyor Shahzodani lablaridan o‘pdi va uning oyoqlari ostiga jonsiz qulab tushdi.
O‘sha lahzada haykal ichida nimadir singandek g‘alati qarsillagan tovush eshitildi. ==Qo‘rg‘oshin yurak ikkiga bo‘linib ketgan edi.==` },

  { theme: 'winter', title: 'Shinel', orig: 'Шинель', author: 'Nikolay Gogol',
    img: [['Carl Kollmann Saint-Pétersbourg hiver.jpg', 'K. Kolman, «Qishki Peterburg»'], ['The winter Palace (North facade) in St. Petersburg in the 19th century.jpg', 'Qishki saroy, XIX asr']],
    text: `Faqat hazil haddan oshib, qo‘lini turtib, ishlashga qo‘yishmaganda, u: ==«Meni tinch qo‘ying, nega meni ranjitasiz?»== — derdi.
Uning so‘zlari va ovozida g‘alati bir narsa bor edi: unda shunday achinish uyg‘otadigan nimadir jaranglardiki, yaqinda ishga kirgan bir yigit, boshqalarga qo‘shilib uni masxara qilmoqchi bo‘lgan joyida, birdan ==yuragiga nayza sanchilgandek== to‘xtab qoldi.
Shundan keyin ham uzoq vaqt, eng quvnoq damlarida ham, ko‘z oldiga o‘sha past bo‘yli, peshonasi taqir amaldor kelaverardi. Va o‘sha yurakni ezuvchi so‘zlarda yigit boshqa so‘zlarni eshitardi: ==«Men sening birodaringman».==` },

  { theme: 'grief', title: 'Sehrgarlar sovg‘asi', orig: 'The Gift of the Magi', author: 'O. Genri',
    img: [['Book-rose-and-candle-on-teak.jpg', 'Kitob, atirgul va sham — ' + WC], ['Couple sharing an umbrella in Nottingham, England.jpg', 'Bir soyabon ostida — ' + WC]],
    text: `Della sochini sotib, Jimning soatiga oltin zanjir olgan edi. Jim esa paketni ochib, Della uzoq yillar vitrinada orzu qilib qaragan ==toshbaqa chig‘anog‘idan yasalgan taroqlarni== ko‘rdi — endi ularni taqadigan sochlar yo‘q edi.
Della taroqlarni ko‘ksiga bosdi va nihoyat ko‘zlarini ko‘tarib, jilmayib dedi:
— Mening sochim juda tez o‘sadi, Jim!
Jim esa divanga cho‘kdi, qo‘llarini boshi ortiga qo‘yib kuldi:
— Della, keling, sovg‘alarimizni bir chetga olib qo‘yaylik. Ular hozircha ishlatish uchun juda go‘zal. ==Men taroqlaringizga pul topish uchun soatimni sotdim.==
Ular bir-biri uchun ==uyidagi eng qimmatli xazinasini== nodonlarcha qurbon qilgan ikki bola edi. Lekin shuni aytib qo‘yay: ==sovg‘a beruvchilarning eng donolari aynan shu ikkisi edi.==` },

  { theme: 'study', title: 'Jinoyat va jazo', orig: 'Преступление и наказание', author: 'Fyodor Dostoyevskiy',
    img: [['Moika river Griboedov Canal Adamini House Saint Petersburg.jpg', 'Peterburg kanallari — ' + WC]],
    text: `Ular nimadir demoqchi bo‘ldilar, lekin gapira olmadilar. Ko‘zlarida yosh turardi. Ikkalasi ham rangpar va ozg‘in edi; ammo bu kasalmand yuzlarda ==yangilangan kelajak shafag‘i== allaqachon porlab turardi.
==Ularni muhabbat qayta tiriltirgan edi:== birining qalbida ikkinchisi uchun ==hayotning bitmas-tuganmas buloqlari== bor edi.
Ular kutishga va sabr qilishga ahd qilishdi. Oldinda yana yetti yil bor edi... Ammo ==u qayta tirilgan edi va buni bilardi,== yangilangan butun vujudi bilan buni his qilardi.` },

  { theme: 'study', title: 'Ikki shahar qissasi', orig: 'A Tale of Two Cities', author: 'Charlz Dikkens',
    img: [['Cover for A Tale of Two Cities, by Phiz.jpeg', 'Fiz, birinchi nashr muqovasi (1859)'], ['T2C The Double Recognition, by Phiz.jpeg', 'Fiz chizgan rasm (1859)']],
    text: `O‘sha kechasi shahar bo‘ylab u haqda: bu yerda ko‘rilgan ==eng osuda yuz== uniki edi, deb gapirishdi.
Agar u so‘nggi o‘ylarini aytib ketganida, ular, ehtimol, shunday bo‘lardi:
«Men jonimni fido qilayotgan odamlarning hayotini ko‘ryapman: ==osuda, foydali, farovon va baxtli.== Men ularning qalbida, avloddan avlodga, ==qadrlanib yashashimni== ko‘ryapman...
==Men qilayotgan ish — hayotimda qilgan har qanday ishimdan ko‘ra ancha, ancha ezguroq;== men boradigan oromgoh esa — men bilgan har qanday oromdan ancha, ancha osudaroq.»` },
];

/* two questions to think about after each passage */
const PARA_Q = {
  'Kichkina shahzoda': ['Siz kimga yoki nimaga eng ko‘p vaqtingizni bergansiz — va u sizga shu sabab qadrlimi?', '«Qo‘lga o‘rgatgan» insoningiz uchun bugun qanday mas’uliyatni his qilasiz?'],
  'Bogemiyadagi janjal': ['Har kuni ko‘rib, lekin hech qachon «kuzatmagan» narsangiz nima?', 'Bugun bir odamni yoki joyni Xolms ko‘zi bilan kuzatsangiz, nimani birinchi payqardingiz?'],
  'G‘urur va xurofot': ['Siz ham kimnidir birinchi taassurotga qarab noto‘g‘ri baholaganmisiz?', 'Fikringizni o‘zgartirish uchun ko‘proq jasorat kerakmi yoki g‘urur?'],
  'Hasrat': ['Atrofingizda gapini eshitadigan odami yo‘q kim bor deb o‘ylaysiz?', 'Oxirgi marta kimnidir shoshmasdan, oxirigacha qachon tingladingiz?'],
  'Shamolli tepaliklar': ['Muhabbat insonni kuchli qiladimi yoki zaif?', 'Ketrin Lintonni emas, Xitklifni tanlasa, hikoya qanday tugardi deb o‘ylaysiz?'],
  'Bechoralar': ['Sizga bir marta ko‘rsatilgan ishonch hayotingizni o‘zgartirganmi?', 'Jazo emas, kechirim odamni ko‘proq tuzata oladimi?'],
  'Buyuk Getsbi': ['O‘tmishni qaytarib bo‘lmasligini bila turib, nega unga intilamiz?', 'Sizning «yashil chirog‘ingiz» — uzoqdagi orzuingiz nima?'],
  'To‘rtlik belgisi': ['Imkonsiz narsalarni chiqarib tashlagach qolgan haqiqatni qabul qilish nega qiyin?', 'Hayotingizdagi bir muammoni Xolms usulida — faqat dalillar bilan — yechib ko‘rsangiz-chi?'],
  'Romeo va Julyetta': ['Ism yoki nasl insonni qadrli qiladimi, yoki uning o‘zi?', 'Oilalar dushmanligi bo‘lmaganida, bu sevgi baribir fojia bilan tugarmidi?'],
  'Gugurt sotuvchi qizcha': ['Bayram kechasi biz kimlarni ko‘rmay o‘tib ketamiz?', 'Bugun bitta «gugurt» — kichik yaxshilik bilan kimningdir kunini yoritsangiz, kim bo‘lardi?'],
  'Jeyn Eyr': ['O‘zingizni erkin his qilish uchun nimadan voz kechishga tayyor emassiz?', 'Hurmatsiz muhabbat muhabbat bo‘la oladimi?'],
  'Baxtiyor Shahzoda': ['Boshqalarga berib, o‘zi «kambag‘al» qolgan odamni bilasizmi?', 'Baxt nimada: borligida yoki berishdami?'],
  'Shinel': ['Kichik odamni kim himoya qiladi — jamiyatmi, yoki har birimizmi?', 'Siz ham kimnidir faqat «lavozimiga» qarab baholaganmisiz?'],
  'Sehrgarlar sovg‘asi': ['Eng qimmat sovg‘a narxi bilan o‘lchanadimi?', 'Siz yaqiningiz uchun eng qadrli narsangizdan voz kecha olarmidingiz?'],
  'Jinoyat va jazo': ['«Buyuk maqsad» yomon vositani oqlay oladimi?', 'Vijdon azobi qonun jazosidan og‘irroqmi?'],
  'Ikki shahar qissasi': ['Boshqa birov uchun o‘z hayotini berishni nima mumkin qiladi?', 'Sidni Karton oxirida haqiqatan ham «baxtliroq» edimi?'],
};

const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const tashDay = () => Math.floor((Date.now() + 5 * 3600e3) / 864e5);
const dayPara = (n) => PARAS[((n ?? tashDay()) % PARAS.length + PARAS.length) % PARAS.length];

/* small original drawings for each theme */
const PARA_DECOR = {
  love: `<svg class="pd-seal" viewBox="0 0 80 80" aria-hidden="true"><defs><radialGradient id="pwax" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#d0574c"/><stop offset=".55" stop-color="#8e2219"/><stop offset="1" stop-color="#561009"/></radialGradient></defs>
      <path d="M40 4c8 0 10 6 16 7s12 2 14 9-2 11 0 17 6 11 2 17-10 5-14 10-6 12-14 12-9-7-15-10-13-3-16-10 1-11-1-17-6-11-2-17 10-5 14-8 8-10 16-10z" fill="url(#pwax)"/>
      <circle cx="40" cy="40" r="22" fill="none" stroke="#5a1009" stroke-width="2"/><circle cx="40" cy="40" r="19" fill="none" stroke="#e08a7c" stroke-opacity=".35"/>
      <path d="M40 52c-12-8-16-14-12-20 3-4 9-3 12 2 3-5 9-6 12-2 4 6 0 12-12 20z" fill="#6a140c" stroke="#e8a090" stroke-opacity=".4"/></svg>
    <svg class="pd-rose" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke-linecap="round">
      <path d="M10 112C30 90 46 70 58 46" stroke="#5e6b3a" stroke-width="2.4"/><path d="M30 92c-10-2-16 2-18 8 8 2 14-2 18-8zM44 72c10-6 18-4 20 2-8 4-14 2-20-2z" fill="#7a8a48" opacity=".8"/>
      <path d="M58 46c-10-4-12-16-2-22 4-8 16-10 22-2 10 0 14 10 8 18-2 10-14 14-22 8-2 0-4-1-6-2z" fill="#a8323a" opacity=".85"/>
      <path d="M62 40c-4-6 0-12 6-12s10 6 6 10-10 6-12 2zM66 36c2-2 4-2 5 0" stroke="#5a0e16" stroke-width="1.4"/>
      <path d="M54 30c6-4 14-4 18 0M76 24c6 2 10 8 8 14" stroke="#e0868c" stroke-width="1" opacity=".6"/></g></svg>`,
  detect: `<svg class="pd-hat" viewBox="0 0 140 90" aria-hidden="true"><g stroke="#2b1d0e" stroke-width="1.6" stroke-linejoin="round">
      <path d="M22 62c4-30 26-46 48-46s44 16 48 46" fill="#6b5a3c"/><path d="M22 62c16 8 80 8 96 0" fill="#4a3c26"/>
      <path d="M24 60c-10 2-20 6-20 10 14 2 30-2 40-6M116 60c10 2 20 6 20 10-14 2-30-2-40-6" fill="#5a4a30"/>
      <path d="M36 30c12 6 56 6 68 0M30 44c14 6 66 6 80 0" fill="none" stroke="#8a7650" stroke-dasharray="3 3"/>
      <path d="M70 16v-6" /><circle cx="70" cy="9" r="3" fill="#4a3c26"/>
      <path d="M44 40l-4 26M96 40l4 26" fill="none" stroke="#3a2c18" opacity=".5"/></g></svg>
    <svg class="pd-lens" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="plg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#cfe4ee" stop-opacity=".12"/><stop offset="1" stop-color="#6a8a9a" stop-opacity=".25"/></radialGradient></defs>
      <path d="M74 74l36 36" stroke="#3a2412" stroke-width="12" stroke-linecap="round"/><path d="M74 74l10 10" stroke="#b08a3a" stroke-width="13" stroke-linecap="round"/>
      <circle cx="48" cy="48" r="36" fill="url(#plg)" stroke="#b08a3a" stroke-width="7"/><circle cx="48" cy="48" r="36" fill="none" stroke="#5a3a12" stroke-width="1.5"/>
      <path class="pd-glint" d="M26 34c6-10 16-14 24-14" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/></svg>
    <svg class="pd-pipe" viewBox="0 0 120 60" aria-hidden="true"><path d="M6 22c20 4 50 6 70 2" stroke="#2b1d0e" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M74 14h30c2 14-2 30-16 32s-16-12-14-32z" fill="#4a2a12" stroke="#2b1d0e" stroke-width="1.5"/><ellipse cx="89" cy="14" rx="15" ry="3.5" fill="#1a0e06"/>
      <path class="pd-smoke" d="M88 10c-6-8 6-10 0-18s4-10 2-14" stroke="#7a6a5a" stroke-width="2" fill="none" opacity=".5"/></svg>
    <div class="pd-stamp">MAXFIY</div><div class="pd-ring" aria-hidden="true"></div><div class="pd-fog" aria-hidden="true"></div>`,
  winter: `<div class="pd-snow" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(6 + (i * 7) % 9)}s;--t:${-((i * 13) % 11)}s;--s:${2 + (i % 4)}px"></i>`).join('')}</div>`,
  night: `<div class="pd-stars" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 53) % 100}%;top:${(i * 29) % 100}%;--t:${((i * 7) % 30) / 10}s;--s:${1 + (i % 3)}px"></i>`).join('')}</div>
    <svg class="pd-planet" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="70" r="34" fill="#c9a86a" opacity=".85"/><path d="M30 60c14 6 46 6 60 0" stroke="#8a6a3a" stroke-width="2" fill="none"/>
      <path d="M58 36v-12" stroke="#4a6a2a" stroke-width="2"/><path d="M58 24c-4-6 0-10 4-8 4-4 8 2 4 6-2 4-6 4-8 2z" fill="#c03040"/><path d="M58 32c-4-2-6 0-8 2" stroke="#4a6a2a" stroke-width="1.6" fill="none"/></svg>`,
  study: `<svg class="pd-candle" viewBox="0 0 60 120" aria-hidden="true"><circle class="pd-glow" cx="30" cy="30" r="28" fill="url(#iGlow)"/>
      <path class="pd-flame" d="M30 40c-7-8-2-18 0-24 3 7 8 15 0 24z" fill="#ffcf6e"/><path d="M30 40c-3-4-1-8 0-11 2 4 3 7 0 11z" fill="#fff6d0"/>
      <rect x="22" y="40" width="16" height="56" rx="2" fill="#efe3c8"/><path d="M22 46c4 3 6-2 10 2s4 0 6-2" stroke="#d8c8a0" fill="none"/>
      <path d="M8 98h44l-6 8H14z" fill="url(#iGold)"/><ellipse cx="30" cy="98" rx="22" ry="4" fill="#b08a3a"/></svg>
    <svg class="pd-quill" viewBox="0 0 80 120" aria-hidden="true"><path d="M70 4C40 18 22 50 16 96l4 2C28 60 46 30 70 4z" fill="url(#iWing)" stroke="#8a7450" stroke-width=".8"/>
      <path d="M62 14l-12 4M56 24l-12 4M50 34l-11 4M44 46l-10 4M38 58l-8 4" stroke="#a8946a" stroke-width=".8"/><path d="M16 96l-4 18" stroke="#2b1d0e" stroke-width="2" stroke-linecap="round"/></svg>`,
  deco: `<svg class="pd-fan" viewBox="0 0 200 100" aria-hidden="true"><g fill="none" stroke="url(#iGold)" stroke-width="1.2">
      ${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i + 1) / 10; return `<path d="M100 100L${(100 - Math.cos(a) * 90).toFixed(1)} ${(100 - Math.sin(a) * 90).toFixed(1)}"/>`; }).join('')}
      <path d="M10 100a90 90 0 0 1 180 0M30 100a70 70 0 0 1 140 0M50 100a50 50 0 0 1 100 0"/></g></svg>
    <div class="pd-green" aria-hidden="true"></div>`,
  grief: `<svg class="pd-burn" aria-hidden="true"><defs><filter id="burnF" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter>
      <filter id="burnG" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="26"/><feGaussianBlur stdDeviation="3"/></filter></defs>
      <rect class="b-ember" x="0" y="0" width="100%" height="100%" filter="url(#burnG)"/><rect class="b-char" x="0" y="0" width="100%" height="100%" filter="url(#burnF)"/><rect class="b-out" x="0" y="0" width="100%" height="100%" filter="url(#burnF)"/></svg>
    <div class="pd-embers">${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 41 + 7) % 100}%;--d:${5 + (i % 5)}s;--t:${-((i * 9) % 13) / 2}s"></i>`).join('')}</div>`,
};

const markup = s => esc(s).replace(/==(.+?)==/g, '<mark>$1</mark>');
function paragraf(arg) {
  setTab('home');
  const day = arg !== undefined && arg !== '' && !isNaN(arg) ? +arg : tashDay();
  const p = dayPara(day), th = PARA_THEMES[p.theme];
  const d = new Date(Date.now() + 5 * 3600e3);
  const date = `${d.getUTCDate()}-${UZ_MONTHS[d.getUTCMonth()]}`;
  const lines = p.text.split('\n').map(s => s.trim()).filter(Boolean);
  const nw = p.text.split(/\s+/).length;
  const photo = ([f, cap], k) => `<figure class="pg-ph ph${k}"><span class="pg-tape" aria-hidden="true"></span>
      <img src="${photoUrl(f).replace('width=360', 'width=640')}" alt="" loading="lazy" referrerpolicy="no-referrer" onload="this.parentNode.classList.add('ok')" onerror="this.parentNode.remove()">
      <figcaption>${esc(cap)}</figcaption></figure>`;
  render(`${backBtn()}
    <article class="pg pg-${p.theme}" id="pg">
      <div class="pg-orn-layer" aria-hidden="true">${PARA_DECOR[p.theme] || ''}</div>
      <div class="ribbon">KITOBDAN PARCHA</div>
      <header class="pg-head"><span class="pg-genre">${th.label}</span><span class="pg-date">${date} · ~${Math.max(1, Math.round(nw / 150))} daqiqa</span></header>
      <div class="pg-title-top">${th.head}</div>
      ${p.img[0] ? photo(p.img[0], 0) : ''}
      <div class="pg-text">
        ${p.img[1] ? photo(p.img[1], 1) : ''}
        ${lines.map((l, i) => `<p style="--i:${i}">${i === 0 && /^[A-Za-zА-Яа-яЁё]/.test(l) ? `<span class="dc">${l[0]}</span>${markup(l.slice(1))}` : markup(l)}</p>`).join('')}
      </div>
      <footer class="pg-end" style="--i:${lines.length}">
        <div class="pg-orn" aria-hidden="true">❦</div>
        <div class="pg-book">«${esc(p.title)}»</div>
        ${p.orig ? `<div class="pg-orig">${esc(p.orig)}</div>` : ''}
        <div class="pg-author">${esc(p.author)}</div>
      </footer>
      ${(PARA_Q[p.title] || []).length ? `<section class="pg-q" style="--i:${lines.length + 1}">
        <div class="pg-q-head"><span>❧</span> O‘ylab ko‘ring <span class="r">❧</span></div>
        ${PARA_Q[p.title].map((q, k) => `<div class="pg-q-item"><b>${k + 1}</b><p>${esc(q)}</p></div>`).join('')}
      </section>` : ''}
    </article>
    <div class="row pg-btns">
      <button class="btn" onclick="PICK={title:'${esc(p.title).replace(/'/g, "\\'")}',author:'${esc(p.author)}'};location.hash='#setup'">TEST YECHISH</button>
      <button class="btn ghost" onclick="location.hash='#home'">BOSH SAHIFA</button>
    </div>`, true);
  const pg = document.getElementById('pg');
  requestAnimationFrame(() => pg.classList.add('show'));
}
