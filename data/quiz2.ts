import { Quiz } from '../types';

export const quiz2: Quiz = {
  id: '23-24-2-pdf',
  title: '23-24 Dönem 2. Kurul Sınavı',
  description: 'Trakya Üniversitesi Tıp Fakültesi - Kardiyopulmoner Hastalıklar Staj Kurulu Soruları. (100 Soru)',
  category: 'Staj Kurulu',
  durationMinutes: 100,
  questions: [
      {
        id: 'q1',
        text: 'Aşağıdakilerden hangisi primer pulmoner hipertansiyon patogenezinde sorumlu mekanizmalardan biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Seratonin azalması' },
          { id: 'opt-b', text: 'Endotel disfonksiyonu' },
          { id: 'opt-c', text: 'Nitrik oksit azalması' },
          { id: 'opt-d', text: 'Prostaglandinlerin azalması' },
          { id: 'opt-e', text: 'ACE artışı (Anjiotensin converting enzim)' }
        ]
      },
      {
        id: 'q2',
        text: 'Tütünün insan sağlığına zararı ile ilgili aşağıdaki ifadelerden hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Her yıl dünyada yaklaşık 8 Milyon insan tütüne maruziyete bağlı hastalıklardan hayatını kaybetmektedir.' },
          { id: 'opt-b', text: 'Her yıl dünyada 80,000 insan pasif tütün dumanı maruziyetine bağlı hastalıklar nedeniyle hayatını kaybetmektedir.' },
          { id: 'opt-c', text: 'Sigara içenlerin %1 kadarı KOAH\'a yakalanır.' },
          { id: 'opt-d', text: 'Akciğer kanserlerinin %9 kadarı sigara içimi kaynaklıdır.' },
          { id: 'opt-e', text: 'Koroner arter ölümlerinin %95 kadarı tütün kullanımı kaynaklıdır.' }
        ]
      },
      {
        id: 'q3',
        text: 'Nikotin bağımlılık kriterleri ile ilgili yanlış ifade hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Maddenin niyet edilen miktar ve sürece kullanılma durumu.' },
          { id: 'opt-b', text: 'Maddeyi elde etme, kullanma ve etkisinden çıkmada epeyce zaman tüketme.' },
          { id: 'opt-c', text: 'Zararlı etkilerine rağmen kullanma.' },
          { id: 'opt-d', text: 'Tolerans gelişme durumu.' },
          { id: 'opt-e', text: 'Kullanmadığında yoksunluk sendromu gelişme durumu.' }
        ]
      },
      {
        id: 'q4',
        text: 'Aşağıdakilerden hangisi eksuda vasfında plevral sıvı için yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Plevral sıvı - serum albumin gradientinin >1.2 olması' },
          { id: 'opt-b', text: 'Plevral protein >3 gr' },
          { id: 'opt-c', text: 'Plevral sıvı/serum protein >0.5' },
          { id: 'opt-d', text: 'Plevral sıvı/serum LDH >0.6' },
          { id: 'opt-e', text: 'Plevral sıvı LDH >200 IU' }
        ]
      },
      {
        id: 'q5',
        text: 'Bronşektazi ile ilgili aşağıdakilerden hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Stabil dönemde alınan balgam örneğinde etken saptanması daha sonraki alevlenme tedavisinde antibiyotik tercihini belirler.' },
          { id: 'opt-b', text: 'Altta yatan sebep adenom ise radyoterapi önerilir.' },
          { id: 'opt-c', text: 'Pürülan, bol balgam ile gelen olguda, hemen balgam örneği alınır, sonuca göre antibiyotik başlanır.' },
          { id: 'opt-d', text: 'Semptomatik olan ve dinleme bulgusu bulunan olguların %50\'sinde akciğer grafisi normaldir.' },
          { id: 'opt-e', text: 'Bronşektazinin en yaygın sebebi geçirilmiş tüberküloz enfeksiyonudur.' }
        ]
      },
      {
        id: 'q6',
        text: 'Berilyozis için aşağıdakilerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Berilyum maruziyetine bağlı gelişen bir aşırı duyarlılık (hipersensitivite) pnömonisidir.' },
          { id: 'opt-b', text: 'Nonkazeifiye granülomlarla seyreder.' },
          { id: 'opt-c', text: 'Genetik yatkınlık söz konusudur.' },
          { id: 'opt-d', text: 'Klinik ve radyolojik olarak Sarkoidozise benzer.' },
          { id: 'opt-e', text: 'Elektronik sanayide çalışanlar risk altındadır.' }
        ]
      },
      {
        id: 'q7',
        text: 'Abondan sulu/tükürük benzeri balgam aşağıdakilerden hangisi için tipiktir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Bronkoalveolar karsinom' },
          { id: 'opt-b', text: 'Küçük hücreli akciğer karsinomu' },
          { id: 'opt-c', text: 'Bronşektazi' },
          { id: 'opt-d', text: 'Kalp yetmezliği' },
          { id: 'opt-e', text: 'Pnömokok pnömonisi' }
        ]
      },
      {
        id: 'q8',
        text: 'Hangisi Arteriovenöz malformasyonlarda (AVM) genellikle birlikte tanımlanan dispne ve/veya solunum sıkıntısı tanımlama ifadeleridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Platipne - Ortodeoksi' },
          { id: 'opt-b', text: 'Ortopne - Bendopne' },
          { id: 'opt-c', text: 'Trepopne - Bradipne' },
          { id: 'opt-d', text: 'Platipne - Apne' },
          { id: 'opt-e', text: 'Trepopne - Bendopne' }
        ]
      },
      {
        id: 'q9',
        text: 'Aşağıdakilerden hangisinde plöretik göğüs ağrısı beklenmez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Perikardit' },
          { id: 'opt-b', text: 'Parapnömonik plörezi' },
          { id: 'opt-c', text: 'Plevral mezotelyoma' },
          { id: 'opt-d', text: 'Tüberküloz ampiyem' },
          { id: 'opt-e', text: 'Radyasyon pnömonitis' }
        ]
      },
      {
        id: 'q10',
        text: 'Aşağıdaki ifadelerden hangisi meslek öyküsü alırken kullanılabilecek sorulardan birisi değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '25 yaşından sonra tozlu bir işte çalıştınız mı?' },
          { id: 'opt-b', text: 'Nasıl bir işte çalışıyorsunuz?' },
          { id: 'opt-c', text: 'Şikayetleriniz işte veya evde daha iyi veya kötü oluyor mu?' },
          { id: 'opt-d', text: 'İşinizle ilişkili sağlık probleminiz olduğunu düşünüyor musunuz?' },
          { id: 'opt-e', text: 'Şu anda veya geçmişte toz, duman, kimyasallar ve radyasyona maruz kaldınız mı?' }
        ]
      },
      {
        id: 'q11',
        text: 'İntersitisyel akciğer hastalığı nedeniyle tetkik edilen bir hastada Scl-70 pozitifliği saptanıyor, ayırıcı tanıda hangisini ön planda düşünülmelidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sistemik Skleroz' },
          { id: 'opt-b', text: 'Sjögren' },
          { id: 'opt-c', text: 'Polimiyozit' },
          { id: 'opt-d', text: 'Romatoid artrit' },
          { id: 'opt-e', text: 'Sistemik Lupus' }
        ]
      },
      {
        id: 'q12',
        text: 'Tüberküloz basili kim tarafından bulunmuştur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Robert Koch' },
          { id: 'opt-b', text: 'Dr Rene Laennec' },
          { id: 'opt-c', text: 'Louis Pasteur' },
          { id: 'opt-d', text: 'Pierre Bretonneau' },
          { id: 'opt-e', text: 'Albert Calmette ve Camille Guerin' }
        ]
      },
      {
        id: 'q13',
        text: 'Tüberküloz tedavisinde periferik nöropati yan etkisi hangi antitüberküloz ilaç ile ilişkilidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İzoniyazid' },
          { id: 'opt-b', text: 'Sikloserin' },
          { id: 'opt-c', text: 'Rifampisin' },
          { id: 'opt-d', text: 'Protiyonamid' },
          { id: 'opt-e', text: 'Etambutol' }
        ]
      },
      {
        id: 'q14',
        text: 'Torasik oskültasyonda sağ hemitoraks önden 5-6 nolu odaklarda (Resim) sol taraftaki şekilde şematize edilen dinleme bulgusu saptadınız. Bu bulgu ile ilgili doğru ifadeyi seçiniz.',
        correctOptionId: 'opt-a',
        imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+14+Oskultasyon+Bulgusu',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Tuber sufl veya sufl tuber olarak da bilinir.' },
          { id: 'opt-b', text: 'Amfizemde duyulur.' },
          { id: 'opt-c', text: 'Sağ total pnömotoraks düşünürüm.' },
          { id: 'opt-d', text: 'Sağ total plörezi düşünürüm.' },
          { id: 'opt-e', text: 'Bazı olgularda normalde de olabilir. Her zaman bir hastalık anlamına gelmez.' }
        ]
      },
      {
        id: 'q15',
        text: 'Akciğer kanserine bağlı olarak en sık görülen belirti ve klinik tablolar ile ilgili yanlış ifade hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hastalığın erken evrelerinde hastaların büyük çoğunluğunda semptom vardır.' },
          { id: 'opt-b', text: 'Akciğer kanserine bağlı semptomlar hastalığın kendisine, metastazına veya paraneoplastik sendromlara bağlı olarak ortaya çıkar.' },
          { id: 'opt-c', text: 'En sık (%50-75) semptom kronik öksürüktür.' },
          { id: 'opt-d', text: 'Ses kısıklığı varsa inoperabilite düşünülür.' },
          { id: 'opt-e', text: 'Genel olarak, tanı anında semptomsuz olan hastaların prognozu, semptomlu olanlara göre daha iyidir.' }
        ]
      },
      {
        id: 'q16',
        text: 'Allerjik eozinofilik astım ve non allerjik eozinofilik astım için patofizyolojide en önemli farklılığı gösteren durum hangi hücre veya ajan ile ilişkilidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ig E' },
          { id: 'opt-b', text: 'eozinofil' },
          { id: 'opt-c', text: 'bazofil' },
          { id: 'opt-d', text: 'TNF-alfa' },
          { id: 'opt-e', text: 'nötrofil' }
        ]
      },
      {
        id: 'q17',
        text: 'Uykunun en uzun kısmını oluşturan ve EEG\'de uyku iğciği, K kompleksi gibi dalga özelliklerinin izlendiği uyku evresi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Evre-2' },
          { id: 'opt-b', text: 'Evre-1' },
          { id: 'opt-c', text: 'Evre-3' },
          { id: 'opt-d', text: 'REM' },
          { id: 'opt-e', text: 'Evre-4' }
        ]
      },
      {
        id: 'q18',
        text: 'Görüntüdeki radyolojik bulgu aşağıdakilerden hangisidir? (Not: Görselde akciğerde kistik/hava içeren bir alan mevcut)',
        correctOptionId: 'opt-a',
        imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+18+Radyolojik+Bulgu',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Pnömotosel' },
          { id: 'opt-b', text: 'Hava bronkogramı' },
          { id: 'opt-c', text: 'Bal peteği' },
          { id: 'opt-d', text: 'Bleb' },
          { id: 'opt-e', text: 'Silüet sign' }
        ]
      },
      {
        id: 'q19',
        text: 'Zorlu vital kapasite ile ilgili aşağıdakilerden hangisi doğrudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Total akciğer kapasitesi düzeyinden güçlü ve derin bir ekspirasyon yapılarak ölçülür.' },
          { id: 'opt-b', text: 'Fonksiyonel rezidüel kapasite düzeyinden güçlü ve derin bir inspirasyon yapılarak ölçülür.' },
          { id: 'opt-c', text: 'Fonksiyonel rezidüel kapasite düzeyinden güçlü ve derin bir ekspirasyon yapılarak ölçülür.' },
          { id: 'opt-d', text: 'Total akciğer kapasitesi düzeyinden güçlü ve derin bir inspirasyon yapılarak ölçülür.' },
          { id: 'opt-e', text: 'Zorlu vital kapasite spirometri ile ölçülemez.' }
        ]
      },
      {
        id: 'q20',
        text: 'Uzun süreli Nefes darlığı yakınması olan 45 yaşındaki bir erkek hastaya yapılan Solunum Fonksiyon Testlerinde FEV 1: % 49 beklenilene göre (bg); FVC: %44 (bg); FEV1/FVC: %94, DLCO: %65 bu parametreler aşağıdaki patolojilerden hangisi ile en uyumludur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İdiopatik Pulmoner Fibrozis' },
          { id: 'opt-b', text: 'Kifoskolyoz' },
          { id: 'opt-c', text: 'KOAH' },
          { id: 'opt-d', text: 'Astım Bronşiale' },
          { id: 'opt-e', text: 'Pnömoni' }
        ]
      },
      {
        id: 'q21',
        text: 'Alınan arter kan gazı analizinde orta düzeyde hipoksemisi olan hastanın PO2 düzeyi aşağıdakilerden hangisi olabilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '45' },
          { id: 'opt-b', text: '62' },
          { id: 'opt-c', text: '38' },
          { id: 'opt-d', text: '70' },
          { id: 'opt-e', text: '80' }
        ]
      },
      {
        id: 'q22',
        text: 'Nazal kanül ile 4 lt/dk akım hızında oksijen tedavisi alan bireye verilen oksijenin fraksiyon yüzdesi nedir (FiO2)?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '37' },
          { id: 'opt-b', text: '25' },
          { id: 'opt-c', text: '31' },
          { id: 'opt-d', text: '33' },
          { id: 'opt-e', text: '40' }
        ]
      },
      {
        id: 'q23',
        text: 'Akut Respiratuar Distress Sendromu patolojisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Proliferatif fazda Tip1/Tip2 pnömosit oranında artış olur.' },
          { id: 'opt-b', text: 'Hyalen membran oluşumu eksudatif faza ait başlıca özelliktir.' },
          { id: 'opt-c', text: 'Proliferatif faz eksudatif fazda oluşan inflamasyon ve eksudanın organizasyon fazıdır.' },
          { id: 'opt-d', text: 'Mikrokistler ve traksiyon bronşektazileri fibroik fazda olur.' },
          { id: 'opt-e', text: 'Tip 2 pnömositlerde artış ve fibroblast proliferasyonu proliferatif faza özgüdür.' }
        ]
      },
      {
        id: 'q24',
        text: 'Aşağıdakilerden hangisi KOAH alevlenmede hastaneye yatış endikasyonlarından biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Evde bakımın yeterli olması.' },
          { id: 'opt-b', text: 'Semptomların ani olarak şiddetlenmesi.' },
          { id: 'opt-c', text: 'Yeni ortaya çıkan fizik muayene bulguları (siyanoz, periferik ödem).' },
          { id: 'opt-d', text: 'Ciddi stabil KOAH varlığı.' },
          { id: 'opt-e', text: 'İleri yaş.' }
        ]
      },
      {
        id: 'q25',
        text: 'KOAH\'da stabil dönem tedavisi ile ilgili aşağıdakilerden hangisi yanlıştır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İnhaler steroidler tek başına kullanılabilir.' },
          { id: 'opt-b', text: 'Kısa etkili bronkodilatörler semptomatik rahatlama sağlar.' },
          { id: 'opt-c', text: 'Uzun etkili beta-2 agonistler ve antikolinerjikler temel tedavidir.' },
          { id: 'opt-d', text: 'Alevlenme sıklığına göre tedavi basamaklandırılır.' },
          { id: 'opt-e', text: 'Sigaranın bırakılması en önemli adımdır.' }
        ]
      },
      {
        id: 'q26',
        text: 'Aşağıdakilerden hangisi uyku apne sendromu için risk faktörü değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Zayıflık' },
          { id: 'opt-b', text: 'Obezite' },
          { id: 'opt-c', text: 'Erkek cinsiyet' },
          { id: 'opt-d', text: 'İleri yaş' },
          { id: 'opt-e', text: 'Alkol kullanımı' }
        ]
      },
      {
        id: 'q27',
        text: 'Toplumda gelişen pnömoni tanısı alan bir hastada CURB-65 skorlamasında hangi parametre yer almaz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ateş' },
          { id: 'opt-b', text: 'Konfüzyon' },
          { id: 'opt-c', text: 'Üre' },
          { id: 'opt-d', text: 'Solunum sayısı' },
          { id: 'opt-e', text: 'Kan basıncı' }
        ]
      },
      {
        id: 'q28',
        text: 'Aşağıdakilerden hangisi pulmoner tromboemboli tanısında kullanılan yöntemlerden biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Üst ekstremite venöz doppler USG' },
          { id: 'opt-b', text: 'D-Dimer' },
          { id: 'opt-c', text: 'BT anjiyografi' },
          { id: 'opt-d', text: 'Ekokardiyografi' },
          { id: 'opt-e', text: 'Sintigrafi' }
        ]
      },
      {
        id: 'q29',
        text: 'Plevral efüzyonlu bir hastada torasentez sıvısı hemorajik ise ayırıcı tanıda hangisi öncelikle düşünülmez?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Kalp yetmezliği' },
          { id: 'opt-b', text: 'Malignite' },
          { id: 'opt-c', text: 'Pulmoner emboli' },
          { id: 'opt-d', text: 'Travma' },
          { id: 'opt-e', text: 'Asbestozis' }
        ]
      },
      {
        id: 'q30',
        text: 'Aşağıdakilerden hangisi astım atağında ağırlık kriterlerinden biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Balgam miktarı' },
          { id: 'opt-b', text: 'Konuşma şekli' },
          { id: 'opt-c', text: 'Solunum sayısı' },
          { id: 'opt-d', text: 'Kalp hızı' },
          { id: 'opt-e', text: 'Pulsus paradoksus' }
        ]
      },
      {
        id: 'q31',
        text: 'Aşağıdakilerden hangisi akciğer kanserinde cerrahi tedavi için engel teşkil eden durumlardan biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Karşı taraf mediastinal lenf nodu metastazı (N3)' },
          { id: 'opt-b', text: 'Aynı taraf hiler lenf nodu metastazı (N1)' },
          { id: 'opt-c', text: 'Aynı taraf mediastinal lenf nodu metastazı (N2)' },
          { id: 'opt-d', text: 'Plevral efüzyon (malign olmayan)' },
          { id: 'opt-e', text: 'Tümörün 3 cm\'den küçük olması' }
        ]
      },
      {
        id: 'q32',
        text: 'Aşağıdakilerden hangisi tüberküloz tanısında kullanılan bakteriyolojik yöntemlerden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ehrlich-Ziehl-Neelsen (EZN) boyama' },
          { id: 'opt-b', text: 'Gram boyama' },
          { id: 'opt-c', text: 'Giemsa boyama' },
          { id: 'opt-d', text: 'PAS boyama' },
          { id: 'opt-e', text: 'Gümüşleme yöntemi' }
        ]
      },
      {
        id: 'q33',
        text: 'Aşağıdakilerden hangisi non-invaziv mekanik ventilasyonun (NIMV) kontrendikasyonlarından biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Yüz travması veya cerrahisi' },
          { id: 'opt-b', text: 'KOAH alevlenmesi' },
          { id: 'opt-c', text: 'Akut kardiyojenik pulmoner ödem' },
          { id: 'opt-d', text: 'İmmünsüpresif hastalarda solunum yetmezliği' },
          { id: 'opt-e', text: 'Ekstübasyon sonrası destek' }
        ]
      },
      {
        id: 'q34',
        text: 'Karbonmonoksit difüzyon kapasitesini (DLCO) artıran durum aşağıdakilerden hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Alveoler hemoraji' },
          { id: 'opt-b', text: 'Amfizem' },
          { id: 'opt-c', text: 'Pulmoner emboli' },
          { id: 'opt-d', text: 'Anemi' },
          { id: 'opt-e', text: 'İntersitisyel akciğer hastalığı' }
        ]
      },
      {
        id: 'q35',
        text: 'Aşağıdakilerden hangisi plevral sıvıda transuda nedenlerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Siroz' },
          { id: 'opt-b', text: 'Pnömoni' },
          { id: 'opt-c', text: 'Malignite' },
          { id: 'opt-d', text: 'Tüberküloz' },
          { id: 'opt-e', text: 'Pulmoner enfarktüs' }
        ]
      },
      {
        id: 'q36',
        text: 'Astım tanısında reversibilite testi için FEV1\'deki artış ne kadar olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '>200 ml ve >%12' },
          { id: 'opt-b', text: '>100 ml ve >%10' },
          { id: 'opt-c', text: '>300 ml ve >%15' },
          { id: 'opt-d', text: '>150 ml ve >%12' },
          { id: 'opt-e', text: '>200 ml ve >%10' }
        ]
      },
      {
        id: 'q37',
        text: 'Aşağıdakilerden hangisi kalp yetersizliği tanısında kullanılan majör kriterlerden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Paroksismal noktürnal dispne' },
          { id: 'opt-b', text: 'Ayak bileği ödemi' },
          { id: 'opt-c', text: 'Gece öksürüğü' },
          { id: 'opt-d', text: 'Efor dispnesi' },
          { id: 'opt-e', text: 'Hepatomegali' }
        ]
      },
      {
        id: 'q38',
        text: 'Akut miyokard enfarktüsünde (AMI) ilk yükselen biyobelirteç hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Miyoglobin' },
          { id: 'opt-b', text: 'Troponin I' },
          { id: 'opt-c', text: 'CK-MB' },
          { id: 'opt-d', text: 'LDH' },
          { id: 'opt-e', text: 'AST' }
        ]
      },
      {
        id: 'q39',
        text: 'Atriyal fibrilasyonda (AF) inme riskini değerlendirmek için kullanılan skorlama sistemi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'CHA2DS2-VASc' },
          { id: 'opt-b', text: 'HAS-BLED' },
          { id: 'opt-c', text: 'NYHA' },
          { id: 'opt-d', text: 'Killip' },
          { id: 'opt-e', text: 'EuroSCORE' }
        ]
      },
      {
        id: 'q40',
        text: 'Aşağıdakilerden hangisi sol ventrikül yetersizliğinin fizik muayene bulgularından biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'S3 galo ritmi' },
          { id: 'opt-b', text: 'Juguler venöz dolgunluk' },
          { id: 'opt-c', text: 'Pretibial ödem' },
          { id: 'opt-d', text: 'Hepatomegali' },
          { id: 'opt-e', text: 'Asit' }
        ]
      },
      {
        id: 'q41',
        text: 'Aşağıdakilerden hangisi hipertansiyon tanısı için kullanılan sınır değerdir (ofis ölçümü)?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '140/90 mmHg' },
          { id: 'opt-b', text: '130/80 mmHg' },
          { id: 'opt-c', text: '120/80 mmHg' },
          { id: 'opt-d', text: '150/95 mmHg' },
          { id: 'opt-e', text: '160/100 mmHg' }
        ]
      },
      {
        id: 'q42',
        text: 'İnfektif endokardit tanısında kullanılan kriterler hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Duke kriterleri' },
          { id: 'opt-b', text: 'Jones kriterleri' },
          { id: 'opt-c', text: 'Framingham kriterleri' },
          { id: 'opt-d', text: 'Light kriterleri' },
          { id: 'opt-e', text: 'CURB-65 kriterleri' }
        ]
      },
      {
        id: 'q43',
        text: 'Aşağıdakilerden hangisi aort darlığının klasik triadında yer almaz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hemoptizi' },
          { id: 'opt-b', text: 'Angina pektoris' },
          { id: 'opt-c', text: 'Senkop' },
          { id: 'opt-d', text: 'Dispne' },
          { id: 'opt-e', text: 'Kalp yetmezliği' }
        ]
      },
      {
        id: 'q44',
        text: 'Mitral darlığında en sık görülen ritim bozukluğu hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Atriyal fibrilasyon' },
          { id: 'opt-b', text: 'Ventriküler taşikardi' },
          { id: 'opt-c', text: 'Atriyoventriküler blok' },
          { id: 'opt-d', text: 'Sinüs bradikardisi' },
          { id: 'opt-e', text: 'Supraventriküler taşikardi' }
        ]
      },
      {
        id: 'q45',
        text: 'Perikardiyal tamponadın klasik bulgusu olan "Beck Triadı"nda hangisi yer almaz?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hipertansiyon' },
          { id: 'opt-b', text: 'Hipotansiyon' },
          { id: 'opt-c', text: 'Kalp seslerinin derinden gelmesi' },
          { id: 'opt-d', text: 'Juguler venöz dolgunluk' },
          { id: 'opt-e', text: 'Sessiz kalp' }
        ]
      },
      {
        id: 'q46',
        text: 'Aşağıdakilerden hangisi akut perikardit EKG bulgusudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Yaygın ST elevasyonu (konveks)' },
          { id: 'opt-b', text: 'Patolojik Q dalgası' },
          { id: 'opt-c', text: 'T dalga sivriliği' },
          { id: 'opt-d', text: 'Sol dal bloğu' },
          { id: 'opt-e', text: 'Sağ aks deviasyonu' }
        ]
      },
      {
        id: 'q47',
        text: 'Digoksin toksisitesinde en sık görülen EKG bulgusu hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ventriküler ekstrasistoller' },
          { id: 'opt-b', text: 'Sinüs taşikardisi' },
          { id: 'opt-c', text: 'Sol ventrikül hipertrofisi' },
          { id: 'opt-d', text: 'Sağ dal bloğu' },
          { id: 'opt-e', text: 'QT kısalması' }
        ]
      },
      {
        id: 'q48',
        text: 'Aşağıdakilerden hangisi şokun ortak özelliğidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Dokuların yetersiz perfüzyonu' },
          { id: 'opt-b', text: 'Hipertansiyon' },
          { id: 'opt-c', text: 'Bradikardi' },
          { id: 'opt-d', text: 'Hipertermi' },
          { id: 'opt-e', text: 'Poliüri' }
        ]
      },
      {
        id: 'q49',
        text: 'Kardiyopulmoner resusitasyonda (CPR) göğüs kompresyon hızı dakikada ne kadar olmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '100-120' },
          { id: 'opt-b', text: '60-80' },
          { id: 'opt-c', text: '80-100' },
          { id: 'opt-d', text: '120-140' },
          { id: 'opt-e', text: '140-160' }
        ]
      },
      {
        id: 'q50',
        text: 'Aşağıdakilerden hangisi stabil angina pektoris tedavisinde ilk seçenek ilaçlardan biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Beta blokerler' },
          { id: 'opt-b', text: 'Kalsiyum kanal blokerleri (kısa etkili)' },
          { id: 'opt-c', text: 'Digoksin' },
          { id: 'opt-d', text: 'Warfarin' },
          { id: 'opt-e', text: 'Furosemid' }
        ]
      },
      {
        id: 'q51',
        text: 'Aşağıdakilerden hangisi pulmoner ödem tedavisinde kullanılan venodilatör bir ilaçtır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Nitrogliserin' },
          { id: 'opt-b', text: 'Dopamin' },
          { id: 'opt-c', text: 'Adrenalin' },
          { id: 'opt-d', text: 'Atropin' },
          { id: 'opt-e', text: 'Amiodaron' }
        ]
      },
      {
        id: 'q52',
        text: 'Akut romatizmal ateş (ARA) tanısında kullanılan majör kriterlerden biri hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Kardit' },
          { id: 'opt-b', text: 'Ateş' },
          { id: 'opt-c', text: 'Artralji' },
          { id: 'opt-d', text: 'Sedimantasyon yüksekliği' },
          { id: 'opt-e', text: 'PR uzaması' }
        ]
      },
      {
        id: 'q53',
        text: 'Aşağıdakilerden hangisi Fallot Tetralojisi\'nin bileşenlerinden biri değildir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Atriyal septal defekt (ASD)' },
          { id: 'opt-b', text: 'Ventriküler septal defekt (VSD)' },
          { id: 'opt-c', text: 'Pulmoner darlık' },
          { id: 'opt-d', text: 'Sağ ventrikül hipertrofisi' },
          { id: 'opt-e', text: 'Ata binen aorta (overriding aorta)' }
        ]
      },
      {
        id: 'q54',
        text: 'Wolf-Parkinson-White (WPW) sendromu EKG bulgusu hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Delta dalgası' },
          { id: 'opt-b', text: 'Uzun PR mesafesi' },
          { id: 'opt-c', text: 'Dar QRS' },
          { id: 'opt-d', text: 'U dalgası' },
          { id: 'opt-e', text: 'T negatifliği' }
        ]
      },
      {
        id: 'q55',
        text: 'Aşağıdakilerden hangisi hiperkalemi EKG bulgusudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sivri T dalgaları' },
          { id: 'opt-b', text: 'U dalgası' },
          { id: 'opt-c', text: 'ST depresyonu' },
          { id: 'opt-d', text: 'QT uzaması' },
          { id: 'opt-e', text: 'P dalga sivriliği' }
        ]
      },
      {
        id: 'q56',
        text: 'Kalp tamponadında görülen, inspiryumda sistolik kan basıncının 10 mmHg\'dan fazla düşmesine ne ad verilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Pulsus paradoksus' },
          { id: 'opt-b', text: 'Pulsus alternans' },
          { id: 'opt-c', text: 'Pulsus parvus et tardus' },
          { id: 'opt-d', text: 'Pulsus bisferiens' },
          { id: 'opt-e', text: 'Pulsus dicroticus' }
        ]
      },
      {
        id: 'q57',
        text: 'Aşağıdakilerden hangisi sağ kalp yetersizliği bulgusudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hepatomegali' },
          { id: 'opt-b', text: 'Akciğerde raller' },
          { id: 'opt-c', text: 'Ortopne' },
          { id: 'opt-d', text: 'Paroksismal noktürnal dispne' },
          { id: 'opt-e', text: 'Öksürük' }
        ]
      },
      {
        id: 'q58',
        text: 'Miyokard enfarktüsü sonrası görülen perikardite ne ad verilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Dressler sendromu' },
          { id: 'opt-b', text: 'Eisenmenger sendromu' },
          { id: 'opt-c', text: 'WPW sendromu' },
          { id: 'opt-d', text: 'Brugada sendromu' },
          { id: 'opt-e', text: 'Cushing sendromu' }
        ]
      },
      {
        id: 'q59',
        text: 'Aşağıdakilerden hangisi ventriküler fibrilasyon tedavisinde ilk yapılması gereken işlemdir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Defibrilasyon' },
          { id: 'opt-b', text: 'Adrenalin yapılması' },
          { id: 'opt-c', text: 'Atropin yapılması' },
          { id: 'opt-d', text: 'Amiodaron yapılması' },
          { id: 'opt-e', text: 'Geçici pil takılması' }
        ]
      },
      {
        id: 'q60',
        text: 'Aşağıdakilerden hangisi aort yetersizliğinin fizik muayene bulgusudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Corrigan nabzı (Sıçrayıcı nabız)' },
          { id: 'opt-b', text: 'S1 sertleşmesi' },
          { id: 'opt-c', text: 'Açılma sesi (Opening snap)' },
          { id: 'opt-d', text: 'Diastolik rulman' },
          { id: 'opt-e', text: 'Sistolik klik' }
        ]
      },
      {
        id: 'q61',
        text: 'Aşağıdakilerden hangisi göğüs travmalarında acil cerrahi endikasyonudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Masif hemotoraks (>1500 ml)' },
          { id: 'opt-b', text: 'Basit pnömotoraks' },
          { id: 'opt-c', text: 'Kot kırığı (tekli)' },
          { id: 'opt-d', text: 'Akciğer kontüzyonu' },
          { id: 'opt-e', text: 'Cilt altı amfizemi' }
        ]
      },
      {
        id: 'q62',
        text: 'Tansiyonlu pnömotoraks tedavisinde ilk yapılması gereken işlem hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İğne dekompresyonu' },
          { id: 'opt-b', text: 'Göğüs tüpü takılması' },
          { id: 'opt-c', text: 'Torakotomi' },
          { id: 'opt-d', text: 'Oksijen verilmesi' },
          { id: 'opt-e', text: 'Akciğer grafisi çekilmesi' }
        ]
      },
      {
        id: 'q63',
        text: 'Özofagus kanserinin en sık görülen histolojik tipi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Skuamöz hücreli karsinom' },
          { id: 'opt-b', text: 'Adenokarsinom' },
          { id: 'opt-c', text: 'Küçük hücreli karsinom' },
          { id: 'opt-d', text: 'Lenfoma' },
          { id: 'opt-e', text: 'Sarkom' }
        ]
      },
      {
        id: 'q64',
        text: 'Diyafragma hernilerinden hangisi en sık görülür?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hiatal herni' },
          { id: 'opt-b', text: 'Bochdalek hernisi' },
          { id: 'opt-c', text: 'Morgagni hernisi' },
          { id: 'opt-d', text: 'Travmatik herni' },
          { id: 'opt-e', text: 'Eventrasyon' }
        ]
      },
      {
        id: 'q65',
        text: 'Mediastende en sık görülen tümör grubu hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Nörojenik tümörler' },
          { id: 'opt-b', text: 'Timoma' },
          { id: 'opt-c', text: 'Teratoma' },
          { id: 'opt-d', text: 'Lenfoma' },
          { id: 'opt-e', text: 'Perikardiyal kist' }
        ]
      },
      {
        id: 'q66',
        text: 'Akciğer kist hidatiğinin etkeni hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Echinococcus granulosus' },
          { id: 'opt-b', text: 'Entamoeba histolytica' },
          { id: 'opt-c', text: 'Ascaris lumbricoides' },
          { id: 'opt-d', text: 'Taenia saginata' },
          { id: 'opt-e', text: 'Fasciola hepatica' }
        ]
      },
      {
        id: 'q67',
        text: 'Bronşektazinin en kesin tanı yöntemi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Yüksek çözünürlüklü bilgisayarlı tomografi (HRCT)' },
          { id: 'opt-b', text: 'Akciğer grafisi' },
          { id: 'opt-c', text: 'Bronkoskopi' },
          { id: 'opt-d', text: 'Bronkografi' },
          { id: 'opt-e', text: 'Solunum fonksiyon testi' }
        ]
      },
      {
        id: 'q68',
        text: 'Plevral ampiyem tedavisinde temel prensip hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Plevral boşluğun drenajı ve antibiyoterapi' },
          { id: 'opt-b', text: 'Sadece antibiyoterapi' },
          { id: 'opt-c', text: 'Sadece torasentez' },
          { id: 'opt-d', text: 'Dekortikasyon (her vakada)' },
          { id: 'opt-e', text: 'Plöredezis' }
        ]
      },
      {
        id: 'q69',
        text: 'Akciğer kanserinde "Pancoast tümörü" nereye yerleşir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Akciğer apeksine' },
          { id: 'opt-b', text: 'Akciğer bazaline' },
          { id: 'opt-c', text: 'Hilusa' },
          { id: 'opt-d', text: 'Orta loba' },
          { id: 'opt-e', text: 'Plevraya' }
        ]
      },
      {
        id: 'q70',
        text: 'Aşağıdakilerden hangisi torasik outlet sendromu nedenlerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Servikal kot' },
          { id: 'opt-b', text: 'Klavikula kırığı (iyileşmiş)' },
          { id: 'opt-c', text: 'Skalen kas hipertrofisi' },
          { id: 'opt-d', text: 'Birinci kot anomalisi' },
          { id: 'opt-e', text: 'Hepsi' }
        ]
      },
      {
        id: 'q71',
        text: 'Abdominal aort anevrizması (AAA) için cerrahi endikasyon sınırı genellikle kaç cm\'dir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: '5.5 cm' },
          { id: 'opt-b', text: '3.5 cm' },
          { id: 'opt-c', text: '4.5 cm' },
          { id: 'opt-d', text: '6.5 cm' },
          { id: 'opt-e', text: '7.5 cm' }
        ]
      },
      {
        id: 'q72',
        text: 'Derin ven trombozu (DVT) tanısında ilk seçenek görüntüleme yöntemi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Venöz Doppler USG' },
          { id: 'opt-b', text: 'Venografi' },
          { id: 'opt-c', text: 'BT anjiyografi' },
          { id: 'opt-d', text: 'MR anjiyografi' },
          { id: 'opt-e', text: 'Sintigrafi' }
        ]
      },
      {
        id: 'q73',
        text: 'Aşağıdakilerden hangisi periferik arter hastalığının en önemli risk faktörüdür?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Sigara kullanımı' },
          { id: 'opt-b', text: 'Alkol kullanımı' },
          { id: 'opt-c', text: 'Hipotansiyon' },
          { id: 'opt-d', text: 'Hipotiroidi' },
          { id: 'opt-e', text: 'Vejetaryen beslenme' }
        ]
      },
      {
        id: 'q74',
        text: 'Buerger hastalığı (Tromboanjitis obliterans) için en karakteristik özellik hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Genç erkek ve sigara içiciliği' },
          { id: 'opt-b', text: 'İleri yaş ve kadın cinsiyet' },
          { id: 'opt-c', text: 'Diyabet varlığı' },
          { id: 'opt-d', text: 'Hipertansiyon varlığı' },
          { id: 'opt-e', text: 'Aort tutulumu' }
        ]
      },
      {
        id: 'q75',
        text: 'Variste "Trendelenburg testi" neyi değerlendirmek için yapılır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Safenofemoral kapak yetmezliğini' },
          { id: 'opt-b', text: 'Derin ven trombozunu' },
          { id: 'opt-c', text: 'Arteriyel yetmezliği' },
          { id: 'opt-d', text: 'Lenf ödemi' },
          { id: 'opt-e', text: 'Perforan ven yetmezliğini' }
        ]
      },
      {
        id: 'q76',
        text: 'Aort diseksiyonunda en sık görülen semptom hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ani başlayan, yırtılır tarzda göğüs ağrısı' },
          { id: 'opt-b', text: 'Öksürük' },
          { id: 'opt-c', text: 'Hemoptizi' },
          { id: 'opt-d', text: 'Ateş' },
          { id: 'opt-e', text: 'Karın ağrısı' }
        ]
      },
      {
        id: 'q77',
        text: 'Raynaud fenomeni hangi durumda tetiklenir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Soğuğa maruziyet' },
          { id: 'opt-b', text: 'Sıcağa maruziyet' },
          { id: 'opt-c', text: 'Egzersiz' },
          { id: 'opt-d', text: 'Yemek sonrası' },
          { id: 'opt-e', text: 'Uyku sırasında' }
        ]
      },
      {
        id: 'q78',
        text: 'Kronik venöz yetmezlikte görülen cilt değişikliğine ne ad verilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Staz dermatiti / Lipodermatoskleroz' },
          { id: 'opt-b', text: 'Eritema nodozum' },
          { id: 'opt-c', text: 'Eritema marginatum' },
          { id: 'opt-d', text: 'Livedo reticularis' },
          { id: 'opt-e', text: 'Peteşi' }
        ]
      },
      {
        id: 'q79',
        text: 'Aşağıdakilerden hangisi arteriyel emboli kaynağı olabilir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Atriyal fibrilasyon' },
          { id: 'opt-b', text: 'Sol ventrikül anevrizması' },
          { id: 'opt-c', text: 'Mitral darlığı' },
          { id: 'opt-d', text: 'İnfektif endokardit vejetasyonları' },
          { id: 'opt-e', text: 'Hepsi' }
        ]
      },
      {
        id: 'q80',
        text: 'Akut arter tıkanıklığının "6P" bulgusundan biri hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Pain (Ağrı)' },
          { id: 'opt-b', text: 'Pallor (Solukluk)' },
          { id: 'opt-c', text: 'Pulselessness (Nabızsızlık)' },
          { id: 'opt-d', text: 'Paresthesia (Uyuşma)' },
          { id: 'opt-e', text: 'Hepsi' }
        ]
      },
      {
        id: 'q81',
        text: 'Miyokard perfüzyon sintigrafisinde "reversibl defekt" neyi ifade eder?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İskemi' },
          { id: 'opt-b', text: 'Enfarktüs (Skar)' },
          { id: 'opt-c', text: 'Normal doku' },
          { id: 'opt-d', text: 'Tümör' },
          { id: 'opt-e', text: 'İnflamasyon' }
        ]
      },
      {
        id: 'q82',
        text: 'Akciğer ventilasyon/perfüzyon (V/Q) sintigrafisi en sık hangi hastalık tanısında kullanılır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Pulmoner tromboemboli' },
          { id: 'opt-b', text: 'Pnömoni' },
          { id: 'opt-c', text: 'KOAH' },
          { id: 'opt-d', text: 'Akciğer kanseri' },
          { id: 'opt-e', text: 'Sarkoidoz' }
        ]
      },
      {
        id: 'q83',
        text: 'Pozitron Emisyon Tomografisi (PET) görüntülemede en sık kullanılan radyofarmasötik hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'F-18 FDG' },
          { id: 'opt-b', text: 'Tc-99m MAA' },
          { id: 'opt-c', text: 'I-131' },
          { id: 'opt-d', text: 'Tl-201' },
          { id: 'opt-e', text: 'Ga-67' }
        ]
      },
      {
        id: 'q84',
        text: 'Aşağıdakilerden hangisi hastane enfeksiyonlarının en sık nedenlerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Üriner kateterizasyon' },
          { id: 'opt-b', text: 'El yıkama' },
          { id: 'opt-c', text: 'Steril eldiven kullanımı' },
          { id: 'opt-d', text: 'İzolasyon önlemleri' },
          { id: 'opt-e', text: 'Uygun antibiyotik kullanımı' }
        ]
      },
      {
        id: 'q85',
        text: 'Toplum kökenli pnömonilerde en sık görülen etken hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Streptococcus pneumoniae' },
          { id: 'opt-b', text: 'Staphylococcus aureus' },
          { id: 'opt-c', text: 'Klebsiella pneumoniae' },
          { id: 'opt-d', text: 'Pseudomonas aeruginosa' },
          { id: 'opt-e', text: 'Mycoplasma pneumoniae' }
        ]
      },
      {
        id: 'q86',
        text: 'Tıp etiğinin temel ilkelerinden biri olan "özerkliğe saygı" neyi ifade eder?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hastanın kendi kararlarını verme hakkı' },
          { id: 'opt-b', text: 'Hekimin her istediğini yapması' },
          { id: 'opt-c', text: 'Hastaya zarar vermemek' },
          { id: 'opt-d', text: 'Adaletli davranmak' },
          { id: 'opt-e', text: 'Sır saklamamak' }
        ]
      },
      {
        id: 'q87',
        text: 'Aydınlatılmış onam kimden alınmalıdır?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Hastanın kendisinden (bilinci yerindeyse)' },
          { id: 'opt-b', text: 'Sadece yakınlarından' },
          { id: 'opt-c', text: 'Hastaneden' },
          { id: 'opt-d', text: 'Savcılıktan' },
          { id: 'opt-e', text: 'Hemşireden' }
        ]
      },
      {
        id: 'q88',
        text: 'Akciğer grafisinde "hava-sıvı seviyesi" görülmesi hangisi için tipiktir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Akciğer apsesi' },
          { id: 'opt-b', text: 'Plevral efüzyon' },
          { id: 'opt-c', text: 'Atelektazi' },
          { id: 'opt-d', text: 'Pnömotoraks' },
          { id: 'opt-e', text: 'Pnömoni' }
        ]
      },
      {
        id: 'q89',
        text: 'Bilgisayarlı tomografide "buzlu cam manzarası" hangi hastalık grubunda sık görülür?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'İntersitisyel akciğer hastalıkları' },
          { id: 'opt-b', text: 'Akciğer kanseri' },
          { id: 'opt-c', text: 'Plevral efüzyon' },
          { id: 'opt-d', text: 'Pnömotoraks' },
          { id: 'opt-e', text: 'Amfizem' }
        ]
      },
      {
        id: 'q90',
        text: 'Aşağıdakilerden hangisi radyasyon güvenliği temel prensiplerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Zaman, Mesafe, Zırhlama' },
          { id: 'opt-b', text: 'Hız, Basınç, Sıcaklık' },
          { id: 'opt-c', text: 'Işık, Ses, Nem' },
          { id: 'opt-d', text: 'Doz, Konsantrasyon, Hacim' },
          { id: 'opt-e', text: 'Hiçbiri' }
        ]
      },
      {
        id: 'q91',
        text: 'Aşağıdakilerden hangisi nükleer tıp yöntemlerinin avantajlarından biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Fonksiyonel bilgi sağlaması' },
          { id: 'opt-b', text: 'Çok yüksek anatomik çözünürlük' },
          { id: 'opt-c', text: 'Radyasyon içermemesi' },
          { id: 'opt-d', text: 'Çok ucuz olması' },
          { id: 'opt-e', text: 'Her yerde bulunabilmesi' }
        ]
      },
      {
        id: 'q92',
        text: 'Akut koroner sendrom şüphesiyle gelen hastada ilk yapılması gereken tetkik hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'EKG' },
          { id: 'opt-b', text: 'Ekokardiyografi' },
          { id: 'opt-c', text: 'Koroner anjiyografi' },
          { id: 'opt-d', text: 'Akciğer grafisi' },
          { id: 'opt-e', text: 'Efor testi' }
        ]
      },
      {
        id: 'q93',
        text: 'Aşağıdakilerden hangisi sekonder hipertansiyon nedenlerinden biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Renal arter stenozu' },
          { id: 'opt-b', text: 'Esansiyel hipertansiyon' },
          { id: 'opt-c', text: 'Yaşlılık' },
          { id: 'opt-d', text: 'Tuzlu beslenme' },
          { id: 'opt-e', text: 'Stres' }
        ]
      },
      {
        id: 'q94',
        text: 'Kalp kapak hastalıklarında kesin tanı yöntemi hangisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Ekokardiyografi' },
          { id: 'opt-b', text: 'EKG' },
          { id: 'opt-c', text: 'Akciğer grafisi' },
          { id: 'opt-d', text: 'Fizik muayene' },
          { id: 'opt-e', text: 'Kan tahlili' }
        ]
      },
      {
        id: 'q95',
        text: 'Aşağıdakilerden hangisi pulmoner hipertansiyonun bir belirtisidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Eforla artan nefes darlığı' },
          { id: 'opt-b', text: 'Öksürük' },
          { id: 'opt-c', text: 'Ateş' },
          { id: 'opt-d', text: 'Gece terlemesi' },
          { id: 'opt-e', text: 'İştah artışı' }
        ]
      },
      {
        id: 'q96',
        text: 'Aşağıdakilerden hangisi akciğer kanseri taramasında kullanılan yöntemdir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Düşük doz bilgisayarlı tomografi (LDCT)' },
          { id: 'opt-b', text: 'Akciğer grafisi' },
          { id: 'opt-c', text: 'Balgam sitolojisi' },
          { id: 'opt-d', text: 'Bronkoskopi' },
          { id: 'opt-e', text: 'PET/BT' }
        ]
      },
      {
        id: 'q97',
        text: 'Aşağıdakilerden hangisi KOAH tanısı için spirometride aranan kriterdir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'FEV1/FVC < 0.70 (post-bronkodilatör)' },
          { id: 'opt-b', text: 'FEV1/FVC > 0.80' },
          { id: 'opt-c', text: 'FVC < %80' },
          { id: 'opt-d', text: 'FEV1 > %80' },
          { id: 'opt-e', text: 'TLC artışı' }
        ]
      },
      {
        id: 'q98',
        text: 'Aşağıdakilerden hangisi astım ve KOAH arasındaki temel farklardan biridir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Astımda havayolu obstrüksiyonu genellikle geri dönüşümlüdür (reversibl).' },
          { id: 'opt-b', text: 'KOAH sadece çocuklarda görülür.' },
          { id: 'opt-c', text: 'Astım sigara içenlerde görülmez.' },
          { id: 'opt-d', text: 'KOAH\'ta hırıltı olmaz.' },
          { id: 'opt-e', text: 'Tedavileri tamamen aynıdır.' }
        ]
      },
      {
        id: 'q99',
        text: 'Aşağıdakilerden hangisi plevral efüzyonun fizik muayene bulgusudur?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Matite (perküsyonda)' },
          { id: 'opt-b', text: 'Hipersonorite' },
          { id: 'opt-c', text: 'Vibrasyon torasik artışı' },
          { id: 'opt-d', text: 'Amforik üfürüm' },
          { id: 'opt-e', text: 'Ronküs' }
        ]
      },
      {
        id: 'q100',
        text: 'Aşağıdakilerden hangisi akciğer grafisinde "kalp gölgesinin büyümesi" (kardiyomegali) nedenidir?',
        correctOptionId: 'opt-a',
        explanation: 'Cevap anahtarı sağlanmadı.',
        options: [
          { id: 'opt-a', text: 'Perikardiyal efüzyon' },
          { id: 'opt-b', text: 'Pnömotoraks' },
          { id: 'opt-c', text: 'Amfizem' },
          { id: 'opt-d', text: 'Atelektazi' },
          { id: 'opt-e', text: 'Pnömoni' }
        ]
      }
    ]
};