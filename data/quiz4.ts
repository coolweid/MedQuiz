import { Quiz } from '../types';

export const quiz4: Quiz = {
  id: '24-25-1-final',
  title: '24-25 Dönem 1. Kurul Sınavı',
  description: 'Trakya Üniversitesi Tıp Fakültesi - Kardiyopulmoner Hastalıklar Staj Kurulu (1. Döngü Final Sınavı). (99 Soru)',
  category: 'Staj Kurulu',
  durationMinutes: 99,
  questions: [
    {
      id: 'q1',
      text: '52 yaşındaki Mehmet Bey, uzun süredir sigara içen bir hastadır ve kronik öksürük, nefes darlığı şikayetleriyle göğüs hastalıkları kliniğine başvurur. Mehmet Bey daha önce sigarayı bırakma girişimlerinde bulunmuş, ancak başarılı olamamıştır. Anamnez sırasında, doktor Mehmet Bey\'e sürekli sigara içmeye devam ettiğini anladığını belirterek, sinirli bir şekilde şöyle der: "Mehmet Bey, siz bırakmayacaksanız ben de size yardım edemem!" Mehmet Bey bu sözlere alınır ve doktorun tedavisini reddetmek ister. Bu durumda, hekimin daha uygun bir yaklaşımı nasıl olmalıdır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Mehmet Bey\'e sigara kullanımının hastalığı üzerindeki etkilerini yeniden hatırlatarak, tedavi sürecini desteklemek adına bir sigara bırakma programını birlikte değerlendirebileceklerini belirtmek' },
        { id: 'opt-b', text: 'Mehmet Bey\'e, sigara bırakmadan tedaviye devam etmenin mümkün olmadığını, aksi takdirde diğer hastalara daha faydalı olabileceği bir süreci tercih edeceğini ima ederek sigara bırakmanın tedavi için şart olduğunu ifade etmek' },
        { id: 'opt-c', text: 'Mehmet Bey\'in sigarayı bırakmadıkça sağlığının düzelmeyeceğini vurgulayıp, bırakma girişimlerinde başarılı olamadığı için daha fazla ilaç kullanımının etkisiz kalacağını belirtmek' },
        { id: 'opt-d', text: 'Mehmet Bey\'e, sigara içmeye devam ederse tedavi sürecinin diğer hastalara ayrılabilecek bir kaynak israfı olacağını ima ederek tedaviye başlamadan önce sigarayı bırakması gerektiğini belirtmek' },
        { id: 'opt-e', text: 'Mehmet Bey\'e, bu sürecin kendisi için zor olacağını kabul ettiğini ancak bırakmadığı sürece tedavi edilemeyeceğini ve alternatif yaklaşımlar denemesi gerektiğini tavsiye etmek' }
      ]
    },
    {
      id: 'q2',
      text: '48 yaşındaki Zeynep Hanım, 2 gündür devam eden hafif nefes darlığı ve göğüs ağrısı ile acil servise başvurur. Göğüs ağrısı keskin bir karakterde olup nefes alırken artmaktadır. Hastanın bilinen bir sigara kullanımı, yakın zamanda yapılan bir cerrahi operasyon veya uzun süreli hareketsizlik gibi ek risk faktörü yoktur. Hekim, Zeynep Hanım\'ın durumunu düşük risk olarak değerlendirir ve tanıyı netleştirmek için D-dimer testi yapılmasını ister. D-dimer sonucu negatif gelirse, aşağıdaki adımlardan hangisi en uygun olacaktır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'PE\'yi ekarte ederek göğüs ağrısının ayırıcı tanısında olabilecek diğer ihtimalleri düşünmek.' },
        { id: 'opt-b', text: 'BT pulmoner anjiyografi yaparak PE olasılığını doğrulamak.' },
        { id: 'opt-c', text: 'Negatif D-dimer testine rağmen, klinik şüphe devam ediyorsa D-dimer testini tekrarlamak.' },
        { id: 'opt-d', text: 'PE riskini tamamen ortadan kaldırmak amacıyla profilaktik antikoagülasyon tedavisine başlamak.' },
        { id: 'opt-e', text: 'PE\'nin nadir olasılıklarını dışlamak için alt ekstremite Doppler ultrason yapmak.' }
      ]
    },
    {
      id: 'q3',
      text: 'Akciğer grafisi ile ilgili aşağıdakilerden hangisi doğru bir ifade değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Sağ orta lobun tüm patolojileri sağ kalp silüet bulgusuna sebep olur.' },
        { id: 'opt-b', text: 'Sağ ac üst zon lezyonları sağ üst lob ve sağ ac alt lobda olabilir.' },
        { id: 'opt-c', text: 'Horizontal fissür sağ üst lob ve sağ orta lobu birbirinden ayırır.' },
        { id: 'opt-d', text: 'Oblig fissürler her iki akciğerde alt lobları diğer loblardan ayırır.' },
        { id: 'opt-e', text: 'Sol alt zondaki bir lezyon hem sol üst lob hem sol alt lobda olabilir.' }
      ]
    },
    {
      id: 'q4',
      text: 'Akciğer kanserinde erken tanı ile ilgili aşağıdaki ifadelerden hangisi doğrudur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Sigara içen bireylere 35 yaşından sonra, içmeyenlere 50 yaşından sonra, her 6-12 ayda bir çekilen akciğer grafilerinin erken tanıda yararı yoktur.' },
        { id: 'opt-b', text: '(Tümöre) Sekonder dermatomyozit gelişmiş olması tanının geciktiği (inoperabl) anlamına gelir.' },
        { id: 'opt-c', text: 'Sabit ses kısıklığı gelişmiş ise operabldır.' },
        { id: 'opt-d', text: 'Tek beyin metastazı varsa tanı gecikmemiştir (operabldır).' },
        { id: 'opt-e', text: 'Aortaya invazyon varsa operabldır.' }
      ]
    },
    {
      id: 'q5',
      text: 'Akciğer kanserine bağlı olarak en sık görülen belirti ve klinik tablolar ile ilgili, doğru ifade hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Hastalığın erken evrelerinde hastaların büyük çoğunluğu asemptomatiktir.' },
        { id: 'opt-b', text: 'Her türlü metastaza bağlı rahatsızlık paraneoplastik sendrom olarak tanımlanır.' },
        { id: 'opt-c', text: 'En sık (%50-75) semptom kronik hemoptizidir.' },
        { id: 'opt-d', text: 'Akciğer kanseri ses kısıklığına neden olmaz.' },
        { id: 'opt-e', text: 'Genel olarak, tanı anında kilo vermiş olanlar ile vermemiş olan hastaların prognozu benzerdir.' }
      ]
    },
    {
      id: 'q6',
      text: 'Dünya sağlık örgütünün tütünle mücadele için önerdiği başlıca stratejilerden birisi hangi seçenekte verilmiştir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Toplum geneline ulaştırılan "sigara bırakma tedavisi hizmetleri" sunmak' },
        { id: 'opt-b', text: 'Tütün ekimini yasaklamak' },
        { id: 'opt-c', text: 'Bırak-kazan çekilişleri düzenlemek' },
        { id: 'opt-d', text: 'Sigara kaçakçılığını arttıracağından dolayı sigara vergilerinin en az düzeylere indirmek' },
        { id: 'opt-e', text: 'Elektronik ve ısıl tütün ürünlerini teşvik etmek' }
      ]
    },
    {
      id: 'q7',
      text: 'Aşağıdakilerden hangisi öncelikle silikozis için risk oluşturan meslek grupları arasında yer alır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Cam imalatı' },
        { id: 'opt-b', text: 'Fren balata imalatı' },
        { id: 'opt-c', text: 'Tersane işçiliği' },
        { id: 'opt-d', text: 'Flörosan yapımı' },
        { id: 'opt-e', text: 'Hayvan yetiştiriciliği' }
      ]
    },
    {
      id: 'q8',
      text: 'Aşağıdakilerden hangisi yetersiz öksürük refleksi sonucu oluşabilecek komplikasyonlardan biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Pulmoner emboli' },
        { id: 'opt-b', text: 'Atelektazi gelişimi' },
        { id: 'opt-c', text: 'Mukus tıkaçları oluşumu' },
        { id: 'opt-d', text: 'Akciğer absesi' },
        { id: 'opt-e', text: 'Bronşektazi' }
      ]
    },
    {
      id: 'q9',
      text: 'Aşağıdakilerden hangisi akut dispne sebebidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Yelken göğüs (Flail chest)' },
        { id: 'opt-b', text: 'Hipotiroidi' },
        { id: 'opt-c', text: 'Morbid obezite' },
        { id: 'opt-d', text: 'Anemi' },
        { id: 'opt-e', text: 'Güvercin göğsü (Pectus carinatum)' }
      ]
    },
    {
      id: 'q10',
      text: 'Eskişehir Mihaliççık bölgesinde yaşayan ve sorguladığınızda amyant - asbestos - temas öyküsü olan hastada şiddetli sol yan ağrısı, perkûsyonda solda matite olduğunu saptıyorsunuz. PA AC grafisinde solda lobüle konturlu, göğüs duvarı ve kostofrenik sinüsleri kapatan homojen dansite artımları gördüğünüzde ön tanınız ne olmalıdır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+10+Mihaliccik+Haritasi',
      options: [
        { id: 'opt-a', text: 'Malign Mezotelyoma' },
        { id: 'opt-b', text: 'Kaposi Sarkomu' },
        { id: 'opt-c', text: 'Non-Hodgkin Lenfoma' },
        { id: 'opt-d', text: 'Tüberküloz' },
        { id: 'opt-e', text: 'Osteokondrosarkoma' }
      ]
    },
    {
      id: 'q11',
      text: 'Restriktif fonksiyon bozukluğu ile ilgili olarak aşağıdakilerden hangisi en uyumsuzdur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Sağ ana bronşta parsiyel bir obstrüksiyona (<%50) neden olan izole benign bir tümör, Akciğer grafisinde volüm kaybına neden olur.' },
        { id: 'opt-b', text: 'Total atelektazi, bir restriksiyon nedenidir.' },
        { id: 'opt-c', text: 'Total Pnömotoraks, bir restriksiyon nedenidir.' },
        { id: 'opt-d', text: 'Vital kapasite ölçümü sırasında yetersiz efor uygulanması spirometrik değerlendirmede restriktif bozukluk varmış gibi yorumlanır.' },
        { id: 'opt-e', text: 'Total Akciğer Kapasitesi ölçümü restriktif fonksiyon bozukluğu için altın standart yöntemdir.' }
      ]
    },
    {
      id: 'q12',
      text: 'FEV1 /FVC oranı %65 olan (LLN:%75); sigara içen 30 yaşındaki bir erkek için öncelikle aşağıdakilerden hangisini düşünürsünüz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Hava yolu obstrüksiyonu var. Bronkodilatatör cevabı için reversibilite testi yaparım.' },
        { id: 'opt-b', text: 'Hava yolu obstrüksiyonu var diyebilmem için FEV1 ve FVC değerlerini de bilmem gerekli.' },
        { id: 'opt-c', text: 'Restriktif fonksiyon bozukluğu var. CO diffüzyon testi isterim.' },
        { id: 'opt-d', text: 'Sigara içtiği için hava yolu patolojisi irreversibldir.' },
        { id: 'opt-e', text: 'Uzun etkili anti muskarinik inhaler tedavi başlar. İki hafta sonra kontrole çağırırım.' }
      ]
    },
    {
      id: 'q13',
      text: 'Bronşektazi olgusunda aşağıdaki fizik muayene bulgularından hangisi görülmez?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Velcro (selofan) raller' },
        { id: 'opt-b', text: 'İnspiryum başı kaba raller' },
        { id: 'opt-c', text: 'Öksürmekle değişen ronküsler' },
        { id: 'opt-d', text: 'Clubbing (çomak parmak)' },
        { id: 'opt-e', text: 'Wheezing (hırıltılı soluma)' }
      ]
    },
    {
      id: 'q14',
      text: 'Obstrüktif uyku apne sendromu (OSAS) epidemiyolojisi ile ilgili hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Kadınlarda erkeklere göre 3 kat daha fazla görülür.' },
        { id: 'opt-b', text: 'Obezite önemli bir risk faktörüdür.' },
        { id: 'opt-c', text: 'Boyun çevresi kalınlığı arttıkça risk artar.' },
        { id: 'opt-d', text: 'Genetik faktörler önemlidir.' },
        { id: 'opt-e', text: 'Santral tip yağlanma ile risk artar.' }
      ]
    },
    {
      id: 'q15',
      text: 'Aşağıdakilerden hangisi hipersensitivite pnömonitisi (HSP) için yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Kronik hipersensitivite pnömonitisi (HSP) çoğunlukla inorganik özellikli antijenlere uzun süreli maruziyet ile ortaya çıkar.' },
        { id: 'opt-b', text: 'Sub akut HSP olgularında biopsi örneklerinde non kazeyifiye granülomlar görülür.' },
        { id: 'opt-c', text: 'Kronik HSP olgularında fibrozis tabloya hakimdir.' },
        { id: 'opt-d', text: 'Akut HSP olguları antijen temasından 6-8 saat sonra grip benzeri yakınmalarla kendini gösterir.' },
        { id: 'opt-e', text: 'Kronik HSP\'li olguları İdiopatik pulmoner fibrozisten ayırmak zor olabilir.' }
      ]
    },
    {
      id: 'q16',
      text: 'Aşağıdakilerden hangisi influenza tedavisinde kullanılabilen bir ajandır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Oseltamivir' },
        { id: 'opt-b', text: 'Favipiravir' },
        { id: 'opt-c', text: 'Malnupiravir' },
        { id: 'opt-d', text: 'Entekavir' },
        { id: 'opt-e', text: 'Lamivudin' }
      ]
    },
    {
      id: 'q17',
      text: 'Kırk yaşında erkek hasta. Acile yüksek ateş, ishal, bulantı, kusma, eklem ağrısı, halsizlik şikayetleri ile başvuruyor. Fizik bakısında diğer sistem muayeneleri normal olan solunum muayenesinde bilateral raller saptanıyor. Akciğer filminde bilateral alt zonda infiltrasyon izleniyor. Aşağıdakilerden hangisi bu hastada beklenen olası etkenlerden biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'S. pneumoniae' },
        { id: 'opt-b', text: 'L. pneumophila' },
        { id: 'opt-c', text: 'Influeanza A' },
        { id: 'opt-d', text: 'C. pneumoniae' },
        { id: 'opt-e', text: 'M. pneumoniae' }
      ]
    },
    {
      id: 'q18',
      text: 'Kırk yaşında erkek hasta halsizlik, ateş, sağ yan ağrısı ve ishal şikayetleri ile acil servise başvuruyor. Özgeçmişinde diyabet bulunan hastanın fizik bakısında şuur açık, ateş 38 derece, dakika solunum sayısı 22, tansiyon 135/75 mmHg, oskülatasyonda bilateral bazallerde ral duyuluyor. PA grafisinde bilateral infiltrasyon saptanan hastanın labaratuvarında CRP ve lökosit yüksekliği dışında bulgu saptanmıyor. Bu hastanın tedavi şekli aşağıdakilerden hangisinde doğru olarak verilmiştir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Moxifloxasin' },
        { id: 'opt-b', text: 'Amoksisilin klavunat' },
        { id: 'opt-c', text: 'Makrolid' },
        { id: 'opt-d', text: 'Sefuroksim aksetil' },
        { id: 'opt-e', text: 'Seftriakson' }
      ]
    },
    {
      id: 'q19',
      text: 'Tüberküloz ile enfekte kişilerin %...... kısmında hastalık tablosu oluşmaz ve basiller vücutta sessiz olarak kalırlar. ...... kısım için doğru ifade hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: '90' },
        { id: 'opt-b', text: '70' },
        { id: 'opt-c', text: '50' },
        { id: 'opt-d', text: '10' },
        { id: 'opt-e', text: '5' }
      ]
    },
    {
      id: 'q20',
      text: 'Aşağıdakilerden hangisi PPD testi endikasyonlarından birisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Tüberküloz gelişme riski yüksek bireyleri saptamak' },
        { id: 'opt-b', text: 'Yayma pozitif tb tanısı koymak' },
        { id: 'opt-c', text: 'Tüberküloz hastalığının şiddetini değerlendirmek' },
        { id: 'opt-d', text: 'Toplumda sarkoidoz taraması yapmak' },
        { id: 'opt-e', text: 'Tb tedavisini sonlandırma kararı vermek için' }
      ]
    },
    {
      id: 'q21',
      text: 'Aşağıdakilerden hangisi majör tüberküloz ilaçları arasında yer alır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Etambutol' },
        { id: 'opt-b', text: 'Amikasin' },
        { id: 'opt-c', text: 'Sikloserin' },
        { id: 'opt-d', text: 'Moksifloksasin' },
        { id: 'opt-e', text: 'Protionamid' }
      ]
    },
    {
      id: 'q22',
      text: 'Aşağıdakilerden hangisi pulmoner embolide gözlenebilen akciğer grafisi bulgularından biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Bal peteği' },
        { id: 'opt-b', text: 'Hampton hörgücü' },
        { id: 'opt-c', text: 'Westermark işareti' },
        { id: 'opt-d', text: 'Subsegmental atelektazi' },
        { id: 'opt-e', text: 'Diafragma yükselmesi' }
      ]
    },
    {
      id: 'q23',
      text: 'Aşağıdakilerden hangisi Warfarine bağlı komplikasyonlardan biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Osteoporoz' },
        { id: 'opt-b', text: 'Alopesi' },
        { id: 'opt-c', text: 'Cilt nekrozu' },
        { id: 'opt-d', text: 'Ürtiker' },
        { id: 'opt-e', text: 'Kanama' }
      ]
    },
    {
      id: 'q24',
      text: 'Aşağıdakilerden hangisi grup 1 pulmoner arteryel hipertansiyon (PAH) grubunda yer almaz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Kronik pulmoner tromboembolik hipertansiyon' },
        { id: 'opt-b', text: 'İdiyopatik PAH' },
        { id: 'opt-c', text: 'Kalıtsal PAH' },
        { id: 'opt-d', text: 'Veno-okluzif hastalık' },
        { id: 'opt-e', text: 'Portal hipertansiyon' }
      ]
    },
    {
      id: 'q25',
      text: 'Aşağıdakilerden hangisi KOAH için doğrudur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Ev içi ısınma veya pişirme amaçlı doğal gaz kullanımı, KOAH gelişimi için bir risk faktörü olarak kabul edilmez.' },
        { id: 'opt-b', text: 'Dış ortam hava kirliliği, KOAH gelişimi için bir risk faktörü kabul edilmez.' },
        { id: 'opt-c', text: 'Akciğer tüberkülozu, pnömoni gibi infeksiyonlar, KOAH gelişimi için bir risk faktörü değildir.' },
        { id: 'opt-d', text: 'Düşük doğum ağırlığı ve prematürite, KOAH gelişimi için bir risk faktörü olarak kabul edilmez.' },
        { id: 'opt-e', text: 'Tütün kullanımı KOAH\'lı hastaların %98\'inin sebebidir.' }
      ]
    },
    {
      id: 'q26',
      text: '55 yaşında 30 yıldır kömür madeninde çalışan, 20 paket yılı sigara içme öyküsü olan bir kişinin işyeri kontrollerinde-hastanın çalıştığı iş ve sigara maruziyeti göz önünde bulundurulduğunda- aşağıdakilerden hangisi en az olasılıkla beklenen bir durumdur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Karbon monoksit diffüzyon kapasitesinin normalin üstünde olması.' },
        { id: 'opt-b', text: 'Akım volüm eğrisinde post bronkodilatatör FEV1/FVC oranının <%70 olması.' },
        { id: 'opt-c', text: 'FEV1 ve FVC değerlerinin her ikisinin de Normalin Alt Limitlerinden (LLN) düşük olması.' },
        { id: 'opt-d', text: 'Akciğer Grafisinde orta ve üst zonda daha belirgin 1cm\'den küçük çok sayıda nodüllerin olması.' },
        { id: 'opt-e', text: 'Romatoid Faktörün pozitif olması.' }
      ]
    },
    {
      id: 'q27',
      text: 'Verilen akciğer grafisindeki patoloji akciğerin neresindedir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+27+Akciger+Grafisi',
      options: [
        { id: 'opt-a', text: 'Sol akciğer üst lob (lingula)' },
        { id: 'opt-b', text: 'Sol akciğer orta lob' },
        { id: 'opt-c', text: 'Sol akciğer alt lob' },
        { id: 'opt-d', text: 'Sol akciğer alt lob süperior' },
        { id: 'opt-e', text: 'Sol akciğer alt lob posterior' }
      ]
    },
    {
      id: 'q28',
      text: '40 yaşında erkek hasta nefes darlığı ile başvuruyor; akciğer radyolojisinde bilateral diffüz tutulumları ve kaldırım taşı paterni saptanan olguda yapılan bronkoskopik BAL materyali resimde verilmiştir. Ön tanınız nedir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+28+BAL+Materyali',
      options: [
        { id: 'opt-a', text: 'Pulmoner Alveolar Proteinozis' },
        { id: 'opt-b', text: 'Hipersensitivite Pnömonisi' },
        { id: 'opt-c', text: 'Organize Pnömoni' },
        { id: 'opt-d', text: 'Histiyositoz X' },
        { id: 'opt-e', text: 'Lenfanjiomyomatozis (LAM)' }
      ]
    },
    {
      id: 'q29',
      text: 'Aşağıdakilerden hangisi postoperatif solunum yetmezliği açısından risk oluşturmaz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Geçirilmiş tüberküloz' },
        { id: 'opt-b', text: 'Aktif sigara içiciliği' },
        { id: 'opt-c', text: 'Obezite' },
        { id: 'opt-d', text: '65 yaş üstü olmak' },
        { id: 'opt-e', text: 'Kronik akciğer hastalığı' }
      ]
    },
    {
      id: 'q30',
      text: 'Aşağıdaki solunum kaslarından hangisi ekspiratuar yardımcı kasıdır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Rectus abdominis' },
        { id: 'opt-b', text: 'Diyafragma' },
        { id: 'opt-c', text: 'Eksternal interkostal kas' },
        { id: 'opt-d', text: 'Sternokleidomastoid' },
        { id: 'opt-e', text: 'Skalen kaslar' }
      ]
    },
    {
      id: 'q31',
      text: 'Aşağıdakilerden hangisi Akut respiratuar distres sendromu ile karakterize değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Sol ventrikül dilatasyonu' },
        { id: 'opt-b', text: 'Alveollerde hyalen membranlar' },
        { id: 'opt-c', text: 'Akciğer kompliyansında azalma' },
        { id: 'opt-d', text: 'Bilateral yaygın infiltrasyonlar' },
        { id: 'opt-e', text: 'Ani başlangıçlı nefes darlığı' }
      ]
    },
    {
      id: 'q32',
      text: 'Transuda vasfında sıvı oluşumu ile ilgili aşağıdaki mekanizmalardan hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Plevral inflamasyon artışına bağlı geçirgenliğin artması' },
        { id: 'opt-b', text: 'Hidrostatik basınç artışı' },
        { id: 'opt-c', text: 'Onkotik basınç azalması' },
        { id: 'opt-d', text: 'Vena kava superior sendromu' },
        { id: 'opt-e', text: 'Periton diyalizi uygulaması' }
      ]
    },
    {
      id: 'q33',
      text: 'Akciğer hastalıklarında maluliyet amaçlı değerlendirme yapılırken ilk istenecek olan radyolojik tetkik hangisi olmalıdır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'PA AC grafi' },
        { id: 'opt-b', text: 'Toraks BT' },
        { id: 'opt-c', text: 'Yüksek çözünürlüklü Toraks BT' },
        { id: 'opt-d', text: 'MR' },
        { id: 'opt-e', text: 'PET CT' }
      ]
    },
    {
      id: 'q34',
      text: 'Astım ile ilgili ifadelerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Mesleki astımda en önemli klinik düzelme medikal tedavi ile sağlanır.' },
        { id: 'opt-b', text: 'Kronik hava yolu inflamasyonu ve ilişkili bronş aşırı duyarlılığı söz konusudur.' },
        { id: 'opt-c', text: 'Semptomlar ve hava akımı kısıtlılığı, sıklıkla tedaviyle veya kendiliğinden düzelmektedir.' },
        { id: 'opt-d', text: 'Genetik, çevresel faktörler ve tetikleyici ajanların birlikte patogenezde rol aldığı bilinir.' },
        { id: 'opt-e', text: 'Astımda medikal tedavinin temeli inhaler steroidlerdir.' }
      ]
    },
    {
      id: 'q35',
      text: 'Astım tedavisi ile ilgili ifadelerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Düzenli İKS+LABA kullanmayan hafif astımlı olgularda tek başına semptom giderici olarak SABA kullanılabilir.' },
        { id: 'opt-b', text: 'KİT tedavisi; kurtarıcı tedavi olarak kontrol edici tedavi ajanının kullanılmasıdır.' },
        { id: 'opt-c', text: 'Kurtarıcı tedavi olarak düşük doz İKS+LABA yada SABA seçimine bağlı iki ayrı tedavi yolağı mevcuttur.' },
        { id: 'opt-d', text: 'İKS+LABA tedavisi ile semptom kontrolü sağlanamayan veya atakları olan kişilerde \'ek/ilave\' tedaviler verilir ve bu ek tedavilerin tek başına kullanılması önerilmez.' },
        { id: 'opt-e', text: 'Ek tedavilerde öncelikle fenotipik olmayan (LAMA, LTRA...) tedavilerin kullanılması uygundur.' }
      ]
    },
    {
      id: 'q36',
      text: 'Tütün bağımlılığı tedavisinde kullanılan Bupropion\'un etki mekanizması ile ilgili aşağıdakilerden hangisi doğrudur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Dopamin ve noradrenalin geri alımını inhibe eder.' },
        { id: 'opt-b', text: 'Anksiyete semptomlarını azaltır.' },
        { id: 'opt-c', text: 'Nikotin reseptörlerine direkt etki eder.' },
        { id: 'opt-d', text: 'Nikotin arzusunu direkt olarak ortadan kaldırır.' },
        { id: 'opt-e', text: 'Nikotin yerine koyma terapisi olarak işlev görür.' }
      ]
    },
    {
      id: 'q37',
      text: 'Aşağıdakilerden hangisinin akut aort yetersizliği etiyolojisinde rol oynaması beklenmez?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Romatizmal ateş' },
        { id: 'opt-b', text: 'İnfektif endokardit' },
        { id: 'opt-c', text: 'Aort diseksiyonu' },
        { id: 'opt-d', text: 'Protez aort kapak disfonksiyonu' },
        { id: 'opt-e', text: 'Sinüs valsalva rüptürü' }
      ]
    },
    {
      id: 'q38',
      text: 'Aşağıdakilerden hangisi EKG\'de (Elektrokardiyogram) iskemi bulgusu değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'P negatifliği' },
        { id: 'opt-b', text: 'ST depresyonu' },
        { id: 'opt-c', text: 'De Winter bulgusu' },
        { id: 'opt-d', text: 'Wellens B' },
        { id: 'opt-e', text: 'Patolojik Q' }
      ]
    },
    {
      id: 'q39',
      text: 'Acil servise dispne şikayeti ile başvuran ve yapılan tetkiklerden klinik olarak kardiyak tamponad tanısı konan hastanın durumu için aşağıdaki yorumlardan hangisi uygun değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Tamponada neden olduğu dispnenin semptomatik tedavisinde loop diüretikleri ilk sırada tercih edilir.' },
        { id: 'opt-b', text: 'Tamponadda klinik ve hemodinamik anormalliklerin büyüklüğünü belirleyen en önemli parametre biriken maddenin birikim hızıdır.' },
        { id: 'opt-c', text: 'Tamponad kliniğinde biriken maddenin miktarı kliniğin oluşmasında etkilidir.' },
        { id: 'opt-d', text: 'Tamponad kliniğinde perikardın kompliyansı kliniğin oluşmasında etkilidir.' },
        { id: 'opt-e', text: 'Tamponad kliniğinde acil perikardiyosentez planlanmalıdır.' }
      ]
    },
    {
      id: 'q40',
      text: 'Sol ventrikülden kayıt edilen aksiyon potansiyelinin plato fazı (Faz 2) EKG de hangi bölgeye karşılık gelir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'ST' },
        { id: 'opt-b', text: 'PR' },
        { id: 'opt-c', text: 'QT' },
        { id: 'opt-d', text: 'T Dalgası' },
        { id: 'opt-e', text: 'P Dalgası' }
      ]
    },
    {
      id: 'q41',
      text: 'Bu EKG nin aksı için aşağıdakilerden hangisi doğrudur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+41+EKG',
      options: [
        { id: 'opt-a', text: 'İleri sol aks' },
        { id: 'opt-b', text: 'İleri sağ aks' },
        { id: 'opt-c', text: 'Undetermine aks' },
        { id: 'opt-d', text: 'Normal aks' },
        { id: 'opt-e', text: 'Horizontal aks' }
      ]
    },
    {
      id: 'q42',
      text: 'Bir EKG\'de dal bloğu varlığından şüphelendiren ilk bulgu aşağıdakilerden hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'QRS süresinin uzaması' },
        { id: 'opt-b', text: 'P dalgasının olmaması' },
        { id: 'opt-c', text: 'V1 derivasyonunda R>S olması' },
        { id: 'opt-d', text: 'Patolojik Q dalgasının izlenmesi' },
        { id: 'opt-e', text: 'Aksın aşırı sapması' }
      ]
    },
    {
      id: 'q43',
      text: 'Son bir aydan beri Kanada kardiyovasküler cemiyeti sınıf 3 tipik (retrosternal bölgede, dinlenmekle 15 dk da geçen, yanma tarzı) efor anginası tanımlayan bir kişinin duyarlı troponin değeri ve istirahat EKG si normal olarak bulunuyor. Bu kişi için en olası tanı aşağıdakilerden hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Unstable angina pectoris' },
        { id: 'opt-b', text: 'Non ST segment yükseklikli miyokart enfarktüs' },
        { id: 'opt-c', text: 'Atipik angina pectoris' },
        { id: 'opt-d', text: 'Kronik stabil angina pectoris' },
        { id: 'opt-e', text: 'Atipik göğüs ağrısı' }
      ]
    },
    {
      id: 'q44',
      text: 'Akut koroner sendrom düşündüren klinik ile başvuran hastanın EKG sinde ne görmektesiniz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+44+EKG',
      options: [
        { id: 'opt-a', text: 'Anteroseptal iskemi' },
        { id: 'opt-b', text: 'Anteriyor MI' },
        { id: 'opt-c', text: 'İnferiyor iskemi' },
        { id: 'opt-d', text: 'İnferolateral MI' },
        { id: 'opt-e', text: 'Yüksek lateral iskemi' }
      ]
    },
    {
      id: 'q45',
      text: 'Bu EKG de ne görüyorsunuz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+45+EKG',
      options: [
        { id: 'opt-a', text: 'Kronik anterolateral MI' },
        { id: 'opt-b', text: 'Kronik inferiyor MI' },
        { id: 'opt-c', text: 'Kronik posteriyor MI' },
        { id: 'opt-d', text: 'Kronik inferolateral MI' },
        { id: 'opt-e', text: 'Kronik yüksek lateral MI' }
      ]
    },
    {
      id: 'q46',
      text: '"Pulmoner emboli, ................, aort diseksiyonu, akut koroner sendrom düşündüren klinik ile başvuran ancak yapılan takip ve tetkikler neticesinde polikliniğe yönlendirilmesi düşünülen her hastada mutlaka ekarte edilmiş olmalıdır." Cümlesinde boş bırakılan yere hangisi gelir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Tansiyon pnömotoraks' },
        { id: 'opt-b', text: 'Pnömoni' },
        { id: 'opt-c', text: 'Kostokondrit' },
        { id: 'opt-d', text: 'Özefajit' },
        { id: 'opt-e', text: 'Zona' }
      ]
    },
    {
      id: 'q47',
      text: 'Aşağıdakilerden hangi taşikardi daha çok "Tetiklenmiş Aktivite" mekanizması ile meydana gelen taşikardilerdendir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Dijital toksikasyonu sonucu olan taşikardi' },
        { id: 'opt-b', text: 'AVNRT' },
        { id: 'opt-c', text: 'Ventriküler Taşikardi' },
        { id: 'opt-d', text: 'Atriyal Flutter' },
        { id: 'opt-e', text: 'Sinüzal Taşikardi' }
      ]
    },
    {
      id: 'q48',
      text: 'Acil servise çarpıntı yakınması ile gelen 24 yaşında erkek hastanın EKG sinde dar QRS taşikardi hızı:180 atım/dk saptanıyor, TA: 100/60mmHg ölçülen ve bilinç değişikliği olmayan hastada vagal manevralara yanıt alınamaması sonrasında güncel kardiyoloji klavuzlarına göre ilk yaklaşımda hangisi yapılmalıdır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'İntravenöz Adenozin' },
        { id: 'opt-b', text: 'İntravenöz Metoprolol' },
        { id: 'opt-c', text: 'İntravenöz Diltiazem' },
        { id: 'opt-d', text: 'İntravenöz Digoksin' },
        { id: 'opt-e', text: 'İntravenöz Amiodaron' }
      ]
    },
    {
      id: 'q49',
      text: 'Vagal aracılı atriyal fibrilasyon tedavisinde aşağıdakilerden hangisinin seçilmesi uygun olur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Disopramid' },
        { id: 'opt-b', text: 'Propafenon' },
        { id: 'opt-c', text: 'Verapamil' },
        { id: 'opt-d', text: 'Atenolol' },
        { id: 'opt-e', text: 'Dofetilid' }
      ]
    },
    {
      id: 'q50',
      text: 'Aşağıdaki hastalıkların hangisinin bradiaritmi etyolojisinde yeri yoktur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Hipertiroidi' },
        { id: 'opt-b', text: 'Hiperpotasemi' },
        { id: 'opt-c', text: 'İdiyopatik' },
        { id: 'opt-d', text: 'Hipotermi' },
        { id: 'opt-e', text: 'Amiloidoz' }
      ]
    },
    {
      id: 'q51',
      text: 'Aşağıdaki bilgilerden hangisi aort kapak darlığı için yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Kapağın biküspit yapıda olması hasta açısından koruyucudur.' },
        { id: 'opt-b', text: 'Aort basıncında azalma meydana gelir.' },
        { id: 'opt-c', text: 'End diyastolik basınç artar.' },
        { id: 'opt-d', text: 'Kapak alanında %75 ve üzeri daralma olana kadar genelde hastalar asemptomatiktir.' },
        { id: 'opt-e', text: 'Sol ventrikül ejeksiyon süresi uzar.' }
      ]
    },
    {
      id: 'q52',
      text: '48 yaş erkek hasta çarpıntı ile başvurduğu kardiyoloji polikliniğinde atrial fibrilasyon tanısı konulmuştur. Kardiyoloji uzmanı tarafından yapılan ekokardiyografide mitral kapak alanı 1.1 cm2 olarak hesaplanmıştır. Bu hastada atrial fibrilasyon tedavisi için aşağıdakilerden hangisi verilmesi uygundur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Warfarin' },
        { id: 'opt-b', text: 'Rivaroksaban' },
        { id: 'opt-c', text: 'Apiksaban' },
        { id: 'opt-d', text: 'Klopidogrel' },
        { id: 'opt-e', text: 'Asetilsalisilik asit' }
      ]
    },
    {
      id: 'q53',
      text: 'Çarpıntı ve senkop ile acil servise başvuran hastanın tanısal yaklaşımında aşağıdaki testlerden hangisinin istenmesi önerilmez?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Kraniyal bilgisayarlı tomografi' },
        { id: 'opt-b', text: 'Elektrokardiyografi' },
        { id: 'opt-c', text: 'Ekokardiyografi' },
        { id: 'opt-d', text: 'Koroner anjiyografi' },
        { id: 'opt-e', text: 'Elektrofizyolojik çalışma' }
      ]
    },
    {
      id: 'q54',
      text: 'Aşağıdakilerden hangisi mitral darlığına bağlı gelişen pulmoner hipertansiyonun yol açtığı pulmoner yetersizlik için kullanılan bir ifadedir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Graham-Steel üfürümü' },
        { id: 'opt-b', text: 'Austin-Flint üfürümü' },
        { id: 'opt-c', text: 'Carey-Coombs üfürümü' },
        { id: 'opt-d', text: 'Rytand üfürümü' },
        { id: 'opt-e', text: 'Gibson üfürümü' }
      ]
    },
    {
      id: 'q55',
      text: 'Aşağıdakilerden hangisi semptomatik hipertrofik KMP hastalarında kullanılan tedavi seçeneklerinden birisi değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Digoksin' },
        { id: 'opt-b', text: 'Septal miyotomi' },
        { id: 'opt-c', text: 'Disopramid' },
        { id: 'opt-d', text: 'Verapamil' },
        { id: 'opt-e', text: 'Alkol ablasyonu' }
      ]
    },
    {
      id: 'q56',
      text: 'Aşağıdakilerden hangisi uygun tedavi edilmemiş hipertansiyonu olan bir hastada beklenilen sağlık sorunlarından değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Portal hipertansiyon' },
        { id: 'opt-b', text: 'Kalp yetersizliği' },
        { id: 'opt-c', text: 'Vasküler demans' },
        { id: 'opt-d', text: 'Retinopati' },
        { id: 'opt-e', text: 'Glomeruloskleroz' }
      ]
    },
    {
      id: 'q57',
      text: 'Hangisi Hipertansiyon hastalarında sistolik kan basıncı hedef değeridir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: '120-129 mmHg' },
        { id: 'opt-b', text: '110-119 mmHg' },
        { id: 'opt-c', text: '130-139 mmHg' },
        { id: 'opt-d', text: '140-149 mmHg' },
        { id: 'opt-e', text: '100-109 mmHg' }
      ]
    },
    {
      id: 'q58',
      text: 'Aşağıdaki konjenital kardiyak hastalıkların hangisinde kalp boşlukları veya büyük arterler arasında şant beklenmez?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Biküspid aort kapak' },
        { id: 'opt-b', text: 'Atriyal septal defekt' },
        { id: 'opt-c', text: 'Perimembranoz ventriküler septal defekt' },
        { id: 'opt-d', text: 'Musküler ventriküler septal defekt' },
        { id: 'opt-e', text: 'Patent duktus arteriyozus' }
      ]
    },
    {
      id: 'q59',
      text: 'Aşağıdakilerden hangisi ani ölüme neden olabilen non-kardiyak (kalp dışı) nedenlerden değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Hipertrofik kardiyomiyopati' },
        { id: 'opt-b', text: 'Pulmoner emboli' },
        { id: 'opt-c', text: 'Akut serebrovasküler olay' },
        { id: 'opt-d', text: 'İyonik dengesizlik' },
        { id: 'opt-e', text: 'Travma' }
      ]
    },
    {
      id: 'q60',
      text: 'Hangisi ateroskleroz patofizyolojisinde diğerlerinden sonra gelişir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Düz kas proliferasyonu' },
        { id: 'opt-b', text: 'Endotel hasarı' },
        { id: 'opt-c', text: 'Lökosit adezyonu' },
        { id: 'opt-d', text: 'Lökosit migrasyonu' },
        { id: 'opt-e', text: 'Köpük hücre oluşumu' }
      ]
    },
    {
      id: 'q61',
      text: 'Bilinen koroner arter hastalığı olan ve medikasyon kullanmayan 52 yaşında kadın hasta polikliniğinize göğüs ağrısı şikayeti ile başvuruyor. Yapılan fizik muayenede tansiyon 150/90mmHg, kalp tepe atımı 75 atım/dk, nabız muayenesinde pulsus defisit saptanıyor. Mevcut bulgular ışığında aşağıdaki medikasyonlardan hangisi anti-anginal olarak kullanılamaz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'İvabradin' },
        { id: 'opt-b', text: 'Metoprolol' },
        { id: 'opt-c', text: 'Ranelozin' },
        { id: 'opt-d', text: 'Amlodipin' },
        { id: 'opt-e', text: 'İsosorbid mononitrat' }
      ]
    },
    {
      id: 'q62',
      text: 'Aşağıdakilerden hangisi biyoprotez mitral kapağı olan 38 yaşındaki bayan hasta için enfektif endokardit profilaksisi gerektiren durumlardan birisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Diş eti estetiği için cerrahi girişim' },
        { id: 'opt-b', text: 'Kolonoskopi' },
        { id: 'opt-c', text: 'Sezeryan doğum' },
        { id: 'opt-d', text: 'Bronkoskopi' },
        { id: 'opt-e', text: 'Vaginal doğum' }
      ]
    },
    {
      id: 'q63',
      text: 'Perikardit tanısı konulan bir hastada aşağıdakilerden hangisinin varlığı hastaneye yatış için bir endikasyon değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Hastalığın akut başlangıçlı olması' },
        { id: 'opt-b', text: 'Miyokarditin eşlik etmesi' },
        { id: 'opt-c', text: 'Hastanın metotreksat kullanıyor olması' },
        { id: 'opt-d', text: 'Ateşin 39 derece ölçülmesi' },
        { id: 'opt-e', text: 'Hastanın AF nedeniyle varfarin kullanıyor olması' }
      ]
    },
    {
      id: 'q64',
      text: 'Hiperlipidemi tanısı ile medikal tedavi planlanan 12 haftalık gebe hastaya aşağıdakilerden hangisinin başlanması uygundur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Kolestiramin' },
        { id: 'opt-b', text: 'Atorvastatin' },
        { id: 'opt-c', text: 'Ezetimib' },
        { id: 'opt-d', text: 'Alirokumab' },
        { id: 'opt-e', text: 'Bempedoik asit' }
      ]
    },
    {
      id: 'q65',
      text: 'Bilinen hipertansiyonu olan 70 yaşında erkek hasta ağır yemek sonrası nefes darlığı şikayetiyle acile başvurmuştur. Hastanın kan basıncı 170/100 olup solunum sayısı 41/dk, saO2: 74, kalp hızı 110/dk\'dır. Şuur açık ve koopere olan hastanın yönetiminde hangisi ilk yapılması gereken işlemlerden değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Endotrakeal entübasyon' },
        { id: 'opt-b', text: 'Nitrat infüzyonu' },
        { id: 'opt-c', text: 'İdrar sondası takılması' },
        { id: 'opt-d', text: 'Damar yolu açılması' },
        { id: 'opt-e', text: 'Oksijen desteği' }
      ]
    },
    {
      id: 'q66',
      text: 'Ejeksiyon fraksiyonu %55 olan kalp yetersizliği hastasında hangi tedavi birinci sırada verilmelidir?',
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
      id: 'q67',
      text: 'Hipertansif acil durumla ilgili aşağıdakilerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Tüm hipertansiyon hastaları hayatının bir döneminde hipertansif acil durum yaşamaktadır.' },
        { id: 'opt-b', text: 'Mortalite açısından yüksek risklidir.' },
        { id: 'opt-c', text: 'Hedef organ hasarını sınırlamak için acil müdahale gereklidir.' },
        { id: 'opt-d', text: 'Tedavide parenteral ilaçlar seçilmelidir.' },
        { id: 'opt-e', text: 'Hastaneye yatış gereklidir.' }
      ]
    },
    {
      id: 'q68',
      text: 'Entübe bir hasta için; aşağıda verilen ventilatör tedavi prensiplerinden hangisi doğrudur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'FiO2 ve PEEP\'in arttırılması oksijenizasyonu arttırır.' },
        { id: 'opt-b', text: 'Volüm azaltılması oksijenizasyonu arttırır.' },
        { id: 'opt-c', text: 'Frekans azaltılması CO2\'yi düşürür.' },
        { id: 'opt-d', text: 'Volüm azaltılması CO2\'yi düşürür.' },
        { id: 'opt-e', text: 'Volüm arttırılması CO2\'yi yükseltir.' }
      ]
    },
    {
      id: 'q69',
      text: 'Toraks travmalı hipoksik hipovolemik bir hastada intravenöz (IV) tedavinin ilk seçeneği nedir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: '1000 cc ringerli laktat tedavisi' },
        { id: 'opt-b', text: '500 cc %5 dekstroz tedavisi' },
        { id: 'opt-c', text: 'Kolloid tedavisi' },
        { id: 'opt-d', text: '1000 cc lipid çözeltisi tedavisi' },
        { id: 'opt-e', text: '100 cc izotonik tedavisi' }
      ]
    },
    {
      id: 'q70',
      text: 'Torasik Outlet Sendromu (TOS) tanısında hangi bulgu servikal grafide belirgindir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Servikal kot' },
        { id: 'opt-b', text: 'Fibrotik bantlar' },
        { id: 'opt-c', text: 'Brakial nöropati' },
        { id: 'opt-d', text: 'Servikal diskal herni' },
        { id: 'opt-e', text: 'C7 Kök basısı' }
      ]
    },
    {
      id: 'q71',
      text: 'Toraks travmalarında aşağıdaki süreçlerden hangisi akciğer parankim onarımına katkıda bulunur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Nitrik oksit yapımının artması' },
        { id: 'opt-b', text: 'Proteazların salınımı' },
        { id: 'opt-c', text: 'Sitokinlerin salınımı' },
        { id: 'opt-d', text: 'Adenozin salınımının durması' },
        { id: 'opt-e', text: 'Nötrofillerin hücre dışına çıkması' }
      ]
    },
    {
      id: 'q72',
      text: 'Katamenial pnömotoraks ilgili aşağıdakilerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Postmenopozal kadınlarda görülen bir pnömotoraks çeşididir.' },
        { id: 'opt-b', text: 'Genç bayanlarda menstrüel siklusun 2.-3. günlerinde periyodik olarak görülen pnömotoraks çeşididir.' },
        { id: 'opt-c', text: 'Akciğer üzerindeki endometriyal implantlar menstrüel periyotta hava kaçağına neden olabilir.' },
        { id: 'opt-d', text: 'Tedavisinde tüp torakostomi uygulanır.' },
        { id: 'opt-e', text: 'Sık tekrarlayan vakalarda tedaviye histerektomi bilateral ooferektomi eklenebilir.' }
      ]
    },
    {
      id: 'q73',
      text: 'Erişkinde en sık görülen trakea malign neoplazmı aşağıdakilerden hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Skuamöz hücreli karsinom' },
        { id: 'opt-b', text: 'Malign fibröz histiyositom' },
        { id: 'opt-c', text: 'Mukoepidermoid karsinom' },
        { id: 'opt-d', text: 'Tipik karsinoid tümör' },
        { id: 'opt-e', text: 'Atipik karsinoid tümör' }
      ]
    },
    {
      id: 'q74',
      text: 'Alfa Feto Protein ve Beta Human Koryonik Gonadotropin artışı ile karakterize olabilen mediyastinal tümörler hangileridir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Non Seminomatoz Germ Hücreli Tümörler' },
        { id: 'opt-b', text: 'Nörojenik Tümörler' },
        { id: 'opt-c', text: 'B hücreli Lenfomalar' },
        { id: 'opt-d', text: 'Karsinoid Tümörler' },
        { id: 'opt-e', text: 'Mezenkimal Tümörler' }
      ]
    },
    {
      id: 'q75',
      text: 'Tip 3 hiyatal herninin doğru tanımı aşağıdakilerden hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Gastroözofageal bileşke ve mide fundusu birlikte toraksa herniye olur.' },
        { id: 'opt-b', text: 'Sadece mide fundusu toraksa herniye olur.' },
        { id: 'opt-c', text: 'Gastroözofageal bileşke toraksa herniye olur.' },
        { id: 'opt-d', text: 'Gastroözofageal bileşke ile birlikte jejunum toraksa herniye olur.' },
        { id: 'opt-e', text: 'Gastroözofageal bileşke anatomik pozisyondadır, jejunum toraksa herniye olur.' }
      ]
    },
    {
      id: 'q76',
      text: 'Aşağıdakilerden hangisi ülkemizde en çok akciğer kist hidatik hastalığına yol açan sestoddur?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Echinococcus granulosus' },
        { id: 'opt-b', text: 'Echinococcus multilocularis' },
        { id: 'opt-c', text: 'Echinococcus alveolaris' },
        { id: 'opt-d', text: 'Echinococcus vogeli' },
        { id: 'opt-e', text: 'Echinococcus oligarthrus' }
      ]
    },
    {
      id: 'q77',
      text: 'Özofagusun 1/3\'lük alt kısmı hangi kas yapısına sahiptir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Düz kas' },
        { id: 'opt-b', text: 'Çizgili kas' },
        { id: 'opt-c', text: 'İstemli kas' },
        { id: 'opt-d', text: 'Çizgili ve düz kas karışımı' },
        { id: 'opt-e', text: 'İskelet kası' }
      ]
    },
    {
      id: 'q78',
      text: 'En sık tespit edilen göğüs duvarı deformitesi hangisidir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Pektus ekskavatum' },
        { id: 'opt-b', text: 'Pektus karinatum' },
        { id: 'opt-c', text: 'Poland sendromu' },
        { id: 'opt-d', text: 'Sternal kleft' },
        { id: 'opt-e', text: 'Torasik ektopia kordis' }
      ]
    },
    {
      id: 'q79',
      text: 'Aşağıdakilerden hangisi plevral efüzyona neden olabilen en sık rastlanan patolojilerden biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Pulmoner ödeme bağlı plevral efüzyon' },
        { id: 'opt-b', text: 'Konjestif kalp yetmezliğine bağlı plevral efüzyon' },
        { id: 'opt-c', text: 'Parapnömonik plevral efüzyon' },
        { id: 'opt-d', text: 'Malign plevral efüzyon' },
        { id: 'opt-e', text: 'Pulmoner tromboemboliye bağlı plevral efüzyon' }
      ]
    },
    {
      id: 'q80',
      text: 'Bronşektazi hastalığında cerrahi endikasyonlar ile ilgili aşağıdakilerden hangileri doğrudur? I. Hastanın sık sık rekürren enfeksiyon geçirmesi ve hastane yatışlarının artması II. Sadece bir lobda lokalize olması III. Medikal tedaviye dirençli ve bir lob ya da segmente lokalize olması IV. Her iki akciğerde olması ve hastanın sık sık rekürren enfeksiyon geçirmesi ve hastane yatışlarının artması V. Solunum fonksiyon testinde FEV1: %32 olan lokalize bronşektazili bir hasta opere edilemez',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'I, III ve V' },
        { id: 'opt-b', text: 'I, II ve IV' },
        { id: 'opt-c', text: 'I ve II' },
        { id: 'opt-d', text: 'I, II, III, IV ve V' },
        { id: 'opt-e', text: 'II ve III' }
      ]
    },
    {
      id: 'q81',
      text: 'Aşağıdakilerden hangisi pektus ekskavatumun olası etyolojik sebeplerinden biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Osteoporoz' },
        { id: 'opt-b', text: 'Ailesel öykü' },
        { id: 'opt-c', text: 'İntrauterin basınç artışı' },
        { id: 'opt-d', text: 'Raşitizm' },
        { id: 'opt-e', text: 'Bazı diyafragma anomalileri ile birliktelik' }
      ]
    },
    {
      id: 'q82',
      text: '78 yaşında erkek hasta, sigara içicisi, hemoptizi şikayetiyle doktora başvuruyor. Hasta anamnezinde 2 aydır öksürüğünün olduğunu tarif ediyor. Hastanın akciğer grafisinde opasite tespit edilmesi üzerine hastaya toraks BT çekiliyor. Hastanın Toraks BT sinde santralden perifere doğru üçgen şeklinde bir opasite uzandığı raporlanıyor (Resim 1). Hastanın ateşi yok, sedimantasyon hafif yüksek, hemogramında lökositoz yok, CRP normal sınırlarda. Bu hastanın tanısını koymak için öncelikle siz hangi invazif işlemi ön görürdünüz?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      imageUrl: 'https://placehold.co/600x400/333333/ffffff?text=Soru+82+Toraks+BT',
      options: [
        { id: 'opt-a', text: 'Fiberoptik bronkoskopi ile biyopsi' },
        { id: 'opt-b', text: 'Radyoloji altında perkutan Tru-cut biyopsi' },
        { id: 'opt-c', text: 'Torakoskopi/VATS ile biyopsi' },
        { id: 'opt-d', text: 'Mediastinotomi ile biyopsi' },
        { id: 'opt-e', text: 'Torakotomi ile biyopsi' }
      ]
    },
    {
      id: 'q83',
      text: 'Aşağıdakilerden hangisi büllöz akciğer hastalığına seb olan tip 3 bülün özelliklerinden biri değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Bu tip bül içerisinde alveollar ya da vasküler bir yapı yoktur.' },
        { id: 'opt-b', text: 'Bu tip bül daha geniş tabanlı ve derindedir.' },
        { id: 'opt-c', text: 'Bu tip bül her iki akciğer lobunda da yaygın olarak tespit edilebilir.' },
        { id: 'opt-d', text: 'Bu tip bül kompresif değildir.' },
        { id: 'opt-e', text: 'Bu tip bül akciğer parankiminin içindedir.' }
      ]
    },
    {
      id: 'q84',
      text: 'Aort Anevrizması, Aortanın en sık hangi kısmında görülmektedir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'İnfrarenal Abdominal Aorta (böbrek arterlerinin altında)' },
        { id: 'opt-b', text: 'Transvers Aorta' },
        { id: 'opt-c', text: 'Çıkan (Ascendan) Aorta' },
        { id: 'opt-d', text: 'İnen (Desendan) Aorta' },
        { id: 'opt-e', text: 'Suprarenal Abdominal Aorta (böbrek arterlerinin üstünde)' }
      ]
    },
    {
      id: 'q85',
      text: 'Aşağıdaki hematolojik hastalıklardan hangisi derin ven trombozu için risk faktörü değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Von Willebrand hastalığı' },
        { id: 'opt-b', text: 'Antitrombin 3 eksikliği' },
        { id: 'opt-c', text: 'Faktör 5 Leiden mutasyonu' },
        { id: 'opt-d', text: 'Polisitemia Rubra Vera hastalığı' },
        { id: 'opt-e', text: 'Protein C eksikliği' }
      ]
    },
    {
      id: 'q86',
      text: 'INR (International normalized ratio) hangi ilacın etkisini değerlendirmede kullanılır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Warfarin (Coumadin)' },
        { id: 'opt-b', text: 'Düşük molekül ağırlıklı heparin' },
        { id: 'opt-c', text: 'Klopidogrel' },
        { id: 'opt-d', text: 'Asetil salisilik asit' },
        { id: 'opt-e', text: 'Standart heparin' }
      ]
    },
    {
      id: 'q87',
      text: 'Aşağıdakilerden hangisi aortun bölümlerinden değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Biküspit aort' },
        { id: 'opt-b', text: 'Asendan aort' },
        { id: 'opt-c', text: 'Arkus aort' },
        { id: 'opt-d', text: 'Torasik aort' },
        { id: 'opt-e', text: 'Abdominal aort' }
      ]
    },
    {
      id: 'q88',
      text: 'İnme ile ilgili aşağıdakilerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: '24 saatten kısa sürer' },
        { id: 'opt-b', text: 'Genelde kalıcı fokal nörolojik hasarla sonuçlanır' },
        { id: 'opt-c', text: 'Kardiyak emboliye bağlı olabilir' },
        { id: 'opt-d', text: 'Karotis arter darlığına bağlı olabilir' },
        { id: 'opt-e', text: '24 saatten uzun sürer' }
      ]
    },
    {
      id: 'q89',
      text: '88 yaşında kadın hasta acil servise 3 saat önce başlayan, şiddetli sağ bacak ağrısı ile başvurmuştur. Yapılan fizik muayenede sağ bacak soğuk ve soluk görünümde olup, sağ alt ekstremite nabızları palpe edilememiştir. Mevcut kliniği ile başvuran hastaya yapılması gerekenlerle ilgili hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Sağ alt ekstremitede arteriyel akımdaki azalmaya bağlı venöz dolumun arttığı gözlenir.' },
        { id: 'opt-b', text: 'Hastaya bir kontrendikasyon yok ise antikoagülasyon yapılmalıdır.' },
        { id: 'opt-c', text: 'Tanı doppler ultrason ile doğrulanabilir.' },
        { id: 'opt-d', text: 'Hasta disritmi açısından değerlendirilmelidir.' },
        { id: 'opt-e', text: 'Fizik muayene bulguları ayırıcı tanı için mutlaka diğer ekstremite ile karşılaştırılmalıdır.' }
      ]
    },
    {
      id: 'q90',
      text: 'Koroner arter bypass greftleme (CABG) sırasında sol anterior desendan koroner arter için en sık kullanılan greft kaynağı nedir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'İnternal mammarian arter' },
        { id: 'opt-b', text: 'V. Safena Magna' },
        { id: 'opt-c', text: 'Radial arter' },
        { id: 'opt-d', text: 'Gastroepiploik arter' },
        { id: 'opt-e', text: 'V. Safena Parva' }
      ]
    },
    {
      id: 'q91',
      text: 'Periferik arter hastalığında prognozu iyileştirmek ve kardiyovasküler olayları azaltmak için hangi ilaç sınıfı standart tedavinin bir parçasıdır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Statinler' },
        { id: 'opt-b', text: 'Beta blokerler' },
        { id: 'opt-c', text: 'Kalsiyum kanal blokerleri' },
        { id: 'opt-d', text: 'Proton pompası inhibitörleri' },
        { id: 'opt-e', text: 'Diüretikler' }
      ]
    },
    {
      id: 'q92',
      text: 'Alt ekstremite venöz sistem anatomisi ile ilgili aşağıdakilerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Vena safena parva medial malleol seviyesinde başlar ve sıklıkla popliteal vene dökülür.' },
        { id: 'opt-b', text: 'Derin venler alt ekstremitenin ana drenaj sistemidir.' },
        { id: 'opt-c', text: 'Venöz sistem yapısındaki kapakçıklar kanın geri dönüşünü engellerler.' },
        { id: 'opt-d', text: 'Perforan venlerde kan akımı yüzeyelden derin venlere doğrudur.' },
        { id: 'opt-e', text: 'Vena safena magna inguinal bölgede femoral vene dökülür.' }
      ]
    },
    {
      id: 'q93',
      text: 'İnfektif endokardit yönetiminde aşağıdakilerden hangisi yanlıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Hızlı tedavi başlayabilmek için kültür alınmasını beklemek gereksizdir.' },
        { id: 'opt-b', text: 'Multidisipliner yaklaşım gereken acil bir tablodur, erken cerrahi endikasyonu açısından konsey görüşü gereklidir.' },
        { id: 'opt-c', text: 'Olası etkenler gözönünde bulundurulup hızlı ampirik tedavi başlanmalıdır.' },
        { id: 'opt-d', text: 'Tromboembolik olaylar açısından takip, tetkik ve gereğinde tedavi uygulanmalıdır.' },
        { id: 'opt-e', text: 'İmplante cihaz çıkarımı açısından hızlı değerlendirme gereklidir.' }
      ]
    },
    {
      id: 'q94',
      text: 'Aşağıdakilerden hangisi/hangileri doğru bir kateter ilişkili kan dolaşımı enfeksiyonu tanımı bileşenidir? 1- Kateterden ve periferden alınan kan kültüründe aynı mikroorganizmaların üremesi 2- Hastada ek bir enfeksiyon odağının eş zamanlı tespit edilmiş olması 3- Eş zamanlı alınan kateter ve periferik kan kültürlerinde kateter kültürü lehine 2 saat önce üreme olması',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: '1 ve 3' },
        { id: 'opt-b', text: 'Yalnız 1' },
        { id: 'opt-c', text: 'Yalnız 2' },
        { id: 'opt-d', text: '1 ve 2' },
        { id: 'opt-e', text: '2 ve 3' }
      ]
    },
    {
      id: 'q95',
      text: 'Aşağıda sıralanan hastalıklardan hangisi pulmoner emboli için risk faktörlerinden değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Ağrılı Menstruasyon' },
        { id: 'opt-b', text: 'Gebelik' },
        { id: 'opt-c', text: 'Oral kontraseptif kullanımı' },
        { id: 'opt-d', text: 'Derin ven trombozu' },
        { id: 'opt-e', text: 'Yeni geçirilmiş kalça protez operasyonu' }
      ]
    },
    {
      id: 'q96',
      text: 'Aşağıdakilerden hangisi kardiyovasküler sistemde nükleer tıp uygulaması yaparken kullanılan bir radyofarmasötiktir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Tc99m MIBI (Tc99m sestamibi)' },
        { id: 'opt-b', text: 'İyot-131' },
        { id: 'opt-c', text: 'Tc99m DMSA' },
        { id: 'opt-d', text: 'Tc99m HMPAO' },
        { id: 'opt-e', text: 'İyot-123' }
      ]
    },
    {
      id: 'q97',
      text: 'Aşağıdakilerden hangisi sağlık savunucusu yeterliklerinden birisi değildir?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Özel yaklaşım gerektiren ve farklı sosyokültürel özelliklere sahip birey ve gruplar ile etkili iletişim kurar.' },
        { id: 'opt-b', text: 'Sağlık politikalarının ve uygulamalarının birey ve toplum sağlık göstergelerine etkisini değerlendirir ve sağlık hizmetleri kalitesinin artırılmasını savunur.' },
        { id: 'opt-c', text: 'Toplum sağlığının korunması ve geliştirilmesi için, sosyal güvenirlik ve sosyal yükümlülük kavramlarını göz önünde bulundurarak, sağlık hizmet sunumunu geliştirmeyi savunur.' },
        { id: 'opt-d', text: 'Hekim kendi fiziksel, ruhsal ve sosyal yönden sağlığını korumaya ve geliştirilmesine önem verir, bunun için gerekenleri yapar.' },
        { id: 'opt-e', text: 'Sağlığın korunması ve geliştirilmesi için birey ve toplum sağlığı ile ilgili hizmet sunumu, eğitim ve danışmanlık süreçlerini tüm bileşenler ile işbirliği içinde planlayabilir ve yürütebilir.' }
      ]
    },
    {
      id: 'q98',
      text: 'Hangisi Amerika ve Kanada\'daki tıp eğitimini irdeleyen raporuyla tıp eğitiminde bir reformun başlamasını sağlamıştır?',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: 'Abraham Flexner' },
        { id: 'opt-b', text: 'Stephen Covey' },
        { id: 'opt-c', text: 'Ernest Boyer' },
        { id: 'opt-d', text: 'Sir John Tooke' },
        { id: 'opt-e', text: 'Ralph Tyler' }
      ]
    },
    {
      id: 'q99',
      text: 'Aşağıdakilerden hangisi-hangileri anjiyografi işlemi sonrası kanamaya sebep olabilecek risk faktörlerindendir? 1- Antikoagülan tedavi 2- Trombositopeni 3- Karaciğer hastalığı 4- Malign hipertansiyon',
      correctOptionId: 'opt-a',
      explanation: 'Cevap anahtarı sağlanmadı.',
      options: [
        { id: 'opt-a', text: '1, 2, 3 ve 4' },
        { id: 'opt-b', text: '1 ve 2' },
        { id: 'opt-c', text: '2 ve 3' },
        { id: 'opt-d', text: '1, 2 ve 3' },
        { id: 'opt-e', text: '1, 3 ve 4' }
      ]
    }
  ]
};