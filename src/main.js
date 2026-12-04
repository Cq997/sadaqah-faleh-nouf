import './styles.css';

const SITE = {
  title: 'ذكرى خالدة',
  tagline: 'صدقة جارية • نورٌ لا ينطفئ',
  deceased: 'فالح محمد بن خاطر',
  spouse: 'نوف محمد الشهراني',
};

const DEFAULT_PRAYERS = [
  { name: 'الفجر', time: '05:00', icon: '☼' },
  { name: 'الظهر', time: '11:43', icon: '◌' },
  { name: 'العصر', time: '14:44', icon: '◒' },
  { name: 'المغرب', time: '17:04', icon: '◐' },
  { name: 'العشاء', time: '18:34', icon: '☾' },
];

const API_PRAYERS = [
  ['الفجر', 'Fajr', '☼'],
  ['الظهر', 'Dhuhr', '◌'],
  ['العصر', 'Asr', '◒'],
  ['المغرب', 'Maghrib', '◐'],
  ['العشاء', 'Isha', '☾'],
];

const ADHKAR = {
  morning: {
    label: 'أذكار الصباح',
    subtitle: 'من طلوع الفجر إلى ارتفاع النهار',
    items: [
      'آية الكرسي: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾.',
      'أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
      'اللهم بك أصبحنا وبك أمسينا، وبك نحيا وبك نموت وإليك النشور.',
      'رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا. (٣ مرات)',
      'اللهم إني أصبحت أُشهدك وأُشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمدًا عبدك ورسولك. (٤ مرات)',
      'اللهم ما أصبح بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.',
      'حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم. (٧ مرات)',
      'بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم. (٣ مرات)',
      'أعوذ بكلمات الله التامات من شر ما خلق. (٣ مرات)',
      'اللهم إني أسألك العفو والعافية في الدنيا والآخرة.',
      'يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.',
      'سبحان الله وبحمده. (١٠٠ مرة)',
      'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. (١٠٠ مرة)',
      'قراءة سورة الإخلاص وسورة الفلق وسورة الناس. (٣ مرات)',
      'سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت.',
    ],
  },
  evening: {
    label: 'أذكار المساء',
    subtitle: 'من بعد العصر إلى أول الليل',
    items: [
      'آية الكرسي: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾.',
      'أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
      'اللهم بك أمسينا وبك أصبحنا، وبك نحيا وبك نموت وإليك المصير.',
      'رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا. (٣ مرات)',
      'اللهم إني أمسيت أُشهدك وأُشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمدًا عبدك ورسولك. (٤ مرات)',
      'اللهم ما أمسى بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.',
      'حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم. (٧ مرات)',
      'بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم. (٣ مرات)',
      'أعوذ بكلمات الله التامات من شر ما خلق. (٣ مرات)',
      'اللهم إني أسألك العفو والعافية في الدنيا والآخرة.',
      'يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.',
      'سبحان الله وبحمده. (١٠٠ مرة)',
      'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. (١٠٠ مرة)',
      'قراءة سورة الإخلاص وسورة الفلق وسورة الناس. (٣ مرات)',
      'سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت.',
    ],
  },
  sleep: {
    label: 'أذكار النوم',
    subtitle: 'نختم يومنا بذكر الله',
    items: [
      'يجمع كفيه وينفث فيهما، ويقرأ سورة الإخلاص والفلق والناس، ثم يمسح بهما ما استطاع من جسده. (٣ مرات)',
      'قراءة آية الكرسي.',
      'قراءة آخر آيتين من سورة البقرة.',
      'باسمك اللهم أموت وأحيا.',
      'اللهم أسلمت نفسي إليك، ووجهت وجهي إليك، وفوضت أمري إليك، وألجأت ظهري إليك، رغبة ورهبة إليك، لا ملجأ ولا منجا منك إلا إليك، آمنت بكتابك الذي أنزلت وبنبيك الذي أرسلت.',
      'اللهم قني عذابك يوم تبعث عبادك. (٣ مرات)',
      'سبحان الله (٣٣ مرة)، والحمد لله (٣٣ مرة)، والله أكبر (٣٤ مرة).',
      'الحمد لله الذي أطعمنا وسقانا وكفانا وآوانا، فكم ممن لا كافي له ولا مؤوي.',
      'اللهم رب السماوات ورب الأرض ورب العرش العظيم، ربنا ورب كل شيء، فالق الحب والنوى، منزل التوراة والإنجيل والفرقان، أعوذ بك من شر كل شيء أنت آخذ بناصيته.',
      'أستغفر الله وأتوب إليه حتى يغلبني النوم.',
    ],
  },
};

const ROTATING_DHIKR = [
  'سبحان الله وبحمده',
  'سبحان الله العظيم',
  'لا إله إلا الله وحده لا شريك له',
  'الحمد لله رب العالمين',
  'الله أكبر كبيرًا',
  'أستغفر الله وأتوب إليه',
  'لا حول ولا قوة إلا بالله',
  'اللهم صل وسلم على نبينا محمد',
  'اللهم اجعل قبريهما روضةً من رياض الجنة',
];

let tasbeehCount = 0;
let activeDhikr = 'morning';
let prayerTimes = [...DEFAULT_PRAYERS];
let locationLabel = 'جارٍ تحديد موقعك';
let locationDetail = 'مواقيت حسب موقع الجهاز';
let prayerDateKey = '';

const arabicNumber = (value) => Number(value).toLocaleString('ar-SA');
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function prayerState() {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const parsed = prayerTimes.map((p) => {
    const [hours, minutes] = p.time.split(':').map(Number);
    return { ...p, minutes: hours * 60 + minutes };
  });
  let next = parsed.find((p) => p.minutes > currentMinutes);
  let tomorrow = false;
  if (!next) {
    next = parsed[0];
    tomorrow = true;
  }
  const nextDate = new Date(now);
  nextDate.setHours(Number(next.time.slice(0, 2)), Number(next.time.slice(3)), 0, 0);
  if (tomorrow) nextDate.setDate(nextDate.getDate() + 1);
  const seconds = Math.max(0, Math.floor((nextDate - now) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const current = parsed.reduce((acc, item) => item.minutes <= currentMinutes ? item : acc, null);
  return {
    parsed,
    next,
    current,
    remaining: `${arabicNumber(String(hours).padStart(2, '0'))}:${arabicNumber(String(minutes).padStart(2, '0'))}:${arabicNumber(String(secs).padStart(2, '0'))}`,
    remainingLabel: hours ? `بعد ${arabicNumber(hours)} ساعة و${arabicNumber(minutes)} دقيقة` : `بعد ${arabicNumber(minutes)} دقيقة`,
  };
}

function getDateKey(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function formatApiTime(value) {
  return String(value || '').split(' ')[0].slice(0, 5);
}

function fetchPrayerTimes(latitude, longitude) {
  const date = new Date();
  const dateParam = `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
  const url = `https://api.aladhan.com/v1/timings/${dateParam}?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&method=4&school=0`;
  return fetch(url).then((response) => {
    if (!response.ok) throw new Error('تعذر جلب مواقيت الصلاة');
    return response.json();
  }).then((payload) => {
    const timings = payload?.data?.timings;
    if (!timings) throw new Error('بيانات المواقيت غير متاحة');
    return API_PRAYERS.map(([name, key, icon]) => ({ name, time: formatApiTime(timings[key]), icon }));
  });
}

async function loadPrayerTimes() {
  const fallback = { latitude: 24.7136, longitude: 46.6753, label: 'الرياض (افتراضي)' };
  const applyTimes = (times, label, detail) => {
    if (!times?.every((item) => /^\d{2}:\d{2}$/.test(item.time))) throw new Error('بيانات غير صالحة');
    prayerTimes = times;
    locationLabel = label;
    locationDetail = detail;
    prayerDateKey = getDateKey();
    render();
  };

  const useFallback = async (detail) => {
    try { applyTimes(await fetchPrayerTimes(fallback.latitude, fallback.longitude), fallback.label, detail); } catch { /* تبقى مواقيت العرض الأساسية */ }
  };

  if (!navigator.geolocation) {
    await useFallback('فعّل الموقع لمواقيت أدق');
    return;
  }

  navigator.geolocation.getCurrentPosition(async ({ coords }) => {
    try {
      applyTimes(await fetchPrayerTimes(coords.latitude, coords.longitude), 'موقعك الحالي', 'حسب إحداثيات جهازك');
    } catch {
      await useFallback('تعذر الوصول للموقع');
    }
  }, async () => {
    await useFallback('اسمح بالموقع لمواقيت أدق');
  }, { enableHighAccuracy: true, timeout: 9000, maximumAge: 300000 });
}

function prayerCards(state) {
  return state.parsed.map((prayer) => `
    <div class="prayer-row ${state.next.name === prayer.name ? 'is-next' : ''}">
      <div class="prayer-name"><span class="prayer-icon">${prayer.icon}</span><span>${prayer.name}</span></div>
      <time>${new Date(`1970-01-01T${prayer.time}:00`).toLocaleTimeString('ar-SA', { hour: 'numeric', minute: '2-digit' })}</time>
      ${state.next.name === prayer.name ? '<span class="next-pill">الصلاة القادمة</span>' : ''}
    </div>`).join('');
}

function adkharPanel() {
  const active = ADHKAR[activeDhikr];
  return `
    <div class="adhkar-tabs" role="tablist" aria-label="اختيار الأذكار">
      ${Object.entries(ADHKAR).map(([key, item]) => `<button class="tab ${key === activeDhikr ? 'active' : ''}" data-dhikr="${key}" role="tab" aria-selected="${key === activeDhikr}">${item.label}</button>`).join('')}
    </div>
    <div class="adhkar-card">
      <div class="adhkar-heading"><span class="mini-mark">۞</span><div><h3>${active.label}</h3><p>${active.subtitle}</p></div></div>
      <ol>${active.items.map((item) => `<li>${item}</li>`).join('')}</ol>
      <div class="adhkar-foot"><span>أهدِ ثوابها لهما</span><span class="ornament-line"></span><span>🤲</span></div>
    </div>`;
}

function render() {
  const state = prayerState();
  document.querySelector('#app').innerHTML = `
    <div class="site-shell">
      <header class="topbar">
        <a class="brand" href="#top" aria-label="العودة إلى الصفحة الرئيسية">
          <span class="brand-mark"><span></span></span>
          <span><strong>${SITE.title}</strong><small>${SITE.tagline}</small></span>
        </a>
        <nav class="main-nav" aria-label="التنقل الرئيسي">
          <button data-scroll="top">الرئيسية</button>
          <button data-scroll="prayer">الصلاة</button>
          <button data-scroll="quran">القرآن</button>
          <button data-scroll="adhkar">الأذكار</button>
          <button data-scroll="tasbeeh">المسبحة</button>
        </nav>
        <button class="menu-toggle" aria-label="فتح القائمة" aria-expanded="false"><span></span><span></span></button>
        <button class="header-share" data-share><span>↗</span> شارك الأجر</button>
      </header>

      <main id="top">
        <section class="hero-section section-pad">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span>${SITE.tagline}</div>
            <h1>رحم الله من ترك<br /><em>في القلب أثرًا</em> لا يزول</h1>
            <p class="hero-intro">هذه الصفحة صدقة جارية، نهدي ثوابها إلى روح فقيدين عزيزين، ونرجو أن تكون لهما نورًا ورفعةً في الدارين.</p>
            <div class="names-lockup">
              <div><span>إلى روح</span><strong>${SITE.deceased}</strong></div>
              <i>و</i>
              <div><span>إلى روح</span><strong>${SITE.spouse}</strong></div>
            </div>
            <div class="hero-actions"><button class="primary-btn" data-scroll="quran">ابدأ بالقراءة <span>←</span></button><button class="quiet-btn" data-scroll="dua">دعاء لهما <span>↓</span></button></div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <div class="halo"></div><div class="moon"></div>
            <div class="star star-a">✦</div><div class="star star-b">✧</div><div class="star star-c">·</div>
            <div class="arch"><div class="arch-inner"><span class="arch-line"></span><span class="arch-lantern">◈</span></div></div>
            <div class="hero-caption"><span class="caption-rule"></span><span>وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ</span></div>
          </div>
        </section>

        <section class="quick-strip">
          <div class="quick-intro"><span class="section-kicker">أثرٌ يبقى</span><h2>أعمال صغيرة،<br /><em>وأجرٌ ممتد</em></h2></div>
          <button class="quick-card" data-scroll="quran"><span class="quick-icon">۞</span><strong>القرآن الكريم</strong><small>اقرأ واهدِ الثواب</small><span class="card-arrow">←</span></button>
          <button class="quick-card" data-scroll="adhkar"><span class="quick-icon">☼</span><strong>الأذكار</strong><small>ذكرٌ يطمئن القلب</small><span class="card-arrow">←</span></button>
          <button class="quick-card" data-scroll="tasbeeh"><span class="quick-icon">◌</span><strong>المسبحة</strong><small>سبّح واحتسب</small><span class="card-arrow">←</span></button>
        </section>

        <section class="prayer-section section-pad" id="prayer">
          <div class="section-heading"><div><span class="section-kicker">مواقيت اليوم</span><h2>الصلاة موعدٌ<br /><em>مع الطمأنينة</em></h2></div><div class="location-chip"><span>⌖</span><div><small data-location-detail>${locationDetail}</small><strong data-location>${locationLabel}</strong></div></div></div>
          <div class="prayer-layout">
            <div class="next-prayer-card"><div class="card-topline"><span>الصلاة القادمة</span><span class="live-dot">● الآن</span></div><div class="next-name">${state.next.name}</div><div class="countdown" data-countdown>${state.remaining}</div><p data-countdown-label>${state.remainingLabel}</p><div class="sun-path"><span></span><i></i></div><div class="next-note">اللهم أعنّا على ذكرك وشكرك وحسن عبادتك</div></div>
            <div class="prayer-list"><div class="list-header"><span>مواقيت الصلاة</span><span>${new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' })}</span></div>${prayerCards(state)}<button class="notify-btn" data-notify><span>♧</span> فعّل تنبيهات الأذان</button></div>
          </div>
        </section>

        <section class="quran-section section-pad" id="quran">
          <div class="quran-panel"><div class="quran-top"><span class="section-kicker">ورد اليوم</span><span class="quran-badge">استماع وتدبّر</span></div><div class="quran-verse">﴿ وَجَزَاهُم بِمَا صَبَرُوا جَنَّةً وَحَرِيرًا ﴾</div><p>استمع إلى تلاوة القرآن الكريم واهدِ ثوابها إلى روح فقيدين عزيزين، نسأل الله أن يجعل القرآن أنيسهما ونورهما.</p><div class="quran-actions"><a class="gold-btn" href="https://quran.com/recitations" target="_blank" rel="noopener noreferrer"><span>▶</span> ابدأ الاستماع</a><a class="text-btn" href="https://quran.com/" target="_blank" rel="noopener noreferrer">تصفح المصحف <span>←</span></a><a class="night-quran-btn" href="https://quran.com/recitations" target="_blank" rel="noopener noreferrer"><span>☾</span> استمع للقرآن 24/7</a></div></div><div class="quran-aside"><div class="book-icon">۞</div><span>استمع ما تيسّر</span><strong>واجعلها<br />في ميزانهما</strong><span class="aside-line"></span><small>كل آيةٍ نور</small></div>
        </section>

        <section class="adhkar-ticker" aria-label="أذكار متنوعة"><div class="ticker-label">وردٌ متحرك</div><div class="ticker-window"><div class="ticker-track">${[...ROTATING_DHIKR, ...ROTATING_DHIKR].map((item) => `<span>✦ ${item}</span>`).join('')}</div></div></section>
        <section class="adhkar-section section-pad" id="adhkar"><div class="section-heading compact"><div><span class="section-kicker">مساحة ذكر</span><h2>واذكر ربك<br /><em>إذا نسيت</em></h2></div><p>أذكار الصباح والمساء والنوم،<br />لتكون الذكرى بابًا من الخير.</p></div>${adkharPanel()}</section>

        <section class="tasbeeh-section section-pad" id="tasbeeh"><div class="tasbeeh-copy"><span class="section-kicker">سبحة إلكترونية</span><h2>سبّح،<br /><em>واحتسب الأجر</em></h2><p>كل تسبيحة تنبض بها، دعاءٌ صامتٌ بأن يرفع الله درجاتهما ويجعل قبريهما روضةً من رياض الجنة.</p><div class="tasbeeh-phrase">سُبْحَانَ اللهِ وَبِحَمْدِهِ <span>•</span> سُبْحَانَ اللهِ العَظِيمِ</div></div><div class="tasbeeh-device"><div class="device-ring"><div class="device-screen"><span class="count-label">عدد التسبيحات</span><strong data-counter>${arabicNumber(tasbeehCount)}</strong><small>تسبيحة</small></div></div><button class="tap-button" data-tap>اضغط للتسبيح <span>+</span></button><button class="reset-button" data-reset>تصفير العداد</button></div></section>

        <section class="dua-section section-pad" id="dua"><div class="dua-content"><span class="section-kicker">دعاء</span><h2>اللهم اجعل قبريهما<br /><em>روضةً من رياض الجنة</em></h2><p>اللهم اغفر لهما وارحمهما، وعافهما واعفُ عنهما، وأكرم نزلهما، ووسّع مدخلهما، واغسلهما بالماء والثلج والبرد، ونقّهما من الخطايا كما نقيت الثوب الأبيض من الدنس.</p><div class="dua-signature">آمين يا رب العالمين <span>—</span> عن كل من أحبّهما</div></div><div class="dua-orbit" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="dua-star">✦</div></div></section>

        <section class="share-section section-pad"><div class="share-card"><div><span class="section-kicker">الدالّ على الخير كفاعله</span><h2>شارك الصفحة،<br /><em>ليصل الدعاء أبعد</em></h2><p>كل من يقرأ ويدعو لهما، يترك أثرًا طيبًا في هذه الصدقة الجارية.</p></div><div class="share-actions"><button class="share-whatsapp" data-whatsapp><span>◉</span> شارك عبر واتساب</button><button class="copy-btn" data-copy><span>⧉</span> انسخ رابط الصفحة</button></div></div></section>
      </main>

      <footer class="footer"><div class="footer-brand"><span class="brand-mark"><span></span></span><div><strong>${SITE.title}</strong><small>اللهم اجعلها صدقةً جاريةً عنهما</small></div></div><p>صُمّمت بمحبة، لتبقى الذكرى بابًا من أبواب الخير.</p><div class="footer-credit"><span class="footer-year">© ${new Date().getFullYear()} • صدقة جارية</span><strong>تصميم علي الشهراني (أبو بتال)</strong></div></footer>
    </div>
    <div class="toast" role="status" aria-live="polite"></div>`;
  bindEvents();
}

function toast(message) {
  const item = document.querySelector('.toast');
  item.textContent = message;
  item.classList.add('show');
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer = window.setTimeout(() => item.classList.remove('show'), 3000);
}

function bindEvents() {
  document.querySelectorAll('[data-scroll]').forEach((button) => button.addEventListener('click', () => scrollTo(button.dataset.scroll)));
  document.querySelectorAll('[data-dhikr]').forEach((button) => button.addEventListener('click', () => { activeDhikr = button.dataset.dhikr; render(); scrollTo('adhkar'); }));
  document.querySelector('[data-tap]')?.addEventListener('click', () => { tasbeehCount += 1; const counter = document.querySelector('[data-counter]'); counter.textContent = arabicNumber(tasbeehCount); counter.classList.remove('pulse'); void counter.offsetWidth; counter.classList.add('pulse'); });
  document.querySelector('[data-reset]')?.addEventListener('click', () => { tasbeehCount = 0; document.querySelector('[data-counter]').textContent = arabicNumber(tasbeehCount); toast('تم تصفير العداد'); });
  document.querySelector('[data-notify]')?.addEventListener('click', () => toast('سيتوفر تنبيه الأذان بعد تخصيص الموقع لموقعك الجغرافي.'));
  document.querySelectorAll('[data-toast]').forEach((button) => button.addEventListener('click', () => toast(button.dataset.toast)));
  document.querySelector('[data-copy]')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText(window.location.href); toast('تم نسخ رابط الصفحة'); } catch { toast('انسخ الرابط من شريط العنوان لمشاركته'); } });
  document.querySelector('[data-whatsapp]')?.addEventListener('click', () => { const message = encodeURIComponent(`${SITE.title}\nصدقة جارية عن ${SITE.deceased} و${SITE.spouse}\n${window.location.href}`); window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer'); });
  document.querySelector('[data-share]')?.addEventListener('click', () => { if (navigator.share) navigator.share({ title: SITE.title, text: `صدقة جارية عن ${SITE.deceased} و${SITE.spouse}`, url: window.location.href }); else toast('استخدم أزرار المشاركة أسفل الصفحة'); });
  const menu = document.querySelector('.menu-toggle');
  menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!open)); document.querySelector('.main-nav').classList.toggle('open', !open); });
  document.querySelectorAll('.main-nav button').forEach((button) => button.addEventListener('click', () => { menu?.setAttribute('aria-expanded', 'false'); document.querySelector('.main-nav').classList.remove('open'); }));
}

function updateCountdown() {
  if (prayerDateKey && prayerDateKey !== getDateKey()) {
    loadPrayerTimes();
    return;
  }
  const state = prayerState();
  const countdown = document.querySelector('[data-countdown]');
  const label = document.querySelector('[data-countdown-label]');
  if (countdown) countdown.textContent = state.remaining;
  if (label) label.textContent = state.remainingLabel;
}

render();
loadPrayerTimes();
window.setInterval(updateCountdown, 1000);
