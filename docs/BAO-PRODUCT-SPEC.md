# BAO — Bilim Arena Online
## Mahsulot spetsifikatsiyasi va ishlab chiqish yo‘l xaritasi

**Mahsulot yo‘nalishi:** avval professional veb-platforma, keyin Android va iOS ilovalari.  
**Auditoriya:** maktab o‘quvchilari, universitet talabalari, o‘qituvchilar va ta’lim tashkilotlari.  
**Ishlab chiqish qoidasi:** barcha yangi ishlar alohida feature branch/preview muhitida bajariladi. Production `main` faqat egasining aniq roziligidan keyin yangilanadi.

## 1. Mahsulot maqsadi

BAO — dars, mustaqil o‘rganish, baholash va jonli jamoaviy musobaqalarni bitta platformada birlashtiruvchi ta’lim muhiti. Platforma Kahoot, Quizizz/Wayground, Blooket, Gimkit, Wordwall, Genially, Mentimeter, Quizlet, Nearpod, Socrative, Baamboozle va AhaSlides kabi mahsulotlarda uchraydigan foydali ta’limiy imkoniyatlardan ilhom oladi. BAO ularning interfeysini ko‘chirmaydi; o‘zining yagona, tushunarli va kengaytiriladigan tajribasini yaratadi.

## 2. Foydalanuvchi rollari

- **O‘qituvchi / muallif:** material yaratadi, tahrirlaydi, saqlaydi, sinf yoki guruhga tarqatadi, jonli mashg‘ulotni boshqaradi va natijalarni ko‘radi.
- **O‘quvchi / talaba:** PIN yoki havola orqali qo‘shiladi, topshiriqlarni bajaradi, mustaqil mashq qiladi va o‘z natijalarini ko‘radi.
- **Tashkilot administratori:** foydalanuvchilar, guruhlar, ruxsatlar va tashkilot darajasidagi statistikani boshqaradi.
- **Mehmon:** ochiq viktorinalar va ommaviy materiallarni ko‘rishi mumkin; shaxsiy ma’lumotlar va boshqaruv amallari himoyalangan bo‘ladi.

## 3. Asosiy navigatsiya

Yuqori o‘ng tomonda uch chiziqli menyu. Unda faqat yuqori darajadagi bo‘limlar bo‘ladi:
- Bosh sahifa
- Viktorina yaratish
- Jonli musobaqa
- Ochiq viktorinalar
- Mening materiallarim
- Reyting va natijalar
- Sinflar va guruhlar
- Profil va sozlamalar

Metodga xos sozlamalar asosiy menyuga chiqarilmaydi. Ular tanlangan metod muharririning ichida joylashadi.

## 4. Metodlar kutubxonasi

Joriy katalog 76 ta metod va 8 ta mavzuli toifani o‘z ichiga oladi. Tekshiruvda katalogdagi 76 metodning barchasi muharrirdagi engine guruhlaridan biriga bog‘langan, ammo hozirgi bog‘lanish metodning to‘liq mustaqil mexanizmi borligini anglatmaydi.

Har bir metod uchun quyidagilar alohida aniqlanadi:
1. Metodning maqsadi va ta’limiy ssenariysi.
2. Muallif kiritadigan ma’lumotlar va maydonlar.
3. Ishtirokchi ko‘radigan ekran va o‘zaro ta’sir.
4. Javobni tekshirish yoki natijani hisoblash qoidasi.
5. Vaqt, ball, urinish va yordam qoidalari (metodga tegishli bo‘lsa).
6. Yakka tartibdagi va jamoaviy ishlash rejimi (metodga tegishli bo‘lsa).
7. Natijalarni saqlash va tahlil qilish.
8. Metodga xos avtomatlashtirilgan sinovlar.

### Metod oilalari

- Test va viktorina
- Boshqotirma
- Tasodifiy tanlov
- Moslashtirish va tartiblash
- Tezkor musobaqa
- Ta’lim va tahlil
- Rasm, video va audio
- Simulyatsiya

Bir oiladagi metodlar umumiy UI komponentlarini qayta ishlatishi mumkin, ammo farqli qoidalari bo‘lsa, alohida gameplay/interaction implementatsiyasiga ega bo‘lishi shart.

## 5. Muharrir uchun talablar

- Savol, javob, variant, izoh va baholash mezonlarini kiritish.
- Rasm, audio va video qo‘shish; yuklangan fayl turi va hajmini tekshirish.
- Metodga qarab vaqt, ball, qiyinlik, urinish, aralashtirish va yordamlarni sozlash.
- O‘zgarishlarni avtomatik saqlash va qo‘lda saqlash holatini ko‘rsatish.
- Materialni oldindan ko‘rish va haqiqiy ishtirokchi rejimida sinash.
- Materialni qayta ochish, nusxalash, tahrirlash, ulashish va eksport/import qilish.
- Maydonlarni tekshirish va foydalanuvchiga tushunarli xato xabarlarini ko‘rsatish.
- Klaviatura bilan boshqarish va mobil ekranlarda qulay ishlash.

## 6. Jonli musobaqa

- O‘qituvchi xona yaratadi; tizim noyob PIN/havola beradi.
- Ishtirokchilar PIN yoki havola bilan qo‘shiladi.
- Ishtirokchi va jamoa rejimlari qo‘llab-quvvatlanadi.
- Boshlovchi savol/raundni boshqaradi; ishtirokchi ekrani maxfiy javobni oldindan ko‘rmaydi.
- Javoblar serverda tekshiriladi; ball va vaqt qoidalari server tomonidan hisoblanadi.
- Jonli reyting, raund yakuni, umumiy natija va qayta boshlash.
- Uzilib qolgan ulanishdan qayta qo‘shilish va xona holatini tiklash.
- Xona va natijalar faqat vaqtinchalik xotirada qolib ketmasligi, zarur holatda bazada saqlanishi.

## 7. Ma’lumotlar va xavfsizlik

Supabase — autentifikatsiya va doimiy ma’lumotlar saqlash uchun mo‘ljallangan backend. Joriy loyihada Supabase jadvallari mavjudligi ma’lum, lekin amaldagi ilova oqimi hali ular bilan to‘liq ishlamaydi.

Rejalashtirilgan asosiy obyektlar:
- profillar va rollar;
- sinflar/guruhlar va a’zolik;
- viktorinalar va metod konfiguratsiyasi;
- savollar/topshiriqlar va media fayllar;
- jonli xonalar, ishtirokchilar, javoblar;
- urinishlar, ballar, natijalar va hisobotlar.

Xavfsizlik tamoyillari:
- maxfiy server kalitlari brauzerga berilmaydi;
- foydalanuvchi faqat o‘ziga tegishli yoki unga ulashilgan ma’lumotga kira oladi;
- barcha ochiq jadvallarda mos RLS siyosatlari bo‘ladi;
- rolni foydalanuvchi tahrirlay oladigan profil metadata orqali ishonchli deb qabul qilinmaydi;
- jonli o‘yin ballari va to‘g‘ri javoblar server tomonda tekshiriladi.

## 8. Ishlab chiqish bosqichlari

### 0-bosqich — audit va asos
- Joriy branch, production va preview holatini ajratib tekshirish.
- 76 metodning to‘liq inventarizatsiyasi va har biriga qabul mezonlarini yozish.
- Avtomatlashtirilgan testlar va kod sifati tekshiruvini kuchaytirish.
- Mobil, planshet va katta ekran uchun dizayn tizimini belgilash.

### 1-bosqich — platforma poydevori
- Bosh sahifa, navigatsiya, autentifikatsiya va rollar.
- Profil, sinf/guruh va materiallar kutubxonasi.
- Ma’lumotlarni Supabase bilan xavfsiz saqlash.
- Responsive dizayn va kirish imkoniyati.

### 2-bosqich — metod muharriri va gameplay
- Metodlar oilasi bo‘yicha haqiqiy muharrirlar.
- Har bir metod uchun o‘ziga xos ishtirokchi tajribasi va tekshiruv logikasi.
- Media, vaqt, ball, yordam, saqlash va eksport.
- Har bir metodga alohida avtomatlashtirilgan sinov.

### 3-bosqich — jonli musobaqa
- PIN orqali xona, jamoa/ishtirokchi qo‘shilishi.
- Real-time savol, javob, timer, reyting va natija.
- Qayta ulanish, server tekshiruvi va doimiy saqlash.

### 4-bosqich — mustaqil ta’lim va tahlil
- Uy vazifasi, mustaqil mashq, ochiq viktorinalar.
- O‘qituvchi hisobotlari, o‘quvchi taraqqiyoti va reytinglar.
- Flash kartalar, dars/taqdimot va interaktiv mashg‘ulotlar.

### 5-bosqich — yakuniy veb QA va reliz
- Barcha metodlar bo‘yicha funksional sinov.
- Rollar va ruxsatlar bo‘yicha xavfsizlik sinovi.
- Mobil, planshet, desktop va katta monitor sinovi.
- Yuklama, xatolik, qayta ulanish va ma’lumot yo‘qolishi sinovi.
- Faqat egasining tasdig‘idan keyin production relizi.

### 6-bosqich — Android va iOS
- Veb backend va API bilan umumiy ishlaydigan mobil mijoz.
- Push bildirishnomalar, mobil media yuklash va mobilga mos jonli o‘yin.
- App Store va Google Play talablariga muvofiq sinov va nashr.

## 9. Har bir funksiyaning tayyor deb hisoblanish mezoni

Funksiya faqat quyidagi shartlar bajarilganda tayyor hisoblanadi:
- dizayn va matnlar tushunarli, responsive;
- asosiy foydalanuvchi oqimi boshidan oxirigacha ishlaydi;
- ma’lumot saqlanadi va qayta ochilganda tiklanadi;
- noto‘g‘ri/kutilmagan kiritmalar xavfsiz boshqariladi;
- ruxsatlar va maxfiy ma’lumotlar himoyalangan;
- avtomatlashtirilgan hamda qo‘lda sinovdan o‘tgan;
- xatolar tuzatilgan va preview muhitida qayta tekshirilgan.

## 10. Hozirgi texnik holat va cheklovlar

- Mavjud veb-server Node.js, Express va Socket.IO asosida.
- Mavjud jonli xona oqimi uchta jamoaga mo‘ljallangan va xona holati server xotirasida saqlanadi.
- Metodlar katalogi 76 ta yozuvdan iborat.
- Muharrir hozircha 8 ta umumiy engine oilasidan foydalanadi; bu to‘liq metodlar implementatsiyasi emas.
- Joriy saqlash asosan brauzer localStorage va JSON import/eksportga tayangan.
- Supabase jadvallari mavjud, lekin ishchi oqim bilan to‘liq integratsiya qilinmagan.
- Mavjud preview — ishlab chiqish muhiti; production bilan tenglashtirilmaydi.

## 11. Birinchi amaliy texnik vazifalar

1. 76 metod uchun aniq konfiguratsiya sxemasi va alohida qabul mezonlari.
2. Muharrirni metod oilalari bo‘yicha modullarga ajratish.
3. Moslashtirish, krossvord, baraban, buzzer va simulyatsiya kabi metodlarda haqiqiy interaktiv mexanizmlarni yaratish.
4. Har bir mexanizm uchun avtomatlashtirilgan test.
5. Saqlashni localStorage prototipidan autentifikatsiyalangan, RLS bilan himoyalangan server saqlashga o‘tkazish.
6. Jonli o‘yinni qayta ulanish va server tekshiruvi bilan mustahkamlash.

---
**Muhim:** bu hujjat reja va qabul mezonlarini belgilaydi; unda sanab o‘tilgan kelajak funksiyalar tayyor deb da’vo qilinmaydi.


## 12. Muhim strategik yangilanish: BAO metodlar bilan cheklanmaydi

76 ta metod — BAO uchun yakuniy chegara emas. Bu faqat avvalgi katalogning dastlabki ro‘yxati. Mahsulotning asosiy tamoyili — **kengaytiriladigan ta’lim va interaktiv o‘yin platformasi**. Metodlar soni talab, foydalanuvchi ehtiyoji va sifatli implementatsiya bilan kengayadi. Yangi metod qo‘shish uchun katalogni yoki asosiy arxitekturani qayta yozish talab qilinmasligi kerak.

### 12.1. Ilhom olinadigan platformalarning foydali imkoniyatlari

Quyidagi ro‘yxat rasmiy mahsulot hujjatlari va yordam sahifalaridagi funksiyalarni o‘rganish asosida tuzildi. BAO ularni aynan ko‘chirmaydi; o‘z foydalanuvchilari uchun mos, yagona tajribaga aylantiradi.

- **Kahoot:** PIN orqali jonli o‘yin, individual va jamoaviy rejim, tezkor savol-javob, viktorina, to‘g‘ri/noto‘g‘ri, tartiblash/puzzle, so‘z buluti, so‘rov, ochiq javob, taqdimot, jonli savol-javob, mustaqil topshiriq va hisobotlar.
- **Wayground (sobiq Quizizz):** ko‘p turdagi savollar, ko‘p javobli tanlov, bo‘sh joyni to‘ldirish, ochiq javob, interaktiv video, matn asosidagi topshiriqlar, chizish, audio/video javob, uy vazifasi, mustaqil mashq, moslashtirilgan topshiriq va batafsil tahlil.
- **Blooket:** savollarni turli qisqa o‘yin ssenariylariga bog‘lash, mukofot va kolleksiya elementlari, qayta o‘ynashga undovchi o‘yin dinamikasi.
- **Gimkit:** javoblar orqali o‘yin ichidagi resurs to‘plash, strategik qarorlar, jamoaviy hamkorlik va real vaqtli o‘yin maydoni.
- **Wordwall:** krossvord, so‘z qidirish, viktorina, moslashtirish, juftlik topish, guruhlash, ketma-ketlik, anagramma, aralash so‘z, tasodifiy g‘ildirak, tasodifiy kartalar, osilgan odam, labirint va chop etiladigan topshiriqlar.
- **Nearpod:** interaktiv darslar, slayd/PDF/video asosida dars, video ichidagi savollar, so‘rov, hamkorlik doskasi, chizish, moslashtirish va jonli baholash.
- **Mentimeter / AhaSlides:** jonli so‘rovlar, reyting shkalasi, so‘z buluti, savol-javob, auditoriya fikri va interaktiv taqdimot.
- **Quizlet:** flesh-kartalar, atama-ta’rif mashqi, yodlash va takrorlash rejimlari.
- **Socrative:** tezkor diagnostik testlar, chiqish chiptasi, natijalarni ko‘rish va o‘qituvchi hisoboti.
- **Genially:** interaktiv taqdimot, bosiladigan elementlar, hikoyali topshiriq, kvest va escape-room ssenariylari.
- **Baamboozle:** jamoalar o‘rtasidagi navbatma-navbat savol-javob va katta ekranda boshqariladigan musobaqa.

### 12.2. BAO funksional ekotizimi

BAO metodlar katalogidan tashqari quyidagi mustaqil mahsulot yo‘nalishlarini qamrab oladi:

1. **Viktorina va baholash:** test, ko‘p javobli savol, to‘g‘ri/noto‘g‘ri, qisqa javob, bo‘sh joyni to‘ldirish, ochiq javob, rasmli savol, audio/video javob, tartiblash, moslashtirish, hotspot va chizish.
2. **So‘z va boshqotirma o‘yinlari:** krossvord, so‘z qidirish, anagramma, so‘zni aralashtirish, osilgan odam, harf/so‘z topish, shifr va mantiqiy boshqotirma.
3. **Jonli musobaqalar:** PIN xona, individual/jamoa, tezkor viktorina, Zakovat, turnir, raundlar, buzzer, jamoaviy strategik o‘yin, jonli reyting va bonus raund.
4. **Interaktiv dars va taqdimot:** slaydlar, PDF/material importi, video ichiga savol joylash, so‘rov, so‘z buluti, savol-javob, hamkorlik doskasi va chizish.
5. **Mustaqil o‘rganish:** flesh-kartalar, yodlash, takrorlash, shaxsiy mashq, uy vazifasi, ketma-ket kurs va o‘quv progressi.
6. **Kvest va simulyatsiya:** bosqichma-bosqich topshiriqlar, tarmoqlanuvchi ssenariy, virtual tajriba, rolli vaziyat, escape room va muammoli vaziyatlar.
7. **O‘qituvchi analitikasi:** savol kesimida natija, mavzu bo‘yicha o‘zlashtirish, xato javoblar, ishtirok, vaqt, sinf/jamoa taqqoslash, eksport qilinadigan hisobot.
8. **Kontent hamjamiyati:** ochiq materiallar kutubxonasi, qidiruv, toifalar, nusxalash/remix, baholash va muallif profili.

### 12.3. Krossvord — alohida to‘liq modul

Krossvord oddiy quiz turiga birlashtirilmaydi. U mustaqil muharrir va o‘yin mexanizmiga ega bo‘ladi.

**Muallif muharriri:**
- avtomatik yoki qo‘lda kataklar panjarasini yaratish;
- so‘zlar va ularga tegishli izoh/savollarni kiritish;
- gorizontal va vertikal yo‘nalishlarni belgilash;
- so‘zlar kesishganida umumiy harflarni tekshirish;
- kataklar o‘lchami, shrift va rangni sozlash;
- rasm yoki mavzu ko‘rsatmasini qo‘shish;
- javob kalitini ko‘rish, oldindan ko‘rish, saqlash va chop etish.

**Ishtirokchi rejimi:**
- katak tanlash va harf kiritish;
- gorizontal/vertikal savollar orasida yurish;
- mobil ekranda qulay klaviatura;
- so‘z yoki harfni tekshirish;
- metod sozlamasiga qarab xato urinishlar, vaqt, maslahat va ball;
- yakunlanganda to‘g‘rilik foizi, vaqt va natijani ko‘rsatish.

**Krossvord sinovlari:** kesishuvchi harflar mosligi, takroriy so‘z, noto‘g‘ri panjara, bo‘sh katak, barcha javoblar, mobil kiritish, klaviatura navigatsiyasi, maslahat va ball hisoblash.

### 12.4. Kengaytiriladigan metod arxitekturasi

- Metodlar soni kod ichida 76 bilan cheklanmaydi.
- Har bir metod manifest/registr orqali ro‘yxatdan o‘tadi: ID, nom, kategoriya, tavsif, muharrir komponenti, ishtirokchi komponenti, tekshirish qoidasi, sozlamalar va testlar.
- Metodlar umumiy UI, media, timer, ball, saqlash va hisobot servislarini qayta ishlatishi mumkin.
- O‘xshash metodlar umumiy komponentlardan foydalanadi, lekin o‘ziga xos javob tekshiruvi va o‘yin logikasini saqlaydi.
- Yangi metod qo‘shilganda katalog, qidiruv, ruxsatlar, saqlash, eksport va testlar bilan avtomatik integratsiya qilinadi.
- Katalog soni emas, har bir metodning haqiqiy ishlashi va foydalanuvchi qiymati qabul mezoni bo‘ladi.

### 12.5. Manbalar va tekshirish

Rasmiy mahsulot yordam sahifalarida ko‘rilgan yo‘nalishlar:
- Kahoot funksiyalari: https://support.kahoot.com/hc/en-us/categories/360004516853-Web-platform
- Kahoot jonli o‘yin sozlamalari: https://support.kahoot.com/hc/en-us/articles/115016055107-Live-game-settings
- Wayground imkoniyatlari: https://help.wayground.com/support/solutions/articles/158000403991-what-is-wayground-
- Wayground savol turlari: https://waygroundorg.freshdesk.com/support/solutions/articles/158000411419-question-types-explained
- Wordwall shablonlari, jumladan Crossword: https://content.wordwall.net/hc/en-us/sections/360005042778-Templates
- Nearpod interaktiv faoliyatlari: https://nearpod.com/frequently-asked-questions/

Bu manbalar BAO uchun imkoniyatlar xaritasini shakllantirishga xizmat qiladi; funksiyalar BAO’da tayyor deb anglatmaydi.

**Ushbu 12-bo‘lim oldingi 76 ta metod haqidagi cheklangan talqinni yangilaydi: 76 — yakuniy son emas, kengayadigan platformaning boshlang‘ich inventarizatsiyasi xolos.**
