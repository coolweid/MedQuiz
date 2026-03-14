import { Quiz } from '../types';

export const quiz1: Quiz = {
  id: '23-24-1-pdf',
  title: '23-24 Dönem 1. Kurul Sınavı',
  description: 'Trakya Üniversitesi Tıp Fakültesi - Kardiyopulmoner Hastalıklar Staj Kurulu Soruları. (100 Soru)',
  category: 'Staj Kurulu',
  durationMinutes: 100,
  questions: [
      {
        id: 'q1',
        text: 'Özgeçmiş ve soygeçmiş sorgulamasının şimdiki solunumsal hastalık durumu ile tutarlı olan doğru ifadeyi seçiniz.',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Çocuklukta geçirilen akciğer hastalıkları, mevcut bronşektazi, pulmoner kalsifikasyonlar, düşük solunum fonksiyon testleri, düşük efor kapasitesi, plevral kalınlaşma gibi birçok solunumsal durum ile ilişkili olabilir.' },
          { id: 'opt-b', text: 'Soygeçmişte anne, baba ve kardeşlerde KOAH sorgulamaya gerek yoktur, KOAH genetik ilişkili bir hastalık değildir.' },
          { id: 'opt-c', text: 'Soygeçmişte anne, baba ve kardeşlerde Tüberküloz sorgulamaya gerek yoktur, Tüberküloz genetik ilişkili bir hastalık değildir.' },
          { id: 'opt-d', text: 'Soygeçmişte anne, baba ve kardeşlerde akciğer kanseri sorgulamaya gerek yoktur. Akciğer kanseri genetik ilişkili bir hastalık değildir.' },
          { id: 'opt-e', text: 'Soygeçmişte anne, baba ve kardeşlerde malign mezotelyoma sorgulamaya gerek yoktur. Malign mezotelyoma genetik ilişkili bir hastalık değildir.' }
        ]
      },
      {
        id: 'q2',
        text: 'Aşağıdakilerden hangisi akciğer görüntülemesi normal olan bir hastada daha sık görülen kronik öksürük nedenlerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Gastroözofageal reflü' },
          { id: 'opt-b', text: 'Kalp yetmezliği' },
          { id: 'opt-c', text: 'Bronşektazi' },
          { id: 'opt-d', text: 'Tüberküloz' },
          { id: 'opt-e', text: 'İntersitisyel Akciğer Hastalığı' }
        ]
      },
      {
        id: 'q3',
        text: 'Zaman içinde artış gösteren efor dispnesi yakınması olan 45 yaşındaki bir erkek hastaya yapılan solunum fonksiyon testlerinde, beklenilene göre (bg), FEV 1: %92 ; FVC: %94 ; FEV1/FVC: %97 , TLC: %92 ; DLC0: %68 saptanıyor. Bu parametreler ile aşağıdaki patolojilerden hangisi öncelikli düşünülmelidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Pulmoner vasküler hastalıklar' },
          { id: 'opt-b', text: 'KOAH' },
          { id: 'opt-c', text: 'Astım Bronşiale' },
          { id: 'opt-d', text: 'İdiopatik pulmoner fibrozis' },
          { id: 'opt-e', text: 'Kifoskolyoz' }
        ]
      },
      {
        id: 'q4',
        text: 'Acil servise başvuracak kadar nefes darlığı artmış bir astım hastasındaki atak şiddetini tanımlamanın en doğru ölçütü aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Solunum sayısı' },
          { id: 'opt-b', text: 'Solunum fonksiyon testi (SFT)' },
          { id: 'opt-c', text: 'Hırıltılı solunum (wheezing)' },
          { id: 'opt-d', text: 'Oskültasyonda ekspirium uzaması' },
          { id: 'opt-e', text: 'Pulse Oksimetre değeri' }
        ]
      },
      {
        id: 'q5',
        text: 'Hangisi dispne ile ilgili bir skorlama yada index değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Stop Bang Skoru (BANG)' },
          { id: 'opt-b', text: 'Transient dispne İndeksi (TDI)' },
          { id: 'opt-c', text: 'Baseline dispne İndeksi (BDI)' },
          { id: 'opt-d', text: 'Medical Research Council (MRC)' },
          { id: 'opt-e', text: 'Visual analog scale (VAS)' }
        ]
      },
      {
        id: 'q6',
        text: 'Ulusal ve uluslararası düzeyde tütün mücadelesi ile ilgili doğru ifade hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Dünya Sağlık Örgütü tarafında formülize edilen \'MPOWER\' stratejileri Türkiye tarafından da kabul edilmiş ve yürürlüğe sokulmuştur.' },
          { id: 'opt-b', text: 'Birleşmiş Milletler Topluluğu\'nca kabul edilmiş ve Türkiye tarafından yasalaştırılmış bir uluslararası bir tütün ile mücadele antlaşması yoktur.' },
          { id: 'opt-c', text: 'Sigara şirketlerinin reklamlarını yasaklamanın halk sağlığına yararı olduğu kanıtlanamamıştır.' },
          { id: 'opt-d', text: 'Kapalı ortamlarda sigara ve tütün ürünü kullanımının yasaklanması insan haklarına aykırıdır ve halk sağlığına yararı kanıtlanmamıştır.' },
          { id: 'opt-e', text: 'Sigara bırakma tedavi hizmetleri sunumunun toplumsal faydası gösterilememiştir.' }
        ]
      },
      {
        id: 'q7',
        text: 'Restriktif fonksiyon bozukluğunun kaynağının pulmoner mi, ekstra pulmoner mi olduğunu ayırt etmek için en uygun test aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Karbon monoksit difüzyon testi' },
          { id: 'opt-b', text: 'Helyum dilüsyon testi' },
          { id: 'opt-c', text: 'Nitrojen yıkama testi' },
          { id: 'opt-d', text: 'Body platismografi' },
          { id: 'opt-e', text: 'Spirometrik ölçümler' }
        ]
      },
      {
        id: 'q8',
        text: 'Bronşektazi ile ilgili hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Bilgisayarlı tomografide akciğer periferinde bronşların görünüyor olması tanısaldır' },
          { id: 'opt-b', text: 'Bilgisayarlı tomografide tomurcuklanan dal belirtisi (Tree - in -bud sign) tanısaldır' },
          { id: 'opt-c', text: 'Bilgisayarlı tomografide hava hilal (Air cressent sign) belirtisi tanısaldır' },
          { id: 'opt-d', text: 'Bilgisayarlı tomografide mozaik perfüzyon bulgusu sık rastlanan bir bulgudur' },
          { id: 'opt-e', text: 'Bilgisayarlı tomografide hava bronkogramı tanısal bir bulgudur' }
        ]
      },
      {
        id: 'q9',
        text: 'İntersitisyel akciğer hastalığı nedeniyle tetkik edilen bir hastada Jo-1 pozitifliği saptanıyor, ayırıcı tanıda hangisini ön planda düşünülmelidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Polimiyozit' },
          { id: 'opt-b', text: 'Sistemik Lupus Eritematozis' },
          { id: 'opt-c', text: 'Romatoid artrit' },
          { id: 'opt-d', text: 'Sjögren' },
          { id: 'opt-e', text: 'Sistemik skleroz' }
        ]
      },
      {
        id: 'q10',
        text: 'Aşağıdakilerden hangisinde plöretik göğüs ağrısı beklenmez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Akut Trakeitis' },
          { id: 'opt-b', text: 'Parapnömonik plörezi' },
          { id: 'opt-c', text: 'Plevral mezotelyoma' },
          { id: 'opt-d', text: 'Tüberküloz ampiyem' },
          { id: 'opt-e', text: 'Radyasyon pnömonitis' }
        ]
      },
      {
        id: 'q11',
        text: 'Aşağıdakilerden hangisi aşırı duyarlılık (hipersensitivite) pnömonileri için doğru eşleşmedir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hayvan eğiticisi akciğeri-Ratların atıkları' },
          { id: 'opt-b', text: 'Sequosis-Mantar tozu' },
          { id: 'opt-c', text: 'Suberosis-Odun tozu' },
          { id: 'opt-d', text: 'Bisinosis-Kimyasallar' },
          { id: 'opt-e', text: 'Çiftçi akciğeri-Küflü şeker kamışı' }
        ]
      },
      {
        id: 'q12',
        text: 'Aşağıdakilerden hangisi asbest maruziyetinin sebep olduğu hastalıklardan değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Alveoler proteinozis' },
          { id: 'opt-b', text: 'Benign Plörezi' },
          { id: 'opt-c', text: 'Malign mezotelyoma' },
          { id: 'opt-d', text: 'Plevral plak' },
          { id: 'opt-e', text: 'Diffüz plevral kalınlaşma' }
        ]
      },
      {
        id: 'q13',
        text: 'Bağışıklığı baskılanmış hastalarda ve HIV+ olanlarda latent tb tedavi süresi ne kadar olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '9 ay' },
          { id: 'opt-b', text: '3 ay' },
          { id: 'opt-c', text: '4 ay' },
          { id: 'opt-d', text: '6 ay' },
          { id: 'opt-e', text: '12 ay' }
        ]
      },
      {
        id: 'q14',
        text: 'Nüks tüberküloz olgusu tedavisinde tedavi rejimi için hangi ilacın direnç sonucuna göre tedavi rejimi düzenlenmelidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Rifampisin' },
          { id: 'opt-b', text: 'İzoniyazid' },
          { id: 'opt-c', text: 'Amikasin' },
          { id: 'opt-d', text: 'Etambutol' },
          { id: 'opt-e', text: 'Pirazinamid' }
        ]
      },
      {
        id: 'q15',
        text: 'Aşağıdaki ilaçlardan hangisi tüberküloz tedavisinde kullanılan major ilaçlardan biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Etambutol' },
          { id: 'opt-b', text: 'Moksifloksasin' },
          { id: 'opt-c', text: 'Seftazidim' },
          { id: 'opt-d', text: 'Amikasin' },
          { id: 'opt-e', text: 'Sikloserin' }
        ]
      },
      {
        id: 'q16',
        text: 'Az miktardaki plevral efüzyonları göstermek için hangisi istenir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Lateral dekübit grafi' },
          { id: 'opt-b', text: 'Ekspiryum grafi' },
          { id: 'opt-c', text: 'Apikolordotik grafi' },
          { id: 'opt-d', text: 'Anterior-Posterior grafi' },
          { id: 'opt-e', text: 'Posterior- Anterior grafi' }
        ]
      },
      {
        id: 'q17',
        text: 'Verilen akciğer grafisinde olası patoloji hangisidir? (Not: Görselde sağ akciğerde masif radyoopasite mevcut)',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı. Görüntüde sağ hemitoraksta mediasteni karşıya iten masif opasite genellikle masif efüzyonu düşündürür.',
        imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+17+Sag+Masif+Opasite',
        options: [
          { id: 'opt-a', text: 'Masif efüzyon' },
          { id: 'opt-b', text: 'Lober pnömoni' },
          { id: 'opt-c', text: 'Pnömonektomi' },
          { id: 'opt-d', text: 'Pnömotoraks' },
          { id: 'opt-e', text: 'Maclead sendromu' }
        ]
      },
      {
        id: 'q18',
        text: 'Akciğer kanserinde görülen paraneoplastik sendromlar ile ilgili doğru ifade hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Tümörden parathormon benzeri maddelerin salınımına bağlı hiperkalsemi tablosu görülebilir' },
          { id: 'opt-b', text: 'Kemik metastazına bağlı hiperkalsemi paraneoplastik bir sendromdur' },
          { id: 'opt-c', text: 'Serebelluma metastaz sonucu ortaya çıkan denge bozukluğu paraneoplastik ataksi sendromu olarak tanımlanır' },
          { id: 'opt-d', text: 'Eaton-Lambert myastenik sendromu tümörün timusa metastazına bağlı olarak ortaya çıkar' },
          { id: 'opt-e', text: 'Tümörün pankreas metastazına bağlı hiperinsülinemik-hipoglisemik paraneoplastik sendrom görülebilir' }
        ]
      },
      {
        id: 'q19',
        text: 'Aşağıdaki patolojilerden hangisi plevral sıvı glikoz düzeyi 40 mg/dl altına düşmesine yol açar?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ampiyem' },
          { id: 'opt-b', text: 'Atelektazi' },
          { id: 'opt-c', text: 'Dressler sendromu' },
          { id: 'opt-d', text: 'Siroz' },
          { id: 'opt-e', text: 'Nefrotik sendrom' }
        ]
      },
      {
        id: 'q20',
        text: 'Astım tanısı konarak inhaler steroid (İKS) tedavisi başlanan bir hastanın 4 hafta sonra yapılan geç reversibilite (anti-inflamatuar yanıt) testi pozitif olarak saptanıyor, aşağıdaki reversibilite testlerinden hangisi bu hastaya ait testin yorumu olabilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'FEV1\' de 300 ml yada %14 lük artış' },
          { id: 'opt-b', text: 'FEV1\' de 150 ml yada %10 luk artış' },
          { id: 'opt-c', text: 'FEV1\' de 120 ml lik yada %10 luk artış' },
          { id: 'opt-d', text: 'FEV1\' de 130 ml lik yada %11 lik artış' },
          { id: 'opt-e', text: 'FEV1\' de 20 ml lik yada %8 lik artış' }
        ]
      },
      {
        id: 'q21',
        text: 'Astımın kontrolü ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Astımlı hastada kontrol basamak 5 ile sağlanıyorsa; ZOR ASTIM' },
          { id: 'opt-b', text: 'Astımlı hastada kontrol basamak 1 ile sağlanıyorsa; HAFİF ASTIM' },
          { id: 'opt-c', text: 'Astımlı hastada kontrol basamak 2 ile sağlanıyorsa; HAFİF ASTIM' },
          { id: 'opt-d', text: 'Astımlı hastada kontrol basamak 3 ile sağlanıyorsa; ORTA ASTIM' },
          { id: 'opt-e', text: 'Astımlı hastada kontrol basamak 4 ile sağlanıyorsa; AĞIR ASTIM' }
        ]
      },
      {
        id: 'q22',
        text: 'Aşağıdakilerden hangisi KOAH\'ın fizik muayene bulguları için doğru değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Vibrasyon torasikte bilateral artış saptanması hava hapsinin bulgularıdır.' },
          { id: 'opt-b', text: 'Fizik muayene bulguları normal olabilir.' },
          { id: 'opt-c', text: 'Perküsyonda bilateral hipersonorite alınması KOAH lehine bir bulgudur.' },
          { id: 'opt-d', text: 'Göğüs ön arka çapında artış ve sessiz akciğer ileri derece hava hapsinin bulgularıdır.' },
          { id: 'opt-e', text: 'Ekspiryumda uzama ve bilateral ronküsler işitilmesi KOAH\'da havayolu obstrüksiyonunun beklenen bulgularıdır.' }
        ]
      },
      {
        id: 'q23',
        text: 'KOAH birleşik sınıflamada D grubu nasıl değerlendirilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Semptom fazla, alevlenme riski fazla' },
          { id: 'opt-b', text: 'Semptom az, alevlenme riski az' },
          { id: 'opt-c', text: 'Semptom az, alevlenme riski fazla' },
          { id: 'opt-d', text: 'Semptom fazla, alevlenme riski az' },
          { id: 'opt-e', text: 'FEV1<%80, alevlenme riski düşük' }
        ]
      },
      {
        id: 'q24',
        text: 'Hangisi Obstrüktif uyku apnesi (OSAS) hastalarındaki major semptomlardan biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Gündüz aşırı uyku hali' },
          { id: 'opt-b', text: 'Uykuya dalmakta zorluk' },
          { id: 'opt-c', text: 'Gece sık uyanma' },
          { id: 'opt-d', text: 'Kabızlık' },
          { id: 'opt-e', text: 'Sinirlilik' }
        ]
      },
      {
        id: 'q25',
        text: '70 yaşında erkek hasta. Acil servise yüksek ateş, öksürük, kötü kokulu balgam şikayeti ile başvuruyor. Özgeçmişinde 2 yıl önce geçirilmiş serebrovasküler hastalık hikayesi mevcut. Fizik bakısında şuur bulanık, 39 C ateş, bilateral alt zonda raller; akciğer grafisinde bilateral alt zonda infiltrasyon saptanıyor. Aşağıdakilerden hangisi bu hastada tedavide kullanılabilecek tedavilerden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ampisilin-sulbaktam+klaritromisin' },
          { id: 'opt-b', text: 'Klaritromisin' },
          { id: 'opt-c', text: 'Amikasin' },
          { id: 'opt-d', text: 'Siprofloksasin' },
          { id: 'opt-e', text: 'Amfoterisin' }
        ]
      },
      {
        id: 'q26',
        text: 'Otuzbeş yaşında erkek hasta, acile öksürük, balgam, ateş, nefes darlığı, genel durum bozukluğu şikayetleri ile getiriliyor. Özgeçmişinde bronşektazi öyküsü mevcut. Fizik bakısında ateş 39C, nabız:100, solunum sayısı: 32 °C, Tansiyon: 85/55 mm Hg, kan gazında 8 lt. O2 ile PaO2: 45 mmHg bulunan hastanın akciğer filminde bilateral infiltrasyon saptanıyor. Hastanın tanısını, tedavi yerini ve tedavisi ile ilgili hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Toplumda gelişen pnömoni Grup3B-Yoğun bakımda-Piperasilin-tazobactam+Ciprofloksasin' },
          { id: 'opt-b', text: 'Toplumda gelişen pnömoni Grup3A-Yoğun bakımda-Ampisilin-sulbaktam+Klaritromisin' },
          { id: 'opt-c', text: 'Toplumda gelişen pnömoni Grup3A-Serviste- Ampisilin-sulbaktam+Klaritromisin' },
          { id: 'opt-d', text: 'Toplumda gelişen pnömoni Grup2-Serviste- Ampisilin-sulbaktam+Klaritromisin' },
          { id: 'opt-e', text: 'Toplumda gelişen pnömoni Grup2- Yoğun bakımda-Ampisilin-sulbaktam+Klaritromisin' }
        ]
      },
      {
        id: 'q27',
        text: 'Aşağıdakilerden hangisi venöz tromboemboli için major risk faktörlerinden biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Lohusalık' },
          { id: 'opt-b', text: 'Alt ekstremitede kırık' },
          { id: 'opt-c', text: 'Geçirilmiş emboli hikayesi olmak' },
          { id: 'opt-d', text: 'Son 3 ay içerisinde geçirilmiş akut miyokard infarktüsü' },
          { id: 'opt-e', text: 'Major travma' }
        ]
      },
      {
        id: 'q28',
        text: 'Akut respiratuar distress sendromu olan entube-invaziv mekanik ventilatördeki hastada koruyucu ventilasyon stratejilerine rağmen ciddi hipokseminin devam etmesi durumunda yapılan kurtarıcı manevralardan olmayan şıkkı işaretleyiniz.',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sık aspirasyon' },
          { id: 'opt-b', text: 'Ekstrokorporeal membran oksijenizasyonu (ECMO)' },
          { id: 'opt-c', text: 'Prone pozisyonlama' },
          { id: 'opt-d', text: 'Derin sedasyon ve nöromuskuler blokaj' },
          { id: 'opt-e', text: 'Nitrik oksit inhalasyonu' }
        ]
      },
      {
        id: 'q29',
        text: 'Pulmoner tromboemboli tanısı alan 70 yaşında bir erkek hastaya standart heparin tedavisi başlanmış ancak on gün sonra hastada trombositopeni gelişmiştir. Bu hasta için bundan sonraki aşamada en uygun yaklaşım aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Heparini kesip fondaparinuksa geçmek' },
          { id: 'opt-b', text: 'Heparini kesip enoksaparine geçmek' },
          { id: 'opt-c', text: 'Heparin dozunu azaltmak' },
          { id: 'opt-d', text: 'Heparini kesip hastayı takip etmek' },
          { id: 'opt-e', text: 'Heparini kesip warfarine geçmek' }
        ]
      },
      {
        id: 'q30',
        text: 'Hangisi akciğer kanserinin tedavisinde kullanılan yöntemlerden birisi değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'BCG ile immünoterapi' },
          { id: 'opt-b', text: 'Torasik onkolojik cerrahi' },
          { id: 'opt-c', text: 'Kemoterapi' },
          { id: 'opt-d', text: 'Radyoterapi' },
          { id: 'opt-e', text: 'Hedefe yönelik tedaviler' }
        ]
      },
      {
        id: 'q31',
        text: 'Aşağıdakilerden hangisi alveolokapiller gaz değişimini etkilemez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Alveoler makrofajların sayıca fazla olması' },
          { id: 'opt-b', text: 'Hematokrit' },
          { id: 'opt-c', text: 'İnterstisiyum kalınlığı' },
          { id: 'opt-d', text: 'Alveolokapiller oksijen basınç farkı' },
          { id: 'opt-e', text: 'Alveolokapiller fonksiyonel ünite sayısı' }
        ]
      },
      {
        id: 'q32',
        text: 'Pulmoner engellilik amacıyla değerlendirilen bir hastada solunum fonksiyon testi ve difüzyon testi fonksiyonel bir bozukluk gösterip, derecelendirme tam yapılamıyorsa takip eden tetkik hangisi olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Arter kan gazı analizi' },
          { id: 'opt-b', text: 'Bronş provokasyon testi' },
          { id: 'opt-c', text: 'Altı dakika yürüme testi' },
          { id: 'opt-d', text: 'Ekokardiyografik inceleme' },
          { id: 'opt-e', text: 'Ventilasyon/perfüzyon sintigrafisi' }
        ]
      },
      {
        id: 'q33',
        text: 'Aşağıdakilerden hangisi tütün bağımlılığı tedavisinde birinci sırada önerilen farmakoterapötiklerden birisi değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Klonidin' },
          { id: 'opt-b', text: 'Nikotin replasman tedavisi' },
          { id: 'opt-c', text: 'Varenicline' },
          { id: 'opt-d', text: 'Bupropion' },
          { id: 'opt-e', text: 'Cytisine' }
        ]
      },
      {
        id: 'q34',
        text: 'Aşağıdakilerden hangisi noninvaziv mekanik ventilasyon endikasyonlarından değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Glaskow koma skorunun 7 olması' },
          { id: 'opt-b', text: 'Solunum sayısının 35 olması' },
          { id: 'opt-c', text: 'Arteryal karbondioksit basıncının 45\'in üzerinde olması' },
          { id: 'opt-d', text: 'Yardımcı solunum kaslarının kullanımı' },
          { id: 'opt-e', text: 'Hafif ARDS' }
        ]
      },
      {
        id: 'q35',
        text: 'Aşağıdaki etkenlerden hangisi lober pnömoni etkenlerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'S. Pneumoniae' },
          { id: 'opt-b', text: 'C. pneumoniae' },
          { id: 'opt-c', text: 'L. pneumophila' },
          { id: 'opt-d', text: 'İnfluanza A' },
          { id: 'opt-e', text: 'M. Pneumoniae' }
        ]
      },
      {
        id: 'q36',
        text: 'Yetişkinlerde kardiyopulmoner resusitasyon (CPR) sırasında manuel (el ile) göğüs kompresyonu şekilsel olarak nasıl yapılmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '2 el üst üste ve avuç içi ile alt sternal bölgeye 4-6 cm lik dik bir çökme olacak şekilde' },
          { id: 'opt-b', text: 'Yumrukla sternal üst uca hafifçe kompresyon şeklinde' },
          { id: 'opt-c', text: 'Toraks yan bölgesine her 2 taraftan kuvvetli basınç uygulayarak' },
          { id: 'opt-d', text: 'Her 2 başparmakla sternal orta bölgeye 4-6 cm lik bir çökme sağlayacak şekilde' },
          { id: 'opt-e', text: '2 el üst üste ve avuç içi ile epigastrik bölgeye 4-6 cm lik dik bir çökme olacak şekilde' }
        ]
      },
      {
        id: 'q37',
        text: '46 yaşında erkek hasta 8 ay önce akut anteriyor miyokard infarktüsü geçiriyor ve LAD koroner arterine başarılı ilaç kaplı stent implante ediliyor... Bu hastanın yönetimi için aşağıda verilen öncüllerden hangisi ya da hangileri kesinlikle doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Yalnız 1' },
          { id: 'opt-b', text: 'Yalnız 2' },
          { id: 'opt-c', text: 'Yalnız 3' },
          { id: 'opt-d', text: '1 ve 3' },
          { id: 'opt-e', text: '1, 2, 3' }
        ]
      },
      {
        id: 'q38',
        text: 'Aşağıdakilerden hangisi hipertansiyonu olan bir hastada beklenilen komplikasyonlardan değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Goodpasture sendromu' },
          { id: 'opt-b', text: 'Paroksismal atriyal fibrilasyon' },
          { id: 'opt-c', text: 'Tip A aort diseksiyonu' },
          { id: 'opt-d', text: 'Geçici iskemik atak' },
          { id: 'opt-e', text: 'Kronik koroner sendrom' }
        ]
      },
      {
        id: 'q39',
        text: '60 yaşında hasta polikliniğe kontrol amaçlı başvuruyor, 10 yıl önce koroner arter bypass öyküsü ve diyabeti olan hasta... EKG\'de aVL derivasyonunda R dalgası 12 mm olan hastaya en uygun tedavi yaklaşımı ne olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ramipril + Hidroklorotiazid' },
          { id: 'opt-b', text: 'Birkaç hafta yaşam tarzı değişikliği' },
          { id: 'opt-c', text: '3-6 ay yaşam tarzı değişikliği' },
          { id: 'opt-d', text: 'İndapamid' },
          { id: 'opt-e', text: 'Amlodipin' }
        ]
      },
      {
        id: 'q40',
        text: 'Aşağıdakilerden hangisi hipertansif ivedi durum ile ilgili doğru bir tanımlamadır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hedef organ hasarı yoktur ama oluşma ihtimali vardır.' },
          { id: 'opt-b', text: 'Sekonder HT olma ihtimali yüksektir.' },
          { id: 'opt-c', text: 'İntraarteriyel kan basınç monitörizasyonu ve yoğun bakım takibi kesinlikle gereklidir.' },
          { id: 'opt-d', text: 'Kan basıncının dakikalar içinde düşürülmesi gereklidir.' },
          { id: 'opt-e', text: 'Ciddi hipertansiyon ile birlikte serebrovasküler olay gelişmiş olması bu tanıma uyar.' }
        ]
      },
      {
        id: 'q41',
        text: '75 yaşında öyküsünde hipertansiyonu olan erkek hasta acil servise ani başlayan solunum sıkıntısı ile başvurdu... Bu hasta için aşağıdakilerdn hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hasta yüksek ventrikül cevaplı af\'nin eşlik ettiği akut pulmoner emboli tablosundadır.' },
          { id: 'opt-b', text: 'Hasta hipertansif akciğer ödemine bağlı solunum yetersizliğindedir.' },
          { id: 'opt-c', text: 'Solunum yetersizliği ve asidoz eşlik ettiği için solunum destek tedavisi uygulanmalıdır.' },
          { id: 'opt-d', text: 'Hız kontrolünü sağlamak için i.v. digoksin yapılabilir.' },
          { id: 'opt-e', text: 'Hastaya vazodilatör ve diüretik tedavi başlanmalıdır.' }
        ]
      },
      {
        id: 'q42',
        text: '45 yaşında kadın hasta, son birkaç aydır artan nefes darlığı, göğüs ağrısı ve yorgunluk şikayetleri ile kliniğinize başvuruyor... Bu hastada mevcut ön tanınıza göre aşağıdaki ifadelerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hastada kalp hızının 70 altına düşürülmesi faydalı olabilir.' },
          { id: 'opt-b', text: 'Hastada amlodipinin tedavisini tercihen ACE inhibitörüne değiştirilmesi faydalı olabilir.' },
          { id: 'opt-c', text: 'Hastada ejeksiyon fraksiyonu azalmış ise kapak cerrahisi açısından değerlendirilmesi faydalı olabilir.' },
          { id: 'opt-d', text: 'Hastada mevcut bulgular hipertansiyona bağlı gelişmiş olabilir.' },
          { id: 'opt-e', text: 'Hastaya diüretik başlanması dispne semptomlarını azaltır.' }
        ]
      },
      {
        id: 'q43',
        text: '2 yıl önce koroner anjiyografi olduğunu ve küçük bir damarında %40 darlık saptandığı ifade eden 57 yaşında kadın hasta... Bu hastada antianginal tedavi olarak aşağıdakilerden hangisi eklenemez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İvabradin' },
          { id: 'opt-b', text: 'Ranalozin' },
          { id: 'opt-c', text: 'Amlodipin' },
          { id: 'opt-d', text: 'Trimetazidin' },
          { id: 'opt-e', text: 'Uzun salınımlı nitrat' }
        ]
      },
      {
        id: 'q44',
        text: 'Hangisi obezite tedavisinde kullanılmaz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Levonorgesterol' },
          { id: 'opt-b', text: 'Tüp mide operasyonu' },
          { id: 'opt-c', text: 'Sleeve gastrektomi' },
          { id: 'opt-d', text: 'Sibutramin' },
          { id: 'opt-e', text: 'Liraglutid' }
        ]
      },
      {
        id: 'q45',
        text: 'Ejeksiyon fraksiyonu %45 olan kalp yetersizliği hastasında hangi tedavi birinci sırada verilmelidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Dapagliflozin' },
          { id: 'opt-b', text: 'Nebivolol' },
          { id: 'opt-c', text: 'Candesartan' },
          { id: 'opt-d', text: 'Diltiazem' },
          { id: 'opt-e', text: 'Digoksin' }
        ]
      },
      {
        id: 'q46',
        text: 'Diş çekimi planlanan 48 yaşındaki erkek hastada aşağıdakilerin hangisi ya da hangilerinin bulunması durumunda işlem öncesinde infektif endokardit riski açısından antibiyotik profilaksisi yapılması önerilmez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '1,3,4' },
          { id: 'opt-b', text: '1 ve 4' },
          { id: 'opt-c', text: '3 ve 4' },
          { id: 'opt-d', text: 'Yalnız 2' },
          { id: 'opt-e', text: '1 ve 2' }
        ]
      },
      {
        id: 'q47',
        text: 'Normal hızda veya normal koşullarda 200 metreden fazla yürüyüş veya bir kattan daha fazla merdiveni semptomsuz çıkabilen ancak rüzgarda ya da soğukta yürümekle angina tarifleyen... Kanada Kalp Derneği (CCS) sınıflamasına göre angina derecelendirmesi aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sınıf 2' },
          { id: 'opt-b', text: 'Sınıf 4' },
          { id: 'opt-c', text: 'Sınıf 5' },
          { id: 'opt-d', text: 'Sınıf 1' },
          { id: 'opt-e', text: 'Sınıf 3' }
        ]
      },
      {
        id: 'q48',
        text: '65 yaşında kadın hasta acil servise genel durum bozukluğu nedeniyle getiriliyor... Bu verilenlere göre hastanın ayırıcı tanısı için en olası etyoloji aşağıdakilerden hangisi olabilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Miyokardit' },
          { id: 'opt-b', text: 'STEMI' },
          { id: 'opt-c', text: 'Akut perikardit' },
          { id: 'opt-d', text: 'Korunmuş EF kalp yetersizliği' },
          { id: 'opt-e', text: 'Takotsubo kardiyomiyopatisi' }
        ]
      },
      {
        id: 'q49',
        text: 'Dekompanse kronik kalp yetmezliği ya da akut kalp yetmezliği tablosu ve nefes darlığı ile acile gelen bir hastada aşağıdaki tedavilerden hangisi ilk seçilecek tedavi seçenekleri arasında değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Perindopril' },
          { id: 'opt-b', text: 'Torasemid' },
          { id: 'opt-c', text: 'Furasemid' },
          { id: 'opt-d', text: 'Bumetanid' },
          { id: 'opt-e', text: 'Etakrinik asit' }
        ]
      },
      {
        id: 'q50',
        text: '"İmplantable Cardioverter Defibrilatör"(ICD) hangi hasta grubunda ani kardiyak ölümden koruma amacı ile tedavide, ilk seçenek olarak önerilmez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İdiyoptik VT\' li hastalara' },
          { id: 'opt-b', text: 'EF % 35 ve altı olan Dilate kardiyomiyopatili hastalara' },
          { id: 'opt-c', text: 'Hipertrofik kardiyomiyopatili hastalara' },
          { id: 'opt-d', text: 'EF %35 ve altı olan iskemik kardiyak disfonksiyonlu hastalara' },
          { id: 'opt-e', text: 'Brugada sendromlu hastalara' }
        ]
      },
      {
        id: 'q51',
        text: 'Aşağıdakilerden hangisi QT yi kısaltır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hiperkalsemi' },
          { id: 'opt-b', text: 'Hipokalemi' },
          { id: 'opt-c', text: 'Hipomagnezemi' },
          { id: 'opt-d', text: 'Hipotermi' },
          { id: 'opt-e', text: 'KİBAS' }
        ]
      },
      {
        id: 'q52',
        text: 'V1, V2, V3, V4, V5, V6 derivasyonları hangi EKG bölgesini gösterir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Anteriyor' },
          { id: 'opt-b', text: 'Anteroseptal' },
          { id: 'opt-c', text: 'Yaygın Anteriyor' },
          { id: 'opt-d', text: 'Anterolateral' },
          { id: 'opt-e', text: 'Yüksek Lateral' }
        ]
      },
      {
        id: 'q53',
        text: 'Atrial hipertrofiler/dilatasyonlar ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Atrial dokunun herhangi bir yerinden çıkan uyarı sonucu oluşan p dalgası EKG de her zaman pozitif olarak görülür.' },
          { id: 'opt-b', text: 'P dalgasının büyüklüğü atriyum kasının fonksiyonel etkinliğini gösterir.' },
          { id: 'opt-c', text: 'Sağ atriyum hipertrofisinde P dalgası büyür, sivri ve 2.5 mmden yüksektir' },
          { id: 'opt-d', text: 'Sol atriyum hipertrofisi görülen mitral stenozunda P dalgası genişler (>0.12 sn) ve çentikli hale gelir.' },
          { id: 'opt-e', text: 'Atriyum fibrilasyonunda P dalgası yerini atriyumun hızlı ve düzensiz osilasyonlarına bırakır. (fibrilasyon dalgaları)' }
        ]
      },
      {
        id: 'q54',
        text: 'Aşağıdakilerden hangisi senkop tanımı içerisinde yer almaz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Retrograt amnezi' },
          { id: 'opt-b', text: 'Ani bilinç kaybı' },
          { id: 'opt-c', text: 'Postural tonus kaybı' },
          { id: 'opt-d', text: 'Geçici bilinç kaybı' },
          { id: 'opt-e', text: 'Spontan düzelme' }
        ]
      },
      {
        id: 'q55',
        text: 'Trombolitik tedavi uygulanan bir ST elevasyonlu akut MI olgusunda 60. dk da başarılı reperfüzyon kararı verebilmek için aşağıdakilerden hangileri değerlendirilmelidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '1 - 9 - 10' },
          { id: 'opt-b', text: '1 - 2 - 3' },
          { id: 'opt-c', text: '1 - 4 - 8' },
          { id: 'opt-d', text: '1 - 6 - 7' },
          { id: 'opt-e', text: '1 - 11 - 12' }
        ]
      },
      {
        id: 'q56',
        text: 'Yüksek duyarlılıklı troponin kiti ( bir saatlik şema ile çalışan) kullanılan bir acil serviste miyokardiyal hasarın olmadığını tek değer ile söyleyebilmek için akut koroner sendrom düşündüren yakınmanın üstünden en az kaç saat geçmiş olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '3' },
          { id: 'opt-b', text: '1' },
          { id: 'opt-c', text: '2' },
          { id: 'opt-d', text: '4' },
          { id: 'opt-e', text: '6' }
        ]
      },
      {
        id: 'q57',
        text: 'Non ST Elevasyonlu MI tanısı konulan bir hastada bu tanıyı koyabilmek için aşağıdakilerden hangisinin yapılması gerekli değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Multidedektör Koroner Tomografi' },
          { id: 'opt-b', text: 'EKG' },
          { id: 'opt-c', text: 'Anamnez' },
          { id: 'opt-d', text: 'Troponin' },
          { id: 'opt-e', text: 'Fizik Muayene' }
        ]
      },
      {
        id: 'q58',
        text: 'Aşağıdaki MI tiplerinin hangisinde troponin yükselmemiştir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Tip 3' },
          { id: 'opt-b', text: 'Tip 1' },
          { id: 'opt-c', text: 'Tip 2' },
          { id: 'opt-d', text: 'Tip 4' },
          { id: 'opt-e', text: 'Tip 5' }
        ]
      },
      {
        id: 'q59',
        text: 'Kalbin spesifik özelliklerinde olan "otomasite" aksiyon potansiyel eğrisinin hangi fazı tarafından spontan olarak yürütülür?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Faz -4' },
          { id: 'opt-b', text: 'Faz-1' },
          { id: 'opt-c', text: 'Faz-2' },
          { id: 'opt-d', text: 'Faz-3' },
          { id: 'opt-e', text: 'Faz-0' }
        ]
      },
      {
        id: 'q60',
        text: 'Aşağıdakilerden hangisi kan potasyum düzeyi 7.2 mEq/L olan bir hastada saptanabilecek EKG bulgularından biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Dar QRS dalgası' },
          { id: 'opt-b', text: '1.AV blok' },
          { id: 'opt-c', text: 'P dalgasının kaybolması' },
          { id: 'opt-d', text: 'T dalga yüksekliğinde artış' },
          { id: 'opt-e', text: 'T dalga tabanında daralma' }
        ]
      },
      {
        id: 'q61',
        text: 'Aşağıdakilerden hangisi atriyal fibrilasyonun EKG özelliklerinden değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '3 veya daha fazla farklı morfolojide p dalgasının görülmesi.' },
          { id: 'opt-b', text: 'RR aralıklarının düzensiz olması.' },
          { id: 'opt-c', text: 'Düzensiz atriyal aktivasyonların olması.' },
          { id: 'opt-d', text: 'Belirgin yinelenen p dalgasının olmaması.' },
          { id: 'opt-e', text: 'Dal bloğu eşlik edebilir.' }
        ]
      },
      {
        id: 'q62',
        text: 'Bradiaritmi saptanan hastanın tedavisinde aşağıdakilerden hangisi uygun değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Adenozin' },
          { id: 'opt-b', text: 'Teofilin' },
          { id: 'opt-c', text: 'Atropin' },
          { id: 'opt-d', text: 'Geçici pacemaker' },
          { id: 'opt-e', text: 'Kalıcı pacemaker' }
        ]
      },
      {
        id: 'q63',
        text: '39 yaş bayan hasta polikliniğe çarpıntı, dispne şikayeti ile başvurmuştur. Hastanın yapılan fizik muayenesinde kalp sesleri sert duyulmuştur... Fizik muayenesinde pulsus defisit saptanan bu hasta için aşağıda verilen bilgilerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'EKG de sinüs ritmi saptanır.' },
          { id: 'opt-b', text: 'Hastada ileri mitral darlığı mevcuttur.' },
          { id: 'opt-c', text: 'Apikal middiyastolik üfürüm duyulabilir.' },
          { id: 'opt-d', text: 'S2 sert ve genişlemiş duyulur.' },
          { id: 'opt-e', text: 'Boyun venöz dolgunluğu vardır.' }
        ]
      },
      {
        id: 'q64',
        text: 'Graham Steel üfürümü ile ilgili aşağıda verilenlerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Erken sistolik bir üfürümdür.' },
          { id: 'opt-b', text: 'Sol sternal kenarda duyulur.' },
          { id: 'opt-c', text: 'Pulmoner yetersizlik üfürümüdür.' },
          { id: 'opt-d', text: 'Pulmoner hipertansiyon gelişen hastalarda duyulur.' },
          { id: 'opt-e', text: 'Dekreşendo karakterindedir.' }
        ]
      },
      {
        id: 'q65',
        text: 'Futbol maçı sırasında aniden yere yığılan 19 yaşındaki erkek sporcuda kardiyak arrest geliştiği tespit ediliyor ve resüsitasyon uygulanıyor... Aşağıdakilerden hangisinin bu tabloya neden olabilecek etiyolojik faktörlerden birisi olma olasılığı en azdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Amiloide bağlı kalp tutulumu olması' },
          { id: 'opt-b', text: 'Aritmojenik sağ ventrikül kardiyomiyopatisi varlığı' },
          { id: 'opt-c', text: 'Hipertrofik kardiyomiyopati varlığı' },
          { id: 'opt-d', text: 'Performans artırıcı madde kullanılmış olması' },
          { id: 'opt-e', text: 'Şiddetli künt göğüs travmasına maruz kalmış olması' }
        ]
      },
      {
        id: 'q66',
        text: 'Aşağıdakilerden hangisi kardiyovasküler hastalıklar için risk faktörü değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hiponatremi' },
          { id: 'opt-b', text: 'OSAS' },
          { id: 'opt-c', text: 'Otoimmun hastalıklar' },
          { id: 'opt-d', text: 'Enflamasyon (CRP, IL6)' },
          { id: 'opt-e', text: 'Homosistein-LPa' }
        ]
      },
      {
        id: 'q67',
        text: 'Aşağıdaki doğumsal patolojilerden hangisinde birincil olarak "çıkan aort anevrizması" gözlenebilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Biküspid aorta' },
          { id: 'opt-b', text: 'Atrial septal defekt' },
          { id: 'opt-c', text: 'Ebstein anomalisi' },
          { id: 'opt-d', text: 'Pulmoner darlık' },
          { id: 'opt-e', text: 'Düzeltilmiş transpozisyon' }
        ]
      },
      {
        id: 'q68',
        text: 'Toraks travmalarında aşağıdaki ifadelerden hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Künt travmalar penetran yaralanmalara göre daha mortal seyreder.' },
          { id: 'opt-b', text: 'Emniyet kemeri toraks duvarına hiç travma etkisi oluşturmaz.' },
          { id: 'opt-c', text: 'Penetran yaralanmalar ampiyeme yol açmaz.' },
          { id: 'opt-d', text: 'Av tüfekleri uzak atışta çok mortal seyreder.' },
          { id: 'opt-e', text: 'Bedene saplanan kesici delici aletler hemen olay yerinde çıkartılmalıdır.' }
        ]
      },
      {
        id: 'q69',
        text: 'Aşağıdaki fizyopatolojik mekanizmalardan hangisi ARDS gelişiminde etkilidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Nötrofillerin endotel duvarına yapışarak proteazların salınımı' },
          { id: 'opt-b', text: 'Spark proteinin nöromusküler ileti oluşturması' },
          { id: 'opt-c', text: 'T hücrelerinin kaotik dizilimi' },
          { id: 'opt-d', text: 'Pnömosit tip I hücrelerinin genetik defekti' },
          { id: 'opt-e', text: 'Epitelyal hücrelerin siliyer foksiyon bozukluğu' }
        ]
      },
      {
        id: 'q70',
        text: 'Torasik outlet sendromunda cerrahi tedavide aşağıdaki ifadelerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Klavikular rezeksiyon uygulanır.' },
          { id: 'opt-b', text: 'Genellikle fizik tedaviden yarar görmeyen hastalarda cerrahi uygulanır.' },
          { id: 'opt-c', text: 'Birinci kot rezeksiyonu ve varsa servikal kot çıkartılır.' },
          { id: 'opt-d', text: 'Vasküler tutulum varsa supraklavikular yaklaşım ön plandadır.' },
          { id: 'opt-e', text: 'Nörolojik tutulumda koltukaltı insizyon tercih edilir.' }
        ]
      },
      {
        id: 'q71',
        text: 'Oskültasyonda solda solunum seslerinin alınamaması, kalp seslerinin sağda daha iyi alınması, perküsyonda hipersonorite olması, hastada yoğun cilt altı amfizemi ve ciddi dispne fizik muayene bulguları ile, tanınız aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sol tansiyon pnömotoraks' },
          { id: 'opt-b', text: 'Sol hemotoraks' },
          { id: 'opt-c', text: 'Sol basit pnömotoraks' },
          { id: 'opt-d', text: 'Sağ açık (emici) pnömotoraks' },
          { id: 'opt-e', text: 'Sağ total pnömotoraks' }
        ]
      },
      {
        id: 'q72',
        text: 'Aşağıdakilerden hangisi en sık görülen trakeal stenoz nedenidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Postentübasyon trakeal stenoz' },
          { id: 'opt-b', text: 'Trakea rezeksiyonu sonrası granülasyona bağlı stenoz' },
          { id: 'opt-c', text: 'Toksik buhar inhalasyonu sonrası trakeal stenoz' },
          { id: 'opt-d', text: 'Yabancı cisme bağlı trakeal stenoz' },
          { id: 'opt-e', text: 'Trakea tümörlerine bağlı trakeal stenoz' }
        ]
      },
      {
        id: 'q73',
        text: 'Mediyastinal tümörler için aşağıdakilerden hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Erişkinde en sık timoma, çocuklarda en sık nörojenik tümörler görülür' },
          { id: 'opt-b', text: 'Erişkinde Mediastinal kitlelerin %40\'ı maligndir' },
          { id: 'opt-c', text: 'Çocuklarda malignitelerin çoğu 3 yaş ve üzerinde görülür' },
          { id: 'opt-d', text: 'Teratoma orta mediastende sık görülen bir tümördür' },
          { id: 'opt-e', text: 'Tanı için USG en değerli yöntemdir' }
        ]
      },
      {
        id: 'q74',
        text: 'Hiyatal hernilerin nedeni için aşağıdaki seçeneklerden hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Frenoözofageal ligamanın zayıflığı' },
          { id: 'opt-b', text: 'Hiyatusta konjenital defekt' },
          { id: 'opt-c', text: '10. gestasyonel haftada plöroperitoneal membranın kapanma defekti' },
          { id: 'opt-d', text: 'Paraözofageal diyafragmada konjenital defekt' },
          { id: 'opt-e', text: 'Diyafragma krusunun konjenital olarak oluşmaması' }
        ]
      },
      {
        id: 'q75',
        text: 'Aşağıdakilerden hangisi akciğer kist hidatik hastalığının medikal tedavi endikasyonlarından biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Bir akciğer lobunun tamamını kapsayacak kadar büyük kistin varlığında' },
          { id: 'opt-b', text: 'Komplike olmayan küçük kistin varlığında' },
          { id: 'opt-c', text: 'Operasyona izin vermeyecek, çok fazla sayıda kistin varlığında' },
          { id: 'opt-d', text: 'Operasyonu tolere edemeyecek hastalarda' },
          { id: 'opt-e', text: 'Operasyonu kabul etmeyen hastalarda' }
        ]
      },
      {
        id: 'q76',
        text: 'Hipertansif alt özofagus sfinkteri hastalığının tipik manometri bulgusu aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Alt özofagus sfinkter basıncının 45 mm-Hg\'dan daha fazla olduğu bir alt tiptir.' },
          { id: 'opt-b', text: 'Yüksek genlikli peristaltik kasılmalar tespit edilir.' },
          { id: 'opt-c', text: 'Eş zamanlı yüksek amplitüdlü kasılmalarda ani duraklamalar olur.' },
          { id: 'opt-d', text: 'Alt özofagus sfinkterinde tersiyer kontraksiyonlar vardır.' },
          { id: 'opt-e', text: 'Alt özofagus sfinkter basıncı 35-40 mm-Hg arasında ölçülür.' }
        ]
      },
      {
        id: 'q77',
        text: 'Aşağıdakilerden hangisi göğüs duvarı deformitelerinin açık düzeltme tekniği olan Ravitch operasyonunun bir özelliği değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Kozmetik açıdan en başarılı düzeltme tekniğidir.' },
          { id: 'opt-b', text: 'Meme çizgisinin altından transvers bir insizyon uygulanır.' },
          { id: 'opt-c', text: 'Major bir cerrahidir.' },
          { id: 'opt-d', text: 'Pektoralis major kası eleve edilir.' },
          { id: 'opt-e', text: 'Kostal kartilajlar periostları korunarak ayrılır.' }
        ]
      },
      {
        id: 'q78',
        text: 'Tanısız plevral efüzyonla polikliniğe başvuran bir hastada aşağıdaki tanısal yöntemlerden hangisinin kullanılması beklenmez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Plöredezis' },
          { id: 'opt-b', text: 'Torasentez' },
          { id: 'opt-c', text: 'Açık plevra biyopsisi' },
          { id: 'opt-d', text: 'Kapalı plevra biyopsisi' },
          { id: 'opt-e', text: 'VATS(Video Assisted Thoracic Surgery)' }
        ]
      },
      {
        id: 'q79',
        text: 'Bronşektazi ile ilgili aşağıdakilerden hangileri doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hepsi' },
          { id: 'opt-b', text: 'Yalnız I,II ve III' },
          { id: 'opt-c', text: 'Yalnız II, V' },
          { id: 'opt-d', text: 'Yalnız III, IV ve V' },
          { id: 'opt-e', text: 'Yalnız I,III,IV ve V' }
        ]
      },
      {
        id: 'q80',
        text: 'Küçük Hücre Dışı Akciğer Kanseri ile ilgili aşağıdakilerden hangileri doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hepsi Doğru' },
          { id: 'opt-b', text: 'I, II ve V' },
          { id: 'opt-c', text: 'Sadece I' },
          { id: 'opt-d', text: 'I ve III' },
          { id: 'opt-e', text: 'I, II ve III' }
        ]
      },
      {
        id: 'q81',
        text: 'Aşağıdakilerden hangisi sternal defekt tiplerinden biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Spondilotorasik distrofi' },
          { id: 'opt-b', text: 'Torasik ektopia kordis' },
          { id: 'opt-c', text: 'Servikal ektopia kordis' },
          { id: 'opt-d', text: 'Torakoabdominal ektopia kordis' },
          { id: 'opt-e', text: 'Kleft veya bifid sternum' }
        ]
      },
      {
        id: 'q82',
        text: 'Aşağıdakilerden hangileri Amfizem için doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Yalnız II,III,IV ve V' },
          { id: 'opt-b', text: 'Yalnız I , III, IVve V' },
          { id: 'opt-c', text: 'Yalnız V' },
          { id: 'opt-d', text: 'Yalnız II,III ve IV' },
          { id: 'opt-e', text: 'Hepsi' }
        ]
      },
      {
        id: 'q83',
        text: 'Koroner bypass yapılacak damardaki darlık oranı en az ne olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '%50' },
          { id: 'opt-b', text: '%80' },
          { id: 'opt-c', text: '%30' },
          { id: 'opt-d', text: '%40' },
          { id: 'opt-e', text: '%90' }
        ]
      },
      {
        id: 'q84',
        text: 'Periferik arter hastalığının teşhisinde kullanılan altın standart tanı yöntemi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Periferik anjiografi - Digital substraction angiografi (DSA)' },
          { id: 'opt-b', text: 'Kontrast EKO' },
          { id: 'opt-c', text: 'Ankle brakial indeks (ABI)' },
          { id: 'opt-d', text: 'Venöz doppler ultrasonografi' },
          { id: 'opt-e', text: 'Pletismografi' }
        ]
      },
      {
        id: 'q85',
        text: 'Venöz yetmezliğin cerrahi ve medikal tedavileri ile ilgili hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Endovenöz glue (uhu) ablasyon yönteminde termal hasar gelişme riski yüksek olduğu için zayıf hastalarda tercih edilmez' },
          { id: 'opt-b', text: 'Endovenöz lazer uygulamasında reflü kaynakları ısı ile tahrip edilerek, kapatılır' },
          { id: 'opt-c', text: 'Retiküler varisler için en sık kullanılan yöntem sıvı skleroterapidir' },
          { id: 'opt-d', text: 'Okserutin , flavanoidler ve kalsiyum dobesilat sık kullanılan medikal ajanlardır' },
          { id: 'opt-e', text: 'Varis çorabı ile elastik dekompresyon semptomatik venöz yetmezlik tedavisinde kullanılmalıdır' }
        ]
      },
      {
        id: 'q86',
        text: 'INR (International Normalized Ratio) testi hangi ilacın etkisini değerlendirmede kullanılır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Warfarin (Coumadin)' },
          { id: 'opt-b', text: 'Asetil Salisilik Asit' },
          { id: 'opt-c', text: 'Clopidogrel' },
          { id: 'opt-d', text: 'Standart Heparin' },
          { id: 'opt-e', text: 'Düşük Molekül Ağırlıklı Heparin' }
        ]
      },
      {
        id: 'q87',
        text: 'Aort diseksiyonu cerrahisinde hedeflenen işlem nedir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İntimal flebi adventisyal tabakaya yaklaştırarak kan akımının gerçek lümene yönlendirilmesi' },
          { id: 'opt-b', text: 'Aorttaki yırtığın kapatılması' },
          { id: 'opt-c', text: 'Aort kapağının değiştirilmesi' },
          { id: 'opt-d', text: 'Aortokoroner bypass yapılması' },
          { id: 'opt-e', text: 'Kardiyak tamponadın boşaltılması' }
        ]
      },
      {
        id: 'q88',
        text: 'İnfra-renal yerleşimli asemptomatik, 4.5 cm çapında füziform abdominal aort anevrizmasında en uygun tedavi yaklaşımınız aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '6 aylık Bilgisayarlı Tomografi görüntüleme ile klinik takip' },
          { id: 'opt-b', text: 'Elektif açık ameliyatla, anevrizmektomi ve sentetik tüp greft yerleştirilmesi.' },
          { id: 'opt-c', text: 'Sağ veya sol kasıktan girilerek Endovasküler Stent Greft yerleştirilmesi.' },
          { id: 'opt-d', text: 'İnoperabldır, ameliyat yapılamaz.' },
          { id: 'opt-e', text: 'Anevrizma kesesi içerisine trombin injeksiyonu ile kese pıhtı ile kapatılır.' }
        ]
      },
      {
        id: 'q89',
        text: 'Üst ekstremitede ağrı ile şişlik olan ve venöz kompresyona bağlı trombozun düşünüldüğü bir hastada en olası tanı aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Paget-Schrotter sendromu' },
          { id: 'opt-b', text: 'Raynaud sendromu' },
          { id: 'opt-c', text: 'Lutembacher sendromu' },
          { id: 'opt-d', text: 'Scimitar sendromu' },
          { id: 'opt-e', text: 'Holt-Oram sendromu' }
        ]
      },
      {
        id: 'q90',
        text: 'Geçici iskemik atakla (GİA) ilgili aşağıdakilerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '24 saatten uzun sürer' },
          { id: 'opt-b', text: 'Kalıcı fokal nörolojik hasar genelde yoktur' },
          { id: 'opt-c', text: 'Kardiyak emboliye bağlı olabilir' },
          { id: 'opt-d', text: 'Karotis arter darlığına bağlı olabilir' },
          { id: 'opt-e', text: '24 saatten kısa sürer' }
        ]
      },
      {
        id: 'q91',
        text: 'Aşağıdaki bulgulardan hangisi tromboz lehinedir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İskemi tam olmayıp kollaterallerin olması.' },
          { id: 'opt-b', text: 'Palpasyonla arterin yumuşak kıvamda olması.' },
          { id: 'opt-c', text: 'Kaldikasyo intermittans yoktur.' },
          { id: 'opt-d', text: 'Damar üzerinde üfürüm alınmaz.' },
          { id: 'opt-e', text: 'Ani başlangıçlı olması.' }
        ]
      },
      {
        id: 'q92',
        text: 'Günlük pratikte kardiyak yapıları görüntüleme amacıyla kullanılamayan sistem aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ramran tomografi' },
          { id: 'opt-b', text: 'Endovasküler ultrasonografi' },
          { id: 'opt-c', text: 'SPECT/BT' },
          { id: 'opt-d', text: 'Ekokardiyografi' },
          { id: 'opt-e', text: 'PET/BT' }
        ]
      },
      {
        id: 'q93',
        text: 'Aşağıdaki yöntemlerden hangisi, Miyokard perfüzyon sintigrafisi ile koroner iskemi araştırılması için nükleer tıp kliniğine başvuran hastada kullanılabilecek kardiak stress yöntemlerinden değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sıcak uygulaması' },
          { id: 'opt-b', text: 'Treadmill ile dinamik egzersiz' },
          { id: 'opt-c', text: 'Vasodilatatör ile farmakolojik stress' },
          { id: 'opt-d', text: 'Vasokonstrüktör ile farmakolojik egzersiz' },
          { id: 'opt-e', text: 'Soğuk uygulaması' }
        ]
      },
      {
        id: 'q94',
        text: 'Bronkoskopi sonucu Küçük hücreli dışı akciğer kanseri tanısı alan hastada hangi nükleer tıp yöntemi ile hastayı evreleyebilirsiniz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'F-18 FDG PET/BT' },
          { id: 'opt-b', text: 'Akciğer perfüzyon Sintigrafisi' },
          { id: 'opt-c', text: 'Tc-99m MDP ile Kemik sintigrafisi' },
          { id: 'opt-d', text: 'Tc-99m DTPA ile Ventilasyon sintigrafisi' },
          { id: 'opt-e', text: 'Ga-68 Peptid reseptör PET/BT' }
        ]
      },
      {
        id: 'q95',
        text: 'Dental girişim sonrası infektif endokardit yönünden yüksek risk taşıyan hastalara antibiyotik profilaksisi tek doz olarak dental işlemden ne kadar zaman önce yapılmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '30-60 dakika önce' },
          { id: 'opt-b', text: '6 saat önce' },
          { id: 'opt-c', text: '15 dakika önce' },
          { id: 'opt-d', text: '24 saat önce' },
          { id: 'opt-e', text: '12 saat önce' }
        ]
      },
      {
        id: 'q96',
        text: '1- Kateterden alınan kan kültürü ve periferden alınan kan kültüründe aynı mikroorganizmanın üremesi... Yukarıdakilerden hangisi/hangileri doğru bir kateter ilişkili kan dolaşımı enfeksiyonu tanımı bileşenidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '1 ve 3' },
          { id: 'opt-b', text: 'Yalnız 1' },
          { id: 'opt-c', text: 'Yalnız 2' },
          { id: 'opt-d', text: '2 ve 3' },
          { id: 'opt-e', text: '1 ve 2' }
        ]
      },
      {
        id: 'q97',
        text: 'Aşağıdakilerden hangisi Digital Substraksiyon Anjiografi endikasyonları arasında yer almaz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Pulmoner emboli tanısında' },
          { id: 'opt-b', text: 'Vasküler yaralanmaların görüntülenmesinde' },
          { id: 'opt-c', text: 'Vasküler oklüzif hastalıkların tedavisinde' },
          { id: 'opt-d', text: 'Vasküler anevrizmaların tanısında' },
          { id: 'opt-e', text: 'Özellikli bir vasküler yapıdan kan örneği alınmasında' }
        ]
      },
      {
        id: 'q98',
        text: 'Aşağıdaki venlerden hangisi girişimsel işlemlerde perkütan ponksiyon yapılması amacıyla kullanılabilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'I-II-III' },
          { id: 'opt-b', text: 'I-IV' },
          { id: 'opt-c', text: 'I-II-IV' },
          { id: 'opt-d', text: 'III-IV' },
          { id: 'opt-e', text: 'I-II-III-IV' }
        ]
      },
      {
        id: 'q99',
        text: 'Literatür araştırmasında aşağıdakilerden hangisi en güçlü kanıtı sağlar?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Meta-analiz' },
          { id: 'opt-b', text: 'Olgu serileri' },
          { id: 'opt-c', text: 'Hayvan deneyleri' },
          { id: 'opt-d', text: 'İn vitro çalışmalar' },
          { id: 'opt-e', text: 'Vaka-kontrol çalışmaları' }
        ]
      },
      {
        id: 'q100',
        text: 'Aşağıdakilerden hangisi kanıtların değerlendirilmesi aşamasında kanıtın tipi ve araştırma yöntemi ile ilgilidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Kalite' },
          { id: 'opt-b', text: 'Kapsam' },
          { id: 'opt-c', text: 'Durum' },
          { id: 'opt-d', text: 'Fayda' },
          { id: 'opt-e', text: 'Bağlam' }
        ]
      }
    ]
};