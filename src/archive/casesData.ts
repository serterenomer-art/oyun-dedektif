import type { ArchiveCase, SymbolQuizItem } from './types';

const FLAGSHIP_CASES: ArchiveCase[] = [
  {
    id: 'vaka-1',
    numberLabel: 'VAKA 01',
    eraLabel: '1917 · Eski Dönem',
    era: '1917',
    title: 'Telgraf ve Mektup',
    subtitle: 'Şifreli telgraf hattı ve sahte tarih çelişkisi',
    suspectName: 'Mülazım Kadir',
    suspectRole: 'Liman Telgraf Sorumlusu',
    location: 'Haydarpaşa & Karaköy Hattı',
    briefing:
      '1917 Mayıs ayında iskeleden gizli bir sevkiyat bilgisi sızdı. Ele geçen telgraf kaydı ile mühürlü mektubun tarihleri birbirini tutmuyor.',
    docs: [
      {
        id: 'v1-tel',
        code: 'BELGE A-17',
        title: 'Gece Telgraf Kaydı',
        timestamp: '12 Mayıs 1917 · 23:10',
        summary: 'Mors hattından geçen şifreli çıkış mesajı.',
        content:
          'İstasyon memuru notu: "12 Mayıs saat 23:10 itibarıyla aynı gizli kelime önce Sezar kaydırmasıyla, ardından Mors sinyaliyle karşı kıyıya geçildi."',
        tag: 'Kayıt',
        art: 'telegram',
      },
      {
        id: 'v1-let',
        code: 'BELGE A-19',
        title: 'Mühürlü Mektup',
        timestamp: '14 Mayıs 1917 · 09:00',
        summary: 'Şüphelinin sunduğu tarihli yazılı beyan.',
        content:
          '“14 Mayıs sabahı ilk kez kaleme alıyorum. Bilgiyi 12 Mayıs’ta değil, dün yani 13 Mayıs akşamı duydum.” — Tarih telgraf saatinden iki gün sonrasına ait.',
        tag: 'Mektup',
        art: 'letter',
      },
      {
        id: 'v1-log',
        code: 'BELGE A-22',
        title: 'İskele Nöbet Defteri',
        timestamp: '12 Mayıs 1917 · 23:25',
        summary: 'Liman bekçisinin ıslak imzalı giriş kaydı.',
        content:
          'Nöbetçi beyanı: “12 Mayıs gecesi saat 23:25’te Mülazım Kadir siyah paltosuyla telgraf kulübesinden hızla çıkış yaptı.”',
        tag: 'Belge',
      },
      {
        id: 'v1-note',
        code: 'BELGE A-25',
        title: 'Yırtık Şifre Pusulası',
        timestamp: '12 Mayıs 1917 · Buluntu',
        summary: 'Masadan çıkan kısa anahtar notu.',
        content:
          '“Sezar çarkı +3 kaydırılarak yazıldı. Çözmek için çarkı eksi (−3) konumuna getir.”',
        tag: 'Rapor',
      },
    ],
    boardCards: [
      { id: 'p-kadir', kind: 'Kişi', label: 'Mülazım Kadir', detail: 'Liman telgraf sorumlusu', col: 0, row: 0 },
      { id: 't-12', kind: 'Saat', label: '12 Mayıs 23:10', detail: 'Gerçek telgraf saati', col: 1, row: 0 },
      { id: 'd-log', kind: 'Delil', label: 'Nöbet Defteri', detail: '23:25 çıkış imzası', col: 2, row: 0 },
      { id: 'd-tel', kind: 'Delil', label: 'Telgraf Kaydı', detail: 'Şifreli çıkış raporu', col: 0, row: 1 },
      { id: 'd-let', kind: 'Delil', label: 'Mühürlü Mektup', detail: '14 Mayıs sahte tarih', col: 2, row: 1 },
    ],
    boardRules: [
      { id: 'r1-1', from: 'p-kadir', to: 'd-log', note: 'Nöbet defteri Kadir’i o gece iskelede doğruluyor.' },
      { id: 'r1-2', from: 't-12', to: 'd-tel', note: 'Şifreli telgraf tam 12 Mayıs 23:10’da çekildi.' },
      { id: 'r1-3', from: 'd-tel', to: 'd-let', note: 'Mektubun 14 Mayıs tarihi telgrafla çelişiyor.' },
    ],
    interrogation: [
      { id: 'q1-1', speaker: 'Analist', text: '12 Mayıs gecesi saat 23:00 civarında neredeydiniz?' },
      {
        id: 'q1-2',
        speaker: 'Şüpheli',
        text: '12 Mayıs gecesi şehrin dışındaydım, iskeleye hiç uğramadım.',
        contradictionDocId: 'v1-log',
        contradictionHint: 'O gece iskeleden çıkışını gösteren belgeyi seç.',
        revealText: '…Pekâlâ, sadece evrak bakmak için kısa süreliğine uğradım ama kimseye mesaj geçmedim!',
      },
      { id: 'q1-3', speaker: 'Analist', text: 'Peki mühürlü mektubunuzdaki tarihle telgraf hattı nasıl uyuşuyor?' },
      {
        id: 'q1-4',
        speaker: 'Şüpheli',
        text: 'Haberi ilk kez 13 Mayıs akşamı duydum; 12 Mayıs’ta hiçbir telgraf çekilmedi.',
        contradictionDocId: 'v1-tel',
        contradictionHint: '12 Mayıs 23:10 tarihli orijinal kaydı göster.',
        revealText: 'Yeter… Saati iki gün ileri yazıp suçu başkasına atmak istedim. Kıyıdaki buluşma iptal edilmeli!',
      },
    ],
    cipherMode: 'caesar_morse',
    caesarPlain: 'LİMAN',
    caesarShift: 3,
    caesarClue: 'Gemilerin yanaştığı kıyı noktası (5 harf). Pusulaya göre −3 kaydır.',
    morseWord: 'GİZ',
    morseClue: 'Kısa Mors kodu: “saklı bilgi” anlamında 3 harf. Alttaki kılavuzdan bakabilirsin!',
    closingVerdict:
      'Mülazım Kadir’in sahte mektup tarihi ve gece telgrafı doğrulandı. Sevkiyat rotası zamanında koruma altına alındı.',
  },
  {
    id: 'vaka-2',
    numberLabel: 'VAKA 02',
    eraLabel: '1784 · 18. Yüzyıl',
    era: '1784',
    title: 'Yelpaze ve Mühür',
    subtitle: 'Saray balosundaki gizli işaretlerin çözümü',
    suspectName: 'Elçi Yardımcısı Nadir',
    suspectRole: 'Kayıt ve Yazışma Görevlisi',
    location: 'Büyük Elçilik Balo Salonu',
    briefing:
      '1784 yılında yazılı mektup yasaklandığında ajanlar yelpaze açısı, balmumu mühür, yüz beni ve eldivenle mesaj taşıdı. Çizimlerdeki gerçek emri çöz.',
    docs: [
      {
        id: 'v2-fan',
        code: 'ÇİZİM S-04',
        title: 'Balo Gözlem Eskizi',
        timestamp: '1784 · 21:40',
        summary: 'Sol omuz hizasında tamamen açık kırmızı yelpaze.',
        content:
          'İstihbarat el kitabı: “Kapalı yelpaze: Bekle. Sol omuzda AÇIK kırmızı yelpaze: Düşman içeride, derhal çık!”',
        tag: 'Çizim',
        art: 'fan',
      },
      {
        id: 'v2-seal',
        code: 'RAPOR S-07',
        title: 'Balmumu Mühür İncelemesi',
        timestamp: '1784 · 22:05',
        summary: 'Kenarı çatlak ve ikinci kez ısıtılmış mühür.',
        content:
          'Uzman raporu: “Sağlam mühür onaylıdır. Çatlak ve yeniden eritilmiş mühür: Zarf gizlice açılmış, belge kopyalanmış!”',
        tag: 'Rapor',
        art: 'seal',
      },
      {
        id: 'v2-mole',
        code: 'ÇİZİM S-09',
        title: 'Yüz Beni Kaydı',
        timestamp: '1784 · 22:15',
        summary: 'Sol yanakta elmacık kemiği üzerinde siyah ben.',
        content:
          '18. yy işaret sözlüğü: “Sağ yanak: Dost. Sol yanak üzerinde siyah ben: Bilgiyi sadece gece yarısı teslim et.”',
        tag: 'Çizim',
        art: 'mole',
      },
      {
        id: 'v2-glove',
        code: 'BELGE S-12',
        title: 'Eldiven ve Yüzük Notu',
        timestamp: '1784 · 22:30',
        summary: 'Sağ elde siyah ipek eldiven, işaret parmağında yüzük.',
        content:
          'Not: “Eldiven üzerinde yüzük takılıysa kurye yola çıkmaya hazırdır; parayı peşin ister.”',
        tag: 'Belge',
        art: 'glove',
      },
    ],
    boardCards: [
      { id: 'p-nadir', kind: 'Kişi', label: 'Nadir', detail: 'Elçi yardımcısı', col: 0, row: 0 },
      { id: 't-balo', kind: 'Saat', label: '21:40 Balo', detail: 'İşaret verilen an', col: 1, row: 0 },
      { id: 'd-fan', kind: 'Delil', label: 'Açık Yelpaze', detail: 'Sol omuz tehlike işareti', col: 2, row: 0 },
      { id: 'd-seal', kind: 'Delil', label: 'Çatlak Mühür', detail: 'Zarf kopyalanmış', col: 0, row: 1 },
      { id: 'd-glove', kind: 'Delil', label: 'Siyah Eldiven', detail: 'Kurye hazır işareti', col: 2, row: 1 },
    ],
    boardRules: [
      { id: 'r2-1', from: 'p-nadir', to: 'd-fan', note: 'Nadir baloda açık yelpaze işareti veren kişiydi.' },
      { id: 'r2-2', from: 't-balo', to: 'd-fan', note: 'Tehlike uyarısı tam 21:40’ta verildi.' },
      { id: 'r2-3', from: 'd-seal', to: 'd-glove', note: 'Kopyalanan belge hazır bekleyen kuryeye gidecekti.' },
    ],
    interrogation: [
      { id: 'q2-1', speaker: 'Analist', text: 'Balo sırasında salondaki misafirlere herhangi bir işaret verdiniz mi?' },
      {
        id: 'q2-2',
        speaker: 'Şüpheli',
        text: 'Asla! Yelpazem bütün gece kapalı kaldı, kimseyle sessiz anlaşmam olmadı.',
        contradictionDocId: 'v2-fan',
        contradictionHint: 'Yelpazenin gerçek konumunu gösteren çizimi seç.',
        revealText: '…Sadece sıcak olduğu için açtım sandınız ama evet, sol omuzda tuttuğum doğru!',
      },
      { id: 'q2-3', speaker: 'Analist', text: 'Elçilik zarfı sabah masadan eksiksiz çıkmış mıydı?' },
      {
        id: 'q2-4',
        speaker: 'Şüpheli',
        text: 'Mühür tertemiz ve sağlamdı, zarfın kopyalanması imkânsız.',
        contradictionDocId: 'v2-seal',
        contradictionHint: 'Balmumu inceleme raporunu göster.',
        revealText: 'Anladım… Mühürdeki çatlağı fark etmişsiniz. Kurye henüz limana ulaşmadı, durdurabilirsiniz.',
      },
    ],
    cipherMode: 'symbols',
    symbolItems: [
      {
        id: 'sym-fan',
        art: 'fan',
        title: 'Sol Omuzda Açık Yelpaze',
        visualNote: 'Kırmızı yelpaze tamamen açık ve sol omuzda.',
        correctMeaning: 'Düşman içeride, derhal çık',
        choices: ['Düşman içeride, derhal çık', 'Buluşma yarına ertelendi', 'Mektup yakıldı'],
      },
      {
        id: 'sym-seal',
        art: 'seal',
        title: 'Çatlak Balmumu Mühür',
        visualNote: 'Mühür kenarından kırılıp yeniden ısıtılmış.',
        correctMeaning: 'Zarf açıldı ve kopyalandı',
        choices: ['Zarf açıldı ve kopyalandı', 'Belge onaylandı', 'Yalnızca süs mührü'],
      },
      {
        id: 'sym-mole',
        art: 'mole',
        title: 'Sol Yanakta Siyah Ben',
        visualNote: 'Elmacık kemiği üzerinde yapay işaret.',
        correctMeaning: 'Teslimatı gece yarısı yap',
        choices: ['Teslimatı gece yarısı yap', 'Hemen geri dön', 'İsim listesini sil'],
      },
      {
        id: 'sym-glove',
        art: 'glove',
        title: 'Eldiven Üzerinde Yüzük',
        visualNote: 'Sağ elde siyah ipek eldiven ve altın yüzük.',
        correctMeaning: 'Kurye yola çıkmaya hazır',
        choices: ['Kurye yola çıkmaya hazır', 'Para reddedildi', 'Gözetleme bitti'],
      },
    ],
    closingVerdict:
      'Sembolik işaretler çözüldü, kopyalanmış zarf kurye ayrılmadan ele geçirildi.',
  },
  {
    id: 'vaka-3',
    numberLabel: 'VAKA 03',
    eraLabel: '2026 · Modern',
    era: 'modern',
    title: 'Hayalet Hat',
    subtitle: 'Ele geçirilen telefon, banka dekontu ve baz istasyonu',
    suspectName: 'Selim Karahan',
    suspectRole: 'Dış Finans Danışmanı',
    location: 'Rıhtım Otoparkı & Liman Kulesi',
    briefing:
      'Selim’in telefonu ele geçirildi. Şüpheli gece evde uyuduğunu iddia ediyor ancak baz istasyonu, otopark fişi ve silinmiş mesajlar başka bir hikâye anlatıyor.',
    docs: [
      {
        id: 'v3-bts',
        code: 'KAYIT M-01',
        title: 'Baz İstasyonu Raporu',
        timestamp: '26 Aralık · 02:14',
        summary: 'Telefon sinyali Liman Kulesi hücresinde.',
        content:
          'Operatör dökümü: “Şüphelinin hattı 02:14’te evinden 11 km uzaklıktaki Liman Kulesi baz istasyonundan veri gönderdi.”',
        tag: 'Kayıt',
        art: 'tower',
      },
      {
        id: 'v3-park',
        code: 'BELGE M-02',
        title: 'Otopark Giriş Fişi',
        timestamp: '26 Aralık · 02:08',
        summary: 'Rıhtım kapalı otoparkı plaka tanıma fişi.',
        content:
          'Araç plakası doğrulandı. Giriş: 02:08, Çıkış: 02:39. Ödeme Selim’in şirket kartından alındı.',
        tag: 'Belge',
        art: 'receipt',
      },
      {
        id: 'v3-bank',
        code: 'DEKONT M-03',
        title: 'Banka Transfer Dekontu',
        timestamp: '26 Aralık · 02:19',
        summary: '480.000 TL yurt dışı ara hesaba gönderildi.',
        content:
          'Gönderen: Selim Karahan · Alıcı: K-Yatırım Ltd. · Tutar: 480.000 TL · Transfer Referans Kodu (Telefon PIN): 7492',
        tag: 'Dekont',
        art: 'receipt',
      },
      {
        id: 'v3-del',
        code: 'KURTARILAN M-04',
        title: 'Silinmiş Mesaj (Çöp Kutusu)',
        timestamp: '26 Aralık · 02:16',
        summary: 'Ele geçirilmiş telefonun çöp kutusundan çıkarıldı.',
        content:
          'Kurtarılan SMS: “Çantayı otopark -2. kata bıraktım. Şifre ve PIN aynı: 7492. Sonra bu mesajı hemen sil.”',
        tag: 'Kayıt',
      },
    ],
    boardCards: [
      { id: 'p-selim', kind: 'Kişi', label: 'Selim Karahan', detail: 'Şüpheli danışman', col: 0, row: 0 },
      { id: 't-0214', kind: 'Saat', label: '02:14 Sinyali', detail: 'Gece aktif telefon', col: 1, row: 0 },
      { id: 'd-bts', kind: 'Delil', label: 'Baz İstasyonu', detail: 'Liman Kulesi kaydı', col: 2, row: 0 },
      { id: 'd-park', kind: 'Delil', label: 'Otopark Fişi', detail: '02:08 Rıhtım girişi', col: 0, row: 1 },
      { id: 'd-bank', kind: 'Delil', label: 'Banka Dekontu', detail: '480.000 TL transfer', col: 2, row: 1 },
    ],
    boardRules: [
      { id: 'r3-1', from: 'p-selim', to: 't-0214', note: 'Selim’in telefonu 02:14’te aktifti.' },
      { id: 'r3-2', from: 't-0214', to: 'd-bts', note: 'Sinyal evden değil, Liman Kulesi baz istasyonundan geldi.' },
      { id: 'r3-3', from: 'd-park', to: 'd-bank', note: 'Otoparka girişten 11 dakika sonra 480.000 TL yollandı.' },
    ],
    interrogation: [
      { id: 'q3-1', speaker: 'Analist', text: 'Dün gece 02:00 ile 03:00 arasında neredeydiniz?' },
      {
        id: 'q3-2',
        speaker: 'Şüpheli',
        text: 'Gece 02:00’den sabaha kadar evde uyuyordum, telefonum başucumdaydı.',
        contradictionDocId: 'v3-bts',
        contradictionHint: 'Telefonun gerçek yerini gösteren operatör kaydını seç.',
        revealText: '…Tamam, kısa süreliğine dışarı çıktım ama para transferiyle hiçbir ilgim yok!',
      },
      { id: 'q3-3', speaker: 'Analist', text: 'Saat 02:19’daki yurt dışı transferden haberiniz var mı?' },
      {
        id: 'q3-4',
        speaker: 'Şüpheli',
        text: 'Kimseye büyük bir para göndermedim, hesaplarım tamamen temiz.',
        contradictionDocId: 'v3-bank',
        contradictionHint: '480.000 TL’lik dekontu yüzüne vur.',
        revealText: 'Bitti… Çanta otoparkta, kilit kodu dekonttaki numarayla aynı. Dosyayı kapatabilirsiniz.',
      },
    ],
    cipherMode: 'pin_trace',
    phoneMessages: [
      { id: 'pm-1', sender: 'Annem', time: '21:10', text: 'Akşam yemeğe yetişemedin, anahtar kapının yanında.' },
      { id: 'pm-2', sender: 'Kayıtsız Numara', time: '01:52', text: 'Liman tarafına geldiğinde mesaj at. Geç kalma.' },
      {
        id: 'pm-3',
        sender: 'Kayıtsız Numara',
        time: '02:16',
        text: 'Çantayı otopark -2. kata bıraktım. PIN ve transfer ref aynı: 7492. Bunu hemen sil.',
        deleted: true,
        revealsEvidenceId: 'v3-del',
      },
    ],
    phoneCalls: [
      { id: 'pc-1', who: 'Ofis Sekreterliği', time: '18:45', duration: '01:12', direction: 'Gelen' },
      { id: 'pc-2', who: 'Kayıtsız Numara', time: '02:13', duration: '00:44', direction: 'Giden', note: 'Liman Kulesi baz istasyonu üzerinden' },
      { id: 'pc-3', who: 'Kayıtsız Numara', time: '02:21', duration: '—', direction: 'Cevapsız' },
    ],
    phoneBankNote: {
      iban: 'TR41 0006 **** **** **88 12',
      amount: '480.000,00 TL',
      date: '26 Aralık 2026 · 02:19',
      refCode: '7492',
      recipient: 'K-Yatırım Ara Hesap',
    },
    pinTarget: '7492',
    pinClue: 'İpucu: Banka Dekontundaki "Transfer Referans Kodu" veya telefondaki Çöp Kutusu’ndan kurtarılan silinmiş mesaja bak.',
    closingVerdict:
      'Baz istasyonu, silinmiş mesaj ve 480.000 TL dekontu ile Selim Karahan’ın yalanı çürütüldü. Kilitli çanta kurtarıldı.',
  },
];

// Pools to deterministically craft cases 4..50 (total = 50 complete unique cases)
const HIST_TITLES = [
  'Sirkeci Postanesi', 'Tuna Telgrafı', 'Göztepe Hattı', 'Gece Vagonu',
  'Kıyı Kuryesi', 'İstasyon Mührü', 'Kuzey Telgrafı', 'Sisli Rıhtım',
  'Eski Fener', 'Tersane Nöbeti', 'Boğaz Mesajı', 'Balkan Şifresi',
  'Kışla Defteri', 'Demiryolu Kodu', 'Arşiv Zarfı', 'Liman Şifresi',
];

const HIST_SUSPECTS = [
  ['Yüzbaşı Ferit', 'Haberleşme Subayı'],
  ['Katip Mahmut', 'Telgraf Memuru'],
  ['Mülazım Orhan', 'Rıhtım Gözcüsü'],
  ['Memur Rıza', 'Postane Şefi'],
  ['Çavuş Tahir', 'İstasyon Amiri'],
  ['Katip Cemal', 'Kayıt Yazmanı'],
];

const HIST_LOCATIONS = [
  'Sirkeci Garı', 'İzmir Kordon Hattı', 'Bursa Telgraf Merkezi', 'Trabzon İskelesi',
  'Samsun Rıhtımı', 'Edirne İstasyonu', 'Selanik Eski Hattı', 'Galata Postanesi',
];

const CAESAR_WORDS: Array<[string, string]> = [
  ['KÖPRÜ', 'Suyun iki yakasını bağlayan geçit (5 harf).'],
  ['SAHİL', 'Deniz kenarındaki buluşma hattı (5 harf).'],
  ['KULE', 'Yüksek gözetleme noktası (4 harf).'],
  ['DEPO', 'Malzemelerin saklandığı kapalı yer (4 harf).'],
  ['PERON', 'Trenin durduğu istasyon kenarı (5 harf).'],
  ['FENER', 'Karanlıkta yol gösteren ışık (5 harf).'],
  ['DOSYA', 'Gizli evrakların konduğu klasör (5 harf).'],
  ['ÇANTA', 'Evrakların taşındığı kapalı eşya (5 harf).'],
  ['GİRİŞ', 'Kapıdan içeri geçilen yer (5 harf).'],
  ['KUZEY', 'Pusulada üstteki ana yön (5 harf).'],
];

const MORSE_WORDS: Array<[string, string]> = [
  ['SON', 'Final emri: bitiş anlamında 3 harf.'],
  ['ODA', 'Gizli görüşmenin yapıldığı kapalı mekân (3 harf).'],
  ['KOD', 'Kısa şifre anahtarı (3 harf).'],
  ['GİZ', 'Saklı bilgi, sır (3 harf).'],
  ['YAZ', 'Kayıt düş anlamında 3 harf.'],
  ['DUR', 'Operasyonu beklet emri (3 harf).'],
  ['GİT', 'Ajanın çıkış emri (3 harf).'],
  ['BUL', 'Aranan nesneyi tespit et (3 harf).'],
];

const SYM_TITLES = [
  'Kırmızı Yelpaze', 'Saray Mühürü', 'Gece Maskesi', 'İpek Mendil',
  'Gümüş Yüzük', 'Çifte Zarf', 'Elçilik Notu', 'Balo İşareti',
  'Siyah Eldiven', 'Altın İğne', 'Gizli Eskiz', 'Mühürlü Ferman',
  'Kraliyet Şifresi', 'Sırlı Portre', 'Lamba Gölgesi', 'Balo Raporu',
];

const SYM_SUSPECTS = [
  ['Dük Katibi Sami', 'Balo Arşivcisi'],
  ['Elçi Kâtibi Halim', 'Yazışma Uzmanı'],
  ['Gözcü Leyla', 'Tercüman Ajan'],
  ['Kurye Derviş', 'Saray Ulağı'],
  ['Hekim Ragıp', 'Gizli Müşavir'],
];

const SYM_LOCATIONS = [
  'Topkapı Dış Avlu', 'Viyana Elçiliği', 'Venedik Balo Salonu',
  'Beyoğlu Konağı', 'Paris Yazışma Odası', 'Edirne Saray Köşkü',
];

const MOD_TITLES = [
  'Kayıp Sim Kart', 'Gece Transferi', 'Sinyal Gölgesi', 'Sahte Konum',
  'Şifreli Dekont', 'Klonlanmış Hat', 'Otopark Kamerası', 'Sessiz Çağrı',
  'Gizli Klasör', 'Çöp Kutusu İzi', 'Gece Sinyali', 'Dijital Ayak İzi',
  'Anonim Havale', 'Kule Verisi', 'Kilitli Arşiv',
];

const MOD_SUSPECTS = [
  ['Emre Yılmaz', 'Finans Müdürü'],
  ['Derya Kaya', 'Lojistik Koordinatörü'],
  ['Burak Demir', 'Ağ Güvenlik Uzmanı'],
  ['Merve Aydın', 'Dış İlişkiler Uzmanı'],
  ['Hakan Şahin', 'Proje Yöneticisi'],
  ['Caner Aksoy', 'Kurye Şefi'],
];

const MOD_LOCATIONS = [
  'Taksim Baz Kulesi', 'Kadıköy İskele Otoparkı', 'Levent Plaza -3',
  'Atatürk Bulvarı Kulesi', 'Mersin Liman Kapısı', 'Alsancak Rıhtım İstasyonu',
  'Ulus Merkez Şubesi', 'Beşiktaş Sahil Anteni',
];

const MONTHS_TR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Eylül', 'Ekim', 'Kasım'];

function build1917Case(num: number, seq: number): ArchiveCase {
  const id = `vaka-${num}`;
  const year = 1914 + (seq % 9);
  const month = MONTHS_TR[seq % MONTHS_TR.length];
  const day = 4 + (seq * 2) % 20;
  const fakeDay = day + 2;
  const hh = 21 + (seq % 3);
  const mm = String(10 + (seq * 7) % 40).padStart(2, '0');
  const [suspectName, suspectRole] = HIST_SUSPECTS[seq % HIST_SUSPECTS.length];
  const location = HIST_LOCATIONS[(seq * 3) % HIST_LOCATIONS.length];
  const title = HIST_TITLES[seq % HIST_TITLES.length];
  const [caesarPlain, caesarCue] = CAESAR_WORDS[seq % CAESAR_WORDS.length];
  const caesarShift = 2 + (seq % 7);
  const [morseWord, morseCue] = MORSE_WORDS[(seq * 3) % MORSE_WORDS.length];

  const docTel = `${id}-tel`;
  const docLet = `${id}-let`;
  const docLog = `${id}-log`;
  const docNote = `${id}-note`;

  return {
    id,
    numberLabel: `VAKA ${String(num).padStart(2, '0')}`,
    eraLabel: `${year} · Eski Dönem`,
    era: '1917',
    title,
    subtitle: `${location} hattında şifreli telgraf ve tarih çelişkisi`,
    suspectName,
    suspectRole,
    location,
    briefing: `${year} ${month} ayında ${location} üzerinden gizli bir telgraf sızdı. Mektup tarihi ile telgraf kaydı çelişiyor.`,
    docs: [
      {
        id: docTel,
        code: `TEL-${num}`,
        title: 'Gece Telgraf Kaydı',
        timestamp: `${day} ${month} ${year} · ${hh}:${mm}`,
        summary: 'Mors hattından geçen orijinal kayıt.',
        content: `İstasyon memuru notu: "${day} ${month} saat ${hh}:${mm}’de şifreli kelime karşı kıyıya geçildi."`,
        tag: 'Kayıt',
        art: 'telegram',
      },
      {
        id: docLet,
        code: `MEK-${num}`,
        title: 'Mühürlü Mektup',
        timestamp: `${fakeDay} ${month} ${year} · 09:15`,
        summary: 'Şüphelinin ileri tarihli beyanı.',
        content: `“Bilgiyi ${day} ${month}’ta değil, ${fakeDay - 1} ${month} akşamı öğrendim.” — Tarih telgraftan iki gün sonrası.`,
        tag: 'Mektup',
        art: 'letter',
      },
      {
        id: docLog,
        code: `NÖB-${num}`,
        title: 'Nöbet Defteri',
        timestamp: `${day} ${month} ${year} · ${hh}:${String((Number(mm) + 12) % 59).padStart(2, '0')}`,
        summary: 'Islak imzalı kapı çıkış kaydı.',
        content: `Nöbetçi beyanı: “${suspectName}, ${day} ${month} gecesi telgraf odasından hızla çıktı.”`,
        tag: 'Belge',
      },
      {
        id: docNote,
        code: `ANA-${num}`,
        title: 'Şifre Pusulası',
        timestamp: `${day} ${month} ${year}`,
        summary: 'Çekmecede bulunan anahtar kâğıdı.',
        content: `“Sezar çarkı +${caesarShift} kaydırılarak yazıldı. Çözmek için −${caesarShift} konumuna getir.”`,
        tag: 'Rapor',
      },
    ],
    boardCards: [
      { id: `${id}-p`, kind: 'Kişi', label: suspectName, detail: suspectRole, col: 0, row: 0 },
      { id: `${id}-t`, kind: 'Saat', label: `${day} ${month} ${hh}:${mm}`, detail: 'Telgraf zamanı', col: 1, row: 0 },
      { id: `${id}-l`, kind: 'Delil', label: 'Nöbet Defteri', detail: 'Gece çıkış imzası', col: 2, row: 0 },
      { id: `${id}-tel`, kind: 'Delil', label: 'Telgraf Kaydı', detail: 'Orijinal mesaj', col: 0, row: 1 },
      { id: `${id}-let`, kind: 'Delil', label: 'Mühürlü Mektup', detail: `${fakeDay} ${month} tarihli`, col: 2, row: 1 },
    ],
    boardRules: [
      { id: `${id}-r1`, from: `${id}-p`, to: `${id}-l`, note: `Nöbet defteri ${suspectName} ismini o gece doğruluyor.` },
      { id: `${id}-r2`, from: `${id}-t`, to: `${id}-tel`, note: `Telgraf tam ${day} ${month} ${hh}:${mm}’de çekildi.` },
      { id: `${id}-r3`, from: `${id}-tel`, to: `${id}-let`, note: `Mektubun ${fakeDay} ${month} tarihi telgrafla çelişiyor.` },
    ],
    interrogation: [
      { id: `${id}-q1`, speaker: 'Analist', text: `${day} ${month} gecesi telgraf kulübesinde miydiniz?` },
      {
        id: `${id}-q2`,
        speaker: 'Şüpheli',
        text: `Hayır, ${day} ${month} gecesi istasyona hiç adım atmadım.`,
        contradictionDocId: docLog,
        contradictionHint: 'Gece çıkış imzasını içeren nöbet defterini göster.',
        revealText: '…Kısa süreliğine uğradım ama hiçbir gizli kayıt açmadım!',
      },
      { id: `${id}-q3`, speaker: 'Analist', text: 'Mektubunuzdaki tarihle gece telgrafı nasıl uyuşmuyor?' },
      {
        id: `${id}-q4`,
        speaker: 'Şüpheli',
        text: `O tarihte çekilmiş hiçbir telgraf yok, bilgi bana ${fakeDay - 1} ${month}’ta ulaştı.`,
        contradictionDocId: docTel,
        contradictionHint: `${day} ${month} tarihli telgraf kaydını yüzüne vur.`,
        revealText: 'Doğru… Tarihi değiştirdim, mesajın aslı şifre odasında.',
      },
    ],
    cipherMode: 'caesar_morse',
    caesarPlain,
    caesarShift,
    caesarClue: `${caesarCue} Pusulaya göre −${caesarShift} kaydır.`,
    morseWord,
    morseClue: `${morseCue} Alttaki Mors kılavuzuna bakıp dinleyebilirsin.`,
    closingVerdict: `${suspectName} tarafından gönderilen ${year} tarihli şifreli telgraf çözüldü ve sızıntı durduruldu.`,
  };
}

function build1784Case(num: number, seq: number): ArchiveCase {
  const id = `vaka-${num}`;
  const year = 1752 + (seq * 3) % 45;
  const [suspectName, suspectRole] = SYM_SUSPECTS[seq % SYM_SUSPECTS.length];
  const location = SYM_LOCATIONS[(seq * 2) % SYM_LOCATIONS.length];
  const title = SYM_TITLES[seq % SYM_TITLES.length];

  const docFan = `${id}-fan`;
  const docSeal = `${id}-seal`;
  const docMole = `${id}-mole`;
  const docGlove = `${id}-glove`;

  const symbolItems: SymbolQuizItem[] = [
    {
      id: `${id}-sf`,
      art: 'fan',
      title: 'Sol Omuzda Açık Yelpaze',
      visualNote: 'Kırmızı yelpaze baloda açık biçimde tutuldu.',
      correctMeaning: 'Düşman içeride, derhal çık',
      choices: ['Düşman içeride, derhal çık', 'Sohbet güvenli', 'Buluşma haftaya kaldı'],
    },
    {
      id: `${id}-ss`,
      art: 'seal',
      title: 'Çatlak Balmumu Mühür',
      visualNote: 'Mühür kenarından açılıp yeniden kapatılmış.',
      correctMeaning: 'Zarf açıldı ve kopyalandı',
      choices: ['Zarf açıldı ve kopyalandı', 'Belge hiç açılmadı', 'Resmî tören mührü'],
    },
    {
      id: `${id}-sm`,
      art: 'mole',
      title: 'Sol Yanakta Siyah Ben',
      visualNote: 'Çizimde elmacık kemiği üzerinde yapay işaret var.',
      correctMeaning: 'Teslimatı gece yarısı yap',
      choices: ['Teslimatı gece yarısı yap', 'Belgeleri hemen yak', 'Sabahı bekle'],
    },
    {
      id: `${id}-sg`,
      art: 'glove',
      title: 'Eldiven Üzerinde Yüzük',
      visualNote: 'Sağ elde siyah eldiven ve belirgin altın yüzük.',
      correctMeaning: 'Kurye yola çıkmaya hazır',
      choices: ['Kurye yola çıkmaya hazır', 'Ödeme iptal edildi', 'İzleme sona erdi'],
    },
  ];

  return {
    id,
    numberLabel: `VAKA ${String(num).padStart(2, '0')}`,
    eraLabel: `${year} · 18. Yüzyıl`,
    era: '1784',
    title,
    subtitle: `${location} balosunda sembolik işaret ağı`,
    suspectName,
    suspectRole,
    location,
    briefing: `${year} yılında ${location} içindeki ajanlar yazılı mesaj yerine yelpaze, mühür, ben ve eldiven işaretleri kullandı.`,
    docs: [
      {
        id: docFan,
        code: `ÇİZ-${num}A`,
        title: 'Balo Gözlem Eskizi',
        timestamp: `${year} · 21:35`,
        summary: 'Sol omuzda açık kırmızı yelpaze.',
        content: 'El kitabı: “Sol omuzda açık kırmızı yelpaze = Düşman içeride, derhal çık!”',
        tag: 'Çizim',
        art: 'fan',
      },
      {
        id: docSeal,
        code: `MÜH-${num}B`,
        title: 'Mühür İnceleme Raporu',
        timestamp: `${year} · 22:00`,
        summary: 'Yeniden ısıtılmış çatlak balmumu.',
        content: 'Uzman raporu: “Çatlak mühür, zarfın açılıp kopyalandığını kanıtlar.”',
        tag: 'Rapor',
        art: 'seal',
      },
      {
        id: docMole,
        code: `ESK-${num}C`,
        title: 'Portre Eskizi',
        timestamp: `${year} · 22:15`,
        summary: 'Sol yanakta yapay siyah ben işareti.',
        content: 'İşaret sözlüğü: “Sol yanakta ben = Teslimatı gece yarısı yap.”',
        tag: 'Çizim',
        art: 'mole',
      },
      {
        id: docGlove,
        code: `NOT-${num}D`,
        title: 'Eldiven ve Yüzük Kaydı',
        timestamp: `${year} · 22:25`,
        summary: 'Eldiven üzerinde altın yüzük detayı.',
        content: 'Kayıt: “Sağ elde eldiven üstü yüzük = Kurye yola çıkmaya hazır.”',
        tag: 'Belge',
        art: 'glove',
      },
    ],
    boardCards: [
      { id: `${id}-p`, kind: 'Kişi', label: suspectName, detail: suspectRole, col: 0, row: 0 },
      { id: `${id}-t`, kind: 'Saat', label: '21:35 Balo', detail: 'İşaret saati', col: 1, row: 0 },
      { id: `${id}-f`, kind: 'Delil', label: 'Açık Yelpaze', detail: 'Tehlike sinyali', col: 2, row: 0 },
      { id: `${id}-s`, kind: 'Delil', label: 'Çatlak Mühür', detail: 'Zarf kopyalanmış', col: 0, row: 1 },
      { id: `${id}-g`, kind: 'Delil', label: 'Siyah Eldiven', detail: 'Kurye hazır', col: 2, row: 1 },
    ],
    boardRules: [
      { id: `${id}-r1`, from: `${id}-p`, to: `${id}-f`, note: `${suspectName} baloda yelpaze sinyalini verdi.` },
      { id: `${id}-r2`, from: `${id}-t`, to: `${id}-f`, note: 'Tehlike işareti tam 21:35’te kaydedildi.' },
      { id: `${id}-r3`, from: `${id}-s`, to: `${id}-g`, note: 'Kopyalanan zarf hazır bekleyen kuryeye gidecekti.' },
    ],
    interrogation: [
      { id: `${id}-q1`, speaker: 'Analist', text: 'Salonda misafirlere gizli bir işaret verdiniz mi?' },
      {
        id: `${id}-q2`,
        speaker: 'Şüpheli',
        text: 'Yelpazemi tüm gece kapalı tuttum, hiçbir işaret vermedim.',
        contradictionDocId: docFan,
        contradictionHint: 'Yelpazenin açık konumunu gösteren çizimi seç.',
        revealText: '…Evet, kırmızı yelpazeyi sol omuzumda açtığım doğru.',
      },
      { id: `${id}-q3`, speaker: 'Analist', text: 'Mühürlü evrak güvenle saklandı mı?' },
      {
        id: `${id}-q4`,
        speaker: 'Şüpheli',
        text: 'Balmumu mühür kusursuzdu, zarf açılamazdı.',
        contradictionDocId: docSeal,
        contradictionHint: 'Mühür inceleme raporunu göster.',
        revealText: 'Çatlağı görmüşsünüz… Kurye hâlâ bahçede bekliyor.',
      },
    ],
    cipherMode: 'symbols',
    symbolItems,
    closingVerdict: `${year} balosundaki sembolik mesaj zinciri çözüldü ve ${suspectName} itiraf etti.`,
  };
}

function buildModernCase(num: number, seq: number): ArchiveCase {
  const id = `vaka-${num}`;
  const year = 2024 + (seq % 3);
  const month = MONTHS_TR[(seq * 2) % MONTHS_TR.length];
  const day = 3 + (seq * 3) % 24;
  const min = String(10 + (seq * 9) % 45).padStart(2, '0');
  const parkMin = String(Math.max(1, Number(min) - 6)).padStart(2, '0');
  const bankMin = String(Math.min(59, Number(min) + 5)).padStart(2, '0');
  const amountNum = 180 + (seq * 45) % 620;
  const amountStr = `${amountNum}.000,00 TL`;
  const pin = String(1000 + ((num * 733 + seq * 197) % 8900));
  const [suspectName, suspectRole] = MOD_SUSPECTS[seq % MOD_SUSPECTS.length];
  const location = MOD_LOCATIONS[(seq * 3) % MOD_LOCATIONS.length];
  const title = MOD_TITLES[seq % MOD_TITLES.length];

  const docBts = `${id}-bts`;
  const docPark = `${id}-park`;
  const docBank = `${id}-bank`;
  const docDel = `${id}-del`;

  return {
    id,
    numberLabel: `VAKA ${String(num).padStart(2, '0')}`,
    eraLabel: `${year} · Modern`,
    era: 'modern',
    title,
    subtitle: 'Ele geçirilen telefon, banka dekontu ve baz istasyonu',
    suspectName,
    suspectRole,
    location,
    briefing: `${suspectName} gece evde olduğunu savunuyor. ${location} baz istasyonu verisi ve ele geçirilen telefon bu ifadeyi sınamanı bekliyor.`,
    docs: [
      {
        id: docBts,
        code: `BAZ-${num}`,
        title: 'Baz İstasyonu Kaydı',
        timestamp: `${day} ${month} ${year} · 02:${min}`,
        summary: `Telefon sinyali ${location} hücresinde.`,
        content: `Operatör verisi: “Hat tam 02:${min}’de evden uzak ${location} kulesinden aktif veri gönderdi.”`,
        tag: 'Kayıt',
        art: 'tower',
      },
      {
        id: docPark,
        code: `OTO-${num}`,
        title: 'Otopark Giriş Fişi',
        timestamp: `${day} ${month} ${year} · 02:${parkMin}`,
        summary: 'Plaka tanıma sistemi gece girişi.',
        content: `Araç plakası doğrulandı. Giriş: 02:${parkMin}. Ödeme şüphelinin kartından yapıldı.`,
        tag: 'Belge',
        art: 'receipt',
      },
      {
        id: docBank,
        code: `DEK-${num}`,
        title: 'Banka Transfer Dekontu',
        timestamp: `${day} ${month} ${year} · 02:${bankMin}`,
        summary: `${amountStr} şüpheli transfer.`,
        content: `Gönderen: ${suspectName} · Tutar: ${amountStr} · Transfer Ref / Telefon PIN: ${pin}`,
        tag: 'Dekont',
        art: 'receipt',
      },
      {
        id: docDel,
        code: `SMS-${num}`,
        title: 'Silinmiş Mesaj',
        timestamp: `${day} ${month} ${year} · 02:${min}`,
        summary: 'Telefon çöp kutusundan kurtarıldı.',
        content: `Kurtarılan SMS: “Teslimat hazır. Kilit PIN ve ref kodu aynı: ${pin}. Bunu hemen sil.”`,
        tag: 'Kayıt',
      },
    ],
    boardCards: [
      { id: `${id}-p`, kind: 'Kişi', label: suspectName, detail: suspectRole, col: 0, row: 0 },
      { id: `${id}-t`, kind: 'Saat', label: `02:${min} Sinyali`, detail: 'Gece telefon verisi', col: 1, row: 0 },
      { id: `${id}-b`, kind: 'Delil', label: 'Baz İstasyonu', detail: location, col: 2, row: 0 },
      { id: `${id}-pk`, kind: 'Delil', label: 'Otopark Fişi', detail: `02:${parkMin} giriş`, col: 0, row: 1 },
      { id: `${id}-bk`, kind: 'Delil', label: 'Banka Dekontu', detail: `${amountNum}.000 TL`, col: 2, row: 1 },
    ],
    boardRules: [
      { id: `${id}-r1`, from: `${id}-p`, to: `${id}-t`, note: `${suspectName} hattı gece 02:${min}’de aktifti.` },
      { id: `${id}-r2`, from: `${id}-t`, to: `${id}-b`, note: `Sinyal evden değil, ${location} kulesinden geldi.` },
      { id: `${id}-r3`, from: `${id}-pk`, to: `${id}-bk`, note: `Otopark girişinden hemen sonra ${amountNum}.000 TL yollandı.` },
    ],
    interrogation: [
      { id: `${id}-q1`, speaker: 'Analist', text: `Gece 02:${min} civarında neredeydiniz?` },
      {
        id: `${id}-q2`,
        speaker: 'Şüpheli',
        text: 'Sabaha kadar evde uyudum, telefonum yanımdan ayrılmadı.',
        contradictionDocId: docBts,
        contradictionHint: 'Baz istasyonu kaydını göster.',
        revealText: `…Pekâlâ, ${location} yakınına uğradım ama kimseye para atmadım!`,
      },
      { id: `${id}-q3`, speaker: 'Analist', text: `02:${bankMin}’deki ${amountStr} transferi nasıl açıklıyorsunuz?` },
      {
        id: `${id}-q4`,
        speaker: 'Şüpheli',
        text: 'Hiçbir transfer yapmadım, hesap hareketlerim temiz.',
        contradictionDocId: docBank,
        contradictionHint: 'Banka dekontunu yüzüne vur.',
        revealText: `Anladım… Kilit PIN kodu dekonttaki numara (${pin}). Dosyayı kapatabilirsiniz.`,
      },
    ],
    cipherMode: 'pin_trace',
    phoneMessages: [
      { id: `${id}-m1`, sender: 'İş Grubu', time: '20:30', text: 'Sabah toplantısı saat 09:30’da.' },
      { id: `${id}-m2`, sender: 'Kayıtsız Numara', time: `01:${parkMin}`, text: `${location} yakınında bekle.` },
      {
        id: `${id}-m3`,
        sender: 'Kayıtsız Numara',
        time: `02:${min}`,
        text: `Teslimat tamam. PIN ve ref kodu aynı: ${pin}. Bu mesajı sil.`,
        deleted: true,
        revealsEvidenceId: docDel,
      },
    ],
    phoneCalls: [
      { id: `${id}-c1`, who: 'Kayıtsız Numara', time: `02:${parkMin}`, duration: '00:52', direction: 'Giden', note: location },
      { id: `${id}-c2`, who: 'Kayıtsız Numara', time: `02:${bankMin}`, duration: '—', direction: 'Cevapsız' },
    ],
    phoneBankNote: {
      iban: `TR${20 + (num % 70)} 0006 **** **** **${10 + (num % 85)}`,
      amount: amountStr,
      date: `${day} ${month} ${year} · 02:${bankMin}`,
      refCode: pin,
      recipient: 'Kayıtsız Ara Hesap',
    },
    pinTarget: pin,
    pinClue: 'İpucu: Banka Dekontundaki "Transfer Ref / PIN" koduna veya telefondaki Çöp Kutusu’ndan kurtarılan SMS’e bak.',
    closingVerdict: `${location} baz istasyonu ve ${pin} kodlu transfer doğrulandı. ${suspectName} gözaltına alındı.`,
  };
}

// Build complete 50-case archive (3 flagship + 47 generated cases rotating all 3 eras)
const GENERATED_CASES: ArchiveCase[] = Array.from({ length: 47 }, (_, i) => {
  const num = i + 4;
  const mod = i % 3;
  const seq = Math.floor(i / 3) + 1;
  if (mod === 0) return build1917Case(num, seq);
  if (mod === 1) return build1784Case(num, seq);
  return buildModernCase(num, seq);
});

export const ARCHIVE_CASES: ArchiveCase[] = [...FLAGSHIP_CASES, ...GENERATED_CASES];
