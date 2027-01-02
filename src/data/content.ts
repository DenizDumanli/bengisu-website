/**
 * TEK MERKEZİ İÇERİK DOSYASI
 * ==========================
 * Sitedeki tüm okunabilir metinler burada tutulur: sayfa başlıkları,
 * açıklamalar, buton yazıları, etiketler, menü, iletişim bilgileri, büro
 * kimliği, özgeçmiş listeleri ve faaliyet alanları.
 *
 * Metin değiştirmek için sayfalara veya bileşenlere dokunmanız gerekmez;
 * yalnızca bu dosyayı düzenleyin.
 *
 * Düzenleme notları
 * -----------------
 * - `identity` / `contact`: büro kimliği ve iletişim bilgileri. Bundan türeyen
 *   büyük harfli yazımlar (üst menü flaması, mühür halkası, JSON-LD) otomatik
 *   oluşturulur; ayrıca yazmanıza gerek yoktur.
 * - `nav`: üst ve alt menü. `href` değerlerinde sondaki eğik çizgi korunmalıdır.
 * - `ui`: her sayfada tekrar eden ortak yazılar (butonlar, aria etiketleri, notlar).
 * - `home` / `about` / `practiceAreas` / `contact` / `notFound`: sayfa sayfa metinler.
 *   İçindeki `id` alanları sayfa içi bağlantı çapalarıdır; birini değiştirirseniz
 *   o çapaya verilen bağlantıları da güncelleyin.
 * - `cv`: özgeçmiş verileri. `bio` anahtarları, hangi paragrafın nerede
 *   görüneceğini belirtmek için kullanılır.
 * - `practiceAreas.areas[].slug`: faaliyet alanı çapasıdır; değiştirmeyin.
 *
 * Tüm ağaç `as const` ile dondurulduğu için yazım hataları `npm.cmd run check`
 * ile yakalanır.
 */

const LOCALE = 'tr' as const;

const NAME = 'Bengisu Arslan';
const FULL_NAME = 'Av. Bengisu Arslan';
const ROLE = 'Avukat';
const NAV_ROLE_LABEL = 'Hukuk ve Danışmanlık';
const OFFICE = 'Hukuk Bürosu';
const CITY = 'Ankara';
const LOCATION = 'Ankara, Türkiye';
const TAGLINE = 'Mevzuata uygunluk, yasal risk analizi ve uyuşmazlık çözümü.';
const STARTED = 'Ocak 2024’ten beri';
const FOUNDED = 2024;

const PHONE = '+90 542 494 55 41';
const PHONE_HREF = '+905424945541';
const EMAIL = 'av.bengisuarslan@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/bengisu-arslan-09b933199';
const LINKEDIN_LABEL = 'linkedin.com/in/bengisu-arslan-09b933199';

const SITE_TITLE = `Avukat ${NAME} | Ankara`;
const SITE_DESCRIPTION =
  'Avukat Bengisu Arslan, Ankara’da dava takibi, hukuki danışmanlık, sözleşme yönetimi ve uyuşmazlık çözümü alanlarında çalışır. Mesleki yaklaşımı ve iletişim bilgileri.';

const upper = (value: string) => value.toLocaleUpperCase('tr-TR');

export const CONTENT = {
  locale: LOCALE,

  /* ------------------------------------------------------------------ *
   * BÜRO KİMLİĞİ
   * ------------------------------------------------------------------ */
  identity: {
    name: NAME,
    fullName: FULL_NAME,
    role: ROLE,
    office: OFFICE,
    tagline: TAGLINE,
    founded: FOUNDED,
    startedLabel: STARTED,
    /** Otomatik türetilen yazımlar — elle değiştirmeyin. */
    wordmark: upper(NAME),
    roleLabel: upper(NAV_ROLE_LABEL),
    officeLabel: upper(OFFICE),
    /** Mühür halkasında dönen yazı. */
    sealRing: `${[ROLE, NAME, OFFICE, CITY].map(upper).join(' · ')} ·`,
    /** Dekoratif logo görselinin alternatif metni. */
    sealAlt: `${NAME} — avukatlık monogramı`,
    /**
     * Logo bağlantısının erişilebilir adı. WCAG 2.5.3 (Label in Name) için
     * görünen yazımı (wordmark + rol) birebir içerir; ardından "ana sayfa"
     * ipucu eklenir.
     */
    homeLabel: `${upper(NAME)} ${upper(NAV_ROLE_LABEL)} — ana sayfa`,
  },

  /* ------------------------------------------------------------------ *
   * İLETİŞİM
   * ------------------------------------------------------------------ */
  contact: {
    phone: PHONE,
    phoneHref: PHONE_HREF,
    email: EMAIL,
    linkedin: LINKEDIN,
    linkedinLabel: LINKEDIN_LABEL,
    city: CITY,
    location: LOCATION,
    address: 'Kızılırmak Mah. 1443 Cad. No: 25 B İç Kapı No: 8\nÇankaya/ Ankara',
    country: 'Türkiye',
    countryCode: 'TR',
  },

  /* ------------------------------------------------------------------ *
   * ARAMA MOTORU / SOSYAL MEDYA
   * ------------------------------------------------------------------ */
  seo: {
    /** Ana sayfa başlığı (tarayıcı sekmesi + paylaşım kartı). */
    siteTitle: SITE_TITLE,
    siteDescription: SITE_DESCRIPTION,
    /** Yapılandırılmış veride (JSON-LD) görünen büro adı. */
    schemaName: `${NAME} — ${OFFICE}`,
    schemaLanguages: ['tr', 'en'],
    ogType: 'website',
    ogLocale: 'tr_TR',
    twitterCard: 'summary_large_image',
    ogImageAlt: 'Av. Bengisu Arslan — Ankara’da serbest avukat, hukuk bürosu.',
    robotsNoindex: 'noindex, nofollow',
  },

  /* ------------------------------------------------------------------ *
   * MENÜ
   * ------------------------------------------------------------------ */
  nav: [
    { label: 'Ana Sayfa', href: '/' },
    { label: 'Hakkımda', href: '/hakkimda/' },
    { label: 'Faaliyet Alanları', href: '/faaliyet-alanlari/' },
    { label: 'İletişim', href: '/iletisim/' },
  ],

  /* ------------------------------------------------------------------ *
   * ORTAK ARAYÜZ YAZILARI
   * ------------------------------------------------------------------ */
  ui: {
    skipToContent: 'İçeriğe geç',
    menuOpen: 'Menüyü aç',
    menuClose: 'Menüyü kapat',
    buttons: {
      appointment: 'Randevu Talebi',
      practiceAreas: 'Faaliyet Alanları',
      about: 'Hakkımda',
      contact: 'İletişim',
      home: 'Ana Sayfa',
    },
    aria: {
      mainNav: 'Ana menü',
      mobileNav: 'Mobil menü',
      footerNav: 'Alt menü',
    },
    labels: {
      education: 'Eğitim',
      experience: 'Deneyim',
      internship: 'Staj',
      allResume: 'Tüm özgeçmiş',
      menuHeading: 'Menü',
      contactHeading: 'İletişim',
      linkedinLink: 'LinkedIn',
      details: 'Detaylı bilgi',
    },
    notes: {
      practice:
        'Faaliyet alanları, büro tarafından yürütülen çalışmaların kapsamını tanımlar; her uyuşmazlık kendi koşulları içinde değerlendirilir. Bu sayfadaki bilgiler tanıtım amaçlıdır ve hukuki mütalaa niteliği taşımaz.',
      confidentiality:
        'Paylaşacağınız bilgiler, avukat–müvekkil ilişkisi kurulmadan önce de gizlilik içinde değerlendirilir. Ancak iletilen bir mesaj tek başına vekâlet ilişkisi doğurmaz.',
      footerDisclaimer:
        'Bu site tanıtım ve bilgilendirme amaçlıdır; hukuki mütalaa niteliği taşımaz.',
      license: 'Tüm hakları saklıdır.',
    },
  },

  /* ------------------------------------------------------------------ *
   * ÖZGEÇMİŞ VERİLERİ
   * ------------------------------------------------------------------ */
  cv: {
    /** Biyografi paragrafları. `home`/`about` bölümleri bu anahtarlara atıf yapar. */
    bio: {
      opening:
        'Bengisu Arslan, Ocak 2024’ten bu yana Ankara’da serbest avukat olarak çalışmaktadır. Dava takibinin yanı sıra sözleşmelerin hazırlanması, müzakeresi ve uygulanması aşamalarında hukuki danışmanlık sunmaktadır.',
      practice:
        'Arslan, sözleşme incelemelerinde tarafların yükümlülükleri, fesih koşulları ve sözleşmenin ihlalinden doğabilecek sorumluluk üzerinde durur. Uyuşmazlıklarda ise taleplerin hukuki dayanağını, mevcut delilleri ve başvuru sürelerini değerlendirir.',
      graduation:
        'Liseyi birincilikle bitirdikten sonra Kırıkkale Üniversitesi Hukuk Fakültesinden 2022 yılında mezun olan Arslan, hukuk eğitimi sırasında Türkiye Büyük Millet Meclisinde ve Anayasa Mahkemesinde staj yaptı. Bu dönemde yasama çalışmalarını ve bireysel başvuruların incelenme sürecini takip etti.',
      academic:
        'Üniversite yıllarında Hukuki Bakış Topluluğunun kurucu başkanlığını üstlendi. 2021–2024 yılları arasında Genç Hukukçular Derneğinin yönetim kurulunda yer aldı.',
      boardRoles:
        'Arslan, 2026–2028 döneminde Ankara Barosu Genç Avukatlar Kurulunda yürütme kurulu üyesi, Yozgatlı Hukukçular Derneğinde ise kurucu yönetim kurulu üyesi olarak görev yapmaktadır.',
    },

    education: [
      {
        degree: 'Siyaset Bilimi ve Kamu Yönetimi',
        school: 'İstanbul Üniversitesi Açıköğretim Fakültesi',
        period: '2023 — Halen',
        note: 'Hukuki bilgiyi idari yönetim perspektifiyle güçlendirme',
      },
      {
        degree: 'Hukuk Fakültesi',
        school: 'Kırıkkale Üniversitesi',
        period: '2018 — 2022',
        note: '',
      },
      {
        degree: 'Lise',
        school: 'Tuzluçayır Anadolu Lisesi',
        period: '2018',
        note: 'Okul birinciliği ile mezuniyet',
      },
    ],

    experience: [
      {
        role: 'Avukat',
        org: 'Serbest Avukatlık — Ankara',
        period: 'Ocak 2024 — Halen',
        items: [
          'Dava takibi ve yargılama süreçlerinin yürütülmesi',
          'Hukuki danışmanlık ve mevzuat değişikliklerinin takibi',
          'Dava dilekçelerinin ve hukuki metinlerin hazırlanması',
          'Uyuşmazlık çözümü ve müzakere süreçlerinin yönetimi',
          'Sözleşme yönetimi ve yasal risk analizleri ile olası ihtilafların önlenmesi',
        ],
      },
    ],

    internships: [
      {
        org: 'Türkiye Büyük Millet Meclisi',
        period: 'Temmuz 2022',
        items: [
          'Yasama süreçlerinin takibi ve kamu hukuku uygulamalarının incelenmesi',
          'Kurumsal işleyiş protokolleri ve bürokratik yazışma usulleri üzerine deneyim',
        ],
      },
      {
        org: 'T.C. Anayasa Mahkemesi',
        period: 'Şubat 2022',
        items: [
          'Bireysel başvuru dosyalarının ve hukuki metinlerin mevzuat yönünden tetkiki',
          'Hukuki araştırma, raporlama ve üst kurula sunulacak değerlendirme taslaklarının hazırlanması',
        ],
      },
    ],

    memberships: [
      {
        org: 'Ankara Barosu Genç Avukatlar Kurulu',
        role: 'Yürütme Kurulu Üyesi',
        period: '2026–2028',
      },
      {
        org: 'Yozgatlı Hukukçular Derneği',
        role: 'Kurucu Yönetim Kurulu Üyesi',
        period: '2026–2028',
      },
      { org: 'ELSA Ankara', role: 'Aktif Üye', period: 'Eylül 2019 — Halen' },
      {
        org: 'Genç Hukukçular Derneği',
        role: 'Yönetim Kurulu Üyesi',
        period: 'Mart 2021 — Nisan 2024',
      },
      {
        org: 'Hukuki Bakış Topluluğu',
        role: 'Topluluk Kurucu Başkanı',
        period: 'Nisan 2019 — Eylül 2022',
      },
    ],

    certifications: [
      { title: 'Kripto Para Düzenlemeleri ve THODEX Olayı', org: 'Hukuk Atölyesi Kulübü' },
      { title: 'Ülkemizde Para ve Kripto Para Eğitimi', org: 'Ankara Hukuk Parlamento Kulübü' },
      { title: 'Yapay Zekâya Giriş Eğitimi', org: 'TOBB × Global AI Hub' },
      {
        title: 'Bilişim Hukuku Semineri',
        org: 'Ankara Barosu — Hukuk Fakülteleri ile İletişim ve İşbirliği Kurulu',
      },
      { title: 'Gündemin Boyutu, Dijitalin Hukuku', org: 'Hukuk ve Etik Topluluğu' },
      { title: 'Uluslararası Tahkim Sempozyumu', org: 'Ankara Yıldırım Beyazıt Üniversitesi' },
      { title: 'Kadın Hakları Çalıştayı', org: 'Girişimci Hukukçular Derneği' },
    ],

    skills: [
      {
        title: 'Teknik & Mesleki Yetkinlikler',
        items: [
          'Duruşma ve müvekkil yönetimi',
          'Hukuki araştırma ve mevzuat analizi',
          'Dijital hukuk araçları — UYAP Avukat Portalı, E-İmza, mevzuat ve içtihat bankaları',
          'Hukuki yazım teknikleri',
        ],
      },
      {
        title: 'Kişisel & Sosyal Beceriler',
        items: [
          'Analitik muhakeme ve strateji geliştirme',
          'Zaman ve süre yönetimi',
          'Takım çalışmasına yatkınlık',
          'Etkili yazılı ve sözlü iletişim',
          'Microsoft Office programları',
        ],
      },
    ],

    languages: [
      { name: 'Türkçe', level: 'Ana dil' },
      { name: 'İngilizce', level: 'Mesleki yeterlilik' },
    ],
  },

  /* ------------------------------------------------------------------ *
   * ANA SAYFA
   * ------------------------------------------------------------------ */
  home: {
    seo: { title: SITE_TITLE, description: SITE_DESCRIPTION },
    hero: {
      /** Sayfanın sol kenarındaki dikey şerit. */
      rail: `${CITY} · ${OFFICE} · ${FOUNDED}`,
      /** Büyük isim: her satır ayrı maskelenir. */
      nameLines: ['BENGİSU', 'ARSLAN'],
      lead: 'Ankara’da avukatlık ve hukuki danışmanlık.',
      caption: STARTED,
    },
    intro: {
      id: 'tanitim',
      numeral: 'I',
      eyebrow: 'Hakkımda',
      statement: 'Avukat Bengisu Arslan',
      paragraphs: ['opening', 'boardRoles'],
    },
    practice: {
      id: 'alanlar',
      numeral: 'II',
      eyebrow: 'Faaliyet Alanları',
      title: 'Danışmanlık Ve Dava Takibi',
      lead: 'Av. Bengisu Arslan, özel hukuk ve kamu hukuku alanlarında danışmanlık sunar. Müvekkillerini müzakerelerde, idari başvurularda ve yargı mercileri önünde temsil eder.',
    },
    approach: {
      id: 'yaklasim',
      numeral: 'III',
      eyebrow: 'Yaklaşım',
      title: 'Hukuki Değerlendirme',
      principles: [
        {
          numeral: 'I',
          title: 'Hak Ve Yükümlülükler',
          text: 'Tarafların hak ve yükümlülükleri sözleşme hükümleri, ilgili mevzuat ve güncel yargı kararları çerçevesinde incelenir.',
        },
        {
          numeral: 'II',
          title: 'Deliller Ve Süreler',
          text: 'Sözleşmeler, yazışmalar ve ödeme kayıtları ispat açısından değerlendirilir. Başvuru ve itiraz süreleri belirlenir.',
        },
        {
          numeral: 'III',
          title: 'Usul Ve Maliyet',
          text: 'Müzakere, sulh ve dava seçenekleri süre, masraf ve sonucun uygulanabilirliği bakımından karşılaştırılır.',
        },
      ],
    },
    credentials: {
      id: 'deneyim',
      numeral: 'IV',
      eyebrow: 'Eğitim & Deneyim',
      title: 'Kamu Hukukundan Serbest Avukatlığa',
      /** Deneyim maddelerinden kaç tanesi ana sayfada gösterilsin. */
      highlightCount: 3,
    },
    cta: {
      eyebrow: 'İletişim',
      title: 'Görüşme Ve Randevu',
      text: 'Randevu taleplerinizi telefon veya e-posta yoluyla iletebilirsiniz.',
    },
  },

  /* ------------------------------------------------------------------ *
   * HAKKIMDA
   * ------------------------------------------------------------------ */
  about: {
    seo: {
      title: 'Hakkımda',
      description:
        'Avukat Bengisu Arslan’ın Ankara’daki avukatlık çalışmaları, hukuk eğitimi ve meslek kuruluşlarındaki görevleri.',
    },
    hero: {
      eyebrow: 'Avukat Bengisu Arslan',
      title: 'Hakkımda',
      lead: 'Avukat Bengisu Arslan, Ocak 2024’ten bu yana Ankara’da serbest avukatlık yapmaktadır. Çalışmaları sözleşmeler hukuku, hukuki danışmanlık ve uyuşmazlıkların çözümü üzerine yoğunlaşmaktadır.',
    },
    biography: {
      paragraphs: ['practice', 'graduation', 'academic', 'boardRoles'],
    },
    cta: {
      aria: 'İletişim çağrısı',
      title: 'Hukuki Bir Sorunuz İçin Görüşme Talep Edin.',
    },
  },

  /* ------------------------------------------------------------------ *
   * FAALİYET ALANLARI SAYFASI
   * ------------------------------------------------------------------ */
  practiceAreas: {
    seo: {
      title: 'Avukatlık Faaliyet Alanları',
      description:
        'Av. Bengisu Arslan’ın ceza, aile, miras, iş, ticaret ve diğer hukuk dallarındaki danışmanlık ve dava takibi faaliyetleri.',
    },
    hero: {
      numeral: 'II',
      eyebrow: 'Çalışma Alanları',
      title: 'Faaliyet Alanları',
      lead: 'Av. Bengisu Arslan’ın hukuki danışmanlık, dava takibi ve temsil faaliyetleri kapsamında ele aldığı başlıca konular.',
    },
    listAria: 'Faaliyet alanları listesi',
    cta: {
      aria: 'Görüşme çağrısı',
      eyebrow: 'İletişim',
      title: 'Hukuki Danışmanlık Ve Randevu',
      text: 'Görüşmeler randevu ile yapılır. İletişim sayfasından büroya ulaşabilirsiniz.',
    },
    /** `slug` sayfa içi bağlantı çapasıdır — değiştirmeyin. */
    areas: [
      {
        slug: 'ceza-hukuku',
        numeral: 'I',
        title: 'Ceza Hukuku',
        summary:
          'Soruşturma ve kovuşturma aşamalarında şüpheli ve sanıkların savunması ile mağdur ve suçtan zarar görenlerin temsili.',
        items: [
          'Suç duyurusu ve şikâyet dilekçeleri',
          'İfade ve sorgu işlemleri',
          'Tutuklama ve adli kontrol kararlarına itiraz',
          'İstinaf ve temyiz başvuruları',
        ],
      },
      {
        slug: 'aile-hukuku',
        numeral: 'II',
        title: 'Aile Hukuku',
        summary:
          'Boşanma, velayet ve nafaka süreçleri ile evlilik birliğinin sona ermesinden doğan mali uyuşmazlıklar.',
        items: [
          'Anlaşmalı boşanma protokolleri',
          'Çekişmeli boşanma davaları',
          'Velayet ve çocukla kişisel ilişki kurulması',
          'Nafaka ve mal rejiminin tasfiyesi',
        ],
      },
      {
        slug: 'miras-hukuku',
        numeral: 'III',
        title: 'Miras Hukuku',
        summary:
          'Mirasçıların haklarının belirlenmesi, terekenin paylaşılması ve miras bırakanın tasarruflarına ilişkin uyuşmazlıklar.',
        items: [
          'Mirasçılık belgesi ve terekenin tespiti',
          'Mirasın reddi',
          'Vasiyetnamenin iptali ve tenkis davaları',
          'Muris muvazaasına dayalı tapu iptali ve tescil',
        ],
      },
      {
        slug: 'sigorta-hukuku',
        numeral: 'IV',
        title: 'Sigorta Hukuku',
        summary:
          'Sigorta poliçesindeki teminatların kapsamı, hasar bedelinin hesabı ve sigorta şirketinin ödeme yükümlülüğüne ilişkin uyuşmazlıklar.',
        items: [
          'Poliçe istisnaları ve muafiyetler',
          'Hasar dosyaları ve eksper raporları',
          'Eksik ödeme ve tazminat taleplerinin reddi',
          'Sigorta Tahkim Komisyonuna başvurular',
        ],
      },
      {
        slug: 'kira-hukuku',
        numeral: 'V',
        title: 'Kira Hukuku',
        summary:
          'Konut ve işyeri kiralarında kira bedelinin belirlenmesi, sözleşmenin sona ermesi ve kiralananın tahliyesi.',
        items: [
          'Kira sözleşmelerinin düzenlenmesi',
          'Kira bedelinin tespiti ve uyarlanması',
          'Tahliye taahhüdü ve ihtiyaç nedeniyle tahliye',
          'Kira alacakları ve güvence bedelinin iadesi',
        ],
      },
      {
        slug: 'idare-hukuku',
        numeral: 'VI',
        title: 'İdare Hukuku',
        summary:
          'İdari işlemlerin iptali ve kamu idarelerinin işlem veya eylemlerinden doğan zararların giderilmesine yönelik başvuru ve davalar.',
        items: [
          'İdari başvurular ve itirazlar',
          'İptal davaları ve yürütmenin durdurulması talepleri',
          'Tam yargı davaları',
          'Kamu görevlilerinin atama ve disiplin işlemleri',
        ],
      },
      {
        slug: 'icra-ve-iflas-hukuku',
        numeral: 'VII',
        title: 'İcra Ve İflas Hukuku',
        summary:
          'Alacakların tahsili, borca yönelik itirazlar ve ödeme güçlüğünden kaynaklanan takip ve dava süreçleri.',
        items: [
          'İlamlı ve ilamsız icra takibi',
          'Ödeme emrine itiraz ve itirazın iptali davaları',
          'Haciz ve satış işlemleri',
          'İflas ve konkordato süreçleri',
        ],
      },
      {
        slug: 'is-hukuku',
        numeral: 'VIII',
        title: 'İş Hukuku',
        summary:
          'İş sözleşmesinin kurulması, çalışma koşulları ve iş ilişkisinin sona ermesinden doğan işçi ve işveren uyuşmazlıkları.',
        items: [
          'İş sözleşmeleri ve fesih bildirimleri',
          'Kıdem ve ihbar tazminatı',
          'Ücret, fazla çalışma ve yıllık izin alacakları',
          'Arabuluculuk görüşmeleri ve işe iade davaları',
        ],
      },
      {
        slug: 'gayrimenkul-hukuku',
        numeral: 'IX',
        title: 'Gayrimenkul Hukuku',
        summary:
          'Taşınmaz mülkiyeti, tapu kayıtları, paylı mülkiyet ve taşınmazların kullanımından kaynaklanan uyuşmazlıklar.',
        items: [
          'Tapu iptali ve tescil davaları',
          'Ortaklığın giderilmesi ve önalım hakkı',
          'El atmanın önlenmesi ve ecrimisil',
          'Kat mülkiyeti ve ortak alan uyuşmazlıkları',
        ],
      },
      {
        slug: 'ticaret-hukuku',
        numeral: 'X',
        title: 'Ticaret Hukuku',
        summary:
          'Şirketlerin kuruluş ve faaliyet süreçleri, ortaklar arasındaki ilişkiler ve ticari sözleşmelerden doğan alacaklar.',
        items: [
          'Şirket kuruluşu ve pay devri',
          'Genel kurul kararlarının iptali',
          'Ticari satış ve tedarik sözleşmeleri',
          'Çek ve senetlerden doğan uyuşmazlıklar',
        ],
      },
      {
        slug: 'bilisim-hukuku',
        numeral: 'XI',
        title: 'Bilişim Hukuku',
        summary:
          'Dijital platformlarda kişilik hakları, kişisel verilerin korunması ve elektronik işlemlerden kaynaklanan uyuşmazlıklar.',
        items: [
          'İnternet yayınlarına ilişkin başvurular',
          'Kişisel verilerin hukuka aykırı kullanımı',
          'Bilişim sistemlerine izinsiz erişim',
          'Elektronik sözleşmeler ve dijital deliller',
        ],
      },
      {
        slug: 'trafik-kazasi-hukuku',
        numeral: 'XII',
        title: 'Trafik Kazası Hukuku',
        summary:
          'Trafik kazalarında kusur ve sorumluluğun belirlenmesi ile araç hasarı, yaralanma veya ölüm nedeniyle doğan tazminat talepleri.',
        items: [
          'Kaza tespit tutanakları ve kusur raporları',
          'Araç değer kaybı ve onarım giderleri',
          'Araçtan mahrum kalma nedeniyle doğan zararlar',
          'Yaralanmalı ve ölümlü kazalarda tazminat',
        ],
      },
      {
        slug: 'vergi-hukuku',
        numeral: 'XIII',
        title: 'Vergi Hukuku',
        summary:
          'Vergi tarhiyatları, vergi cezaları ve kamu alacaklarının tahsiline ilişkin idari başvurular ve vergi davaları.',
        items: [
          'Vergi inceleme raporlarının değerlendirilmesi',
          'Vergi ve ceza ihbarnameleri',
          'Vergi hatalarının düzeltilmesi ve iade talepleri',
          'Ödeme emri ve e-haciz işlemleri',
        ],
      },
      {
        slug: 'tazminat-hukuku',
        numeral: 'XIV',
        title: 'Tazminat Hukuku',
        summary:
          'Haksız fiil veya sözleşmeye aykırılık nedeniyle doğan maddi zararların ve manevi tazminat taleplerinin değerlendirilmesi.',
        items: [
          'Sorumluluğun ve nedensellik bağının incelenmesi',
          'Kazanç kaybı ve çalışma gücü kaybı',
          'Destekten yoksun kalma tazminatı',
          'Kişilik haklarının ihlali nedeniyle manevi tazminat',
        ],
      },
      {
        slug: 'saglik-hukuku',
        numeral: 'XV',
        title: 'Sağlık Hukuku',
        summary:
          'Hasta hakları, tıbbi müdahaleler ve sağlık hizmetlerinin sunumundan doğan sorumluluğa ilişkin uyuşmazlıklar.',
        items: [
          'Aydınlatılmış onam ve hasta mahremiyeti',
          'Tıbbi kayıtların ve bilirkişi raporlarının incelenmesi',
          'Hatalı tıbbi uygulama iddiaları',
          'Sağlık kuruluşlarına yönelik başvuru ve tazminat talepleri',
        ],
      },
      {
        slug: 'tuketici-hukuku',
        numeral: 'XVI',
        title: 'Tüketici Hukuku',
        summary:
          'Tüketici sözleşmeleri, ayıplı mal ve hizmetler ile mesafeli satışlardan doğan uyuşmazlıklar.',
        items: [
          'Bedel iadesi, onarım ve değişim talepleri',
          'Cayma hakkı ve abonelik sözleşmeleri',
          'Tüketici hakem heyeti başvuruları',
          'Hakem heyeti kararlarına itiraz ve tüketici davaları',
        ],
      },
      {
        slug: 'yabancilar-hukuku',
        numeral: 'XVII',
        title: 'Yabancılar Hukuku',
        summary:
          'Yabancıların Türkiye’de ikamet ve çalışma koşulları, vatandaşlık başvuruları ve göç idaresi işlemlerine ilişkin hukuki süreçler.',
        items: [
          'İkamet izni başvuruları ve ret kararları',
          'Çalışma izni işlemleri',
          'Türk vatandaşlığı başvuruları',
          'Sınır dışı ve idari gözetim kararlarına karşı başvurular',
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ *
   * İLETİŞİM SAYFASI
   * ------------------------------------------------------------------ */
  contactPage: {
    seo: {
      title: 'İletişim Ve Randevu',
      description:
        'Ankara’daki hukuk büromuzla iletişime geçin: telefon, e-posta, LinkedIn ve randevu talebi.',
    },
    hero: {
      numeral: 'III',
      eyebrow: 'İletişim',
      title: 'İletişim',
      lead: 'Görüşmeler randevu ile yapılır. Randevu taleplerinizi telefon veya e-posta yoluyla iletebilirsiniz.',
    },
    channelsHeading: 'İletişim Kanalları',
    /** `id`, iletişim bilgisinin hangi alandan beslendiğini belirtir. */
    channels: [
      { id: 'phone', label: 'Telefon', note: null },
      { id: 'location', label: 'Adres', note: 'Görüşmeler randevu ile planlanır' },
      { id: 'email', label: 'E-posta', note: '24 saat içinde dönüş hedeflenir' },
      { id: 'linkedin', label: 'LinkedIn', note: LINKEDIN_LABEL },
    ],
    linkedinValue: 'Profil',
    hours: {
      title: 'Çalışma Saatleri',
      schedule: [
        { days: 'Pazartesi–Cuma', hours: '08.30–18.30' },
        { days: 'Cumartesi–Pazar', hours: 'Kapalı' },
      ],
    },
    details: {
      phone: 'Telefon',
      email: 'E-posta',
      location: 'Adres',
    },
    form: {
      id: 'form',
      eyebrow: 'Randevu Talebi',
      title: 'İletişim Formu',
      text: 'Randevu talebinizde görüşmenin konusunu ve size ulaşılabilecek iletişim bilgilerini belirtmeniz yeterlidir.',
      labels: {
        name: 'Ad Soyad',
        phone: 'Telefon',
        email: 'E-posta',
        subject: 'Konu',
        message: 'Mesajınız',
      },
      consent:
        'Paylaştığım bilgilerin yalnızca talebimin yanıtlanması amacıyla işlenmesine onay veriyorum.',
      submit: 'E-posta Taslağı Oluştur',
      hint: 'Form, e-posta uygulamanızda bir mesaj taslağı oluşturur.',
      status: 'E-posta uygulamanız açılıyor. Açılmazsa doğrudan e-posta gönderebilirsiniz.',
      /** Oluşturulan e-posta taslağının başlığı ve alan adları. */
      mailSubjectPrefix: 'Web sitesi talebi',
      mailFields: {
        name: 'Ad Soyad',
        phone: 'Telefon',
        email: 'E-posta',
      },
    },
  },

  /* ------------------------------------------------------------------ *
   * 404
   * ------------------------------------------------------------------ */
  notFound: {
    seo: { title: 'Sayfa Bulunamadı' },
    code: '404',
    title: 'Sayfa Bulunamadı',
    text: 'Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Aşağıdaki bağlantılardan devam edebilirsiniz.',
  },
} as const;
