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
