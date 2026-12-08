FATİMƏ FITNESS — Şəxsi Fitness, Qidalanma və Sağlamlıq İzləmə Platforması
========================================================================

1. LAYİHƏ HAQQINDA
------------------
Fatimə Fitness — yalnız HTML5, CSS3 və Vanilla JavaScript ilə hazırlanmış,
heç bir server və ya xarici kitabxana tələb etməyən tam funksional fərdi
fitness, qidalanma, su, aktivlik, məşq, çəki, yuxu və vərdiş izləmə veb
tətbiqidir.

2. FAYL STRUKTURU
-----------------
Fatime_Fitness/
├── index.html   — Bütün HTML5 strukturu (inline CSS və inline JS yoxdur)
├── style.css    — Bütün CSS3 dizayn sistemi, 6 tema, animasiyalar və mobil optimizasiya
├── app.js       — Bütün Vanilla JavaScript məntiqi, LocalStorage, qrafiklər və modullar
└── README.txt   — Təlimat və texniki qeydlər

3. İŞƏ SALMA QAYDASI
--------------------
1. Bütün faylları eyni qovluqda saxlayın (index.html, style.css, app.js).
2. index.html faylını birbaşa istənilən müasir brauzerdə (Chrome, Safari,
   Edge, Firefox) açın.
3. İlk açılışda Onboarding ekranı görünəcək: şəxsi məlumatlarınızı,
   hədəflərinizi və 4–6 rəqəmli giriş PIN kodunuzu təyin edin.
4. İstəsəniz Tənzimləmələr bölməsindən "Demo məlumatlarını bərpa et"
   düyməsi ilə 14 günlük nümunə məlumatları yükləyib bütün qrafikləri
   dərhal sınaqdan keçirə bilərsiniz.

4. ƏSAS FUNKSİYALAR
-------------------
- İlkin Onboarding və 4–6 rəqəmli PIN giriş sistemi (sessionStorage sessiyası)
- 6 tam işlək tema (Light, Obsidian, Midnight, Emerald, Lavender, Rose) + Theme Studio
- Gündəlik İcmal Dashboard (dairəvi kalori göstəricisi, makrolar, su, addım, məşq, yuxu, vərdişlər)
- Qidalanma & Makro İzləmə (4 yemək kateqoriyası, sevimlilər, axtarış, şəxsi Qida Kitabxanası)
- Su İzləmə (dalğa animasiyalı vizual qab, sürətli düymələr, 7 günlük qrafik)
- Gündəlik Aktivlik (addımlar, məsafə, müddət, aktivlik qeydləri)
- Məşqlər & Taymer (10 kateqoriya, məşq planları, işlək Stopwatch və Countdown Timer)
- Çəki & Bədən Göstəriciləri (ölçmə tarixçəsi, 5 dövr üzrə çəki qrafiki)
- Gündəlik Vərdişlər (tamamlanma faizi, aylıq vərdiş təqvimi)
- Yuxu İzləmə (avtomatik müddət hesablanması, həftəlik və aylıq qrafiklər)
- Təqvim & Planlama (günlük xülasə və gələcək günlərə məşq planı)
- Analitika & Data Vizualizasiya (14 interaktiv Canvas qrafiki + 6 tarix filtri)
- Daxili Bildiriş Paneli (oxundu/oxunmadı, silmə)
- CSV (9 ayrı cədvəl) və Tam JSON Backup / Bərpa sistemi
- Mobil-First dizayn (320px–1920px), Bottom Navigation, Drawer menyu, Bottom-Sheet modallar

5. TƏHLÜKƏSİZLİK VƏ MƏHDUDİYYƏTLƏR
----------------------------------
- PIN TƏHLÜKƏSİZLİYİ: Bu tətbiqdəki PIN giriş sistemi yalnız lokal
  brauzer səviyyəsində şəxsi rahatlıq üçündür və server tərəfli
  təhlükəsizliyi və ya güclü şifrələməni əvəz etmir.
- YADDAŞ: Bütün məlumatlar yalnız sizin cihazınızın brauzer yaddaşında
  (LocalStorage) saxlanılır. Məlumatların itməməsi üçün mütəmadi olaraq
  Tənzimləmələr bölməsindən "Tam JSON Backup" yükləməyiniz tövsiyə olunur.
- TİBBİ QEYD: Kalori (BMR/TDEE), makro, BMI və yuxu hesablamaları yalnız
  təxmini məlumatlandırma xarakteri daşıyır; tibbi diaqnoz, müalicə və ya
  pəhriz göstərişi deyil. 18 yaşdan aşağı istifadəçilər üçün arıqlama və
  kalori məhdudiyyəti hədəfləri və böyüklər üçün BMI kateqoriyaları tətbiq
  edilmir.
- SENSOR VƏ BİLDİRİŞLƏR: Tətbiq smart saat, telefon addımölçən sensorları
  və ya xarici AI API-lərlə qoşulmur; göstəricilər əl ilə daxil edilir,
  xülasələr qayda əsaslı hesablanır, bildirişlər isə tətbiq daxilində
  göstərilir.
