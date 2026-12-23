import { GameStudy } from './GameStudy'
import { useState, useEffect } from 'react'
import { Recipes, Phaid, Archive } from './Studies'
import { Showcase, Films } from './Showcase'
import './App.css'
import './Details.css'
type Locale = 'en' | 'tr'
const googlePlay =
  'https://play.google.com/store/apps/details?id=com.pawtrck.app'
type Translate = (english: string, turkish: string) => string
export type Props = { t: Translate }
function savedLocale(): Locale {
  try {
    return localStorage.getItem('portfolio-locale') === 'tr' ? 'tr' : 'en'
  } catch {
    return 'en'
  }
}
function currentSection() {
  const hash = window.location.hash.slice(1)
  if (hash === 'archive') return 'work'
  if (hash === 'top') return 'home'
  return hash || 'home'
}
function Home({ t }: Props) {
  return (
    <div className="main">
      <section className="intro">
        <div>
          <div className="kicker">
            <i className="dot"></i>
            {t(
              'Product designer · Bolu, Türkiye',
              'Ürün tasarımcısı · Bolu, Türkiye',
            )}
          </div>
          <h1>
            {t('Hi, I’m Karahan.', 'Ben Karahan.')}
            <br />
            <em>
              {t(
                'I design and ship mobile apps.',
                'Mobil uygulamalar tasarlayıp yayımlıyorum.',
              )}
            </em>
          </h1>
          <p>
            {t(
              'I designed pawtrck for dog owners and launched it on the App Store in four months. I later released it on Google Play. I’m also working on an indie game in Godot.',
              'Köpek sahipleri için tasarladığım pawtrck’i dört ayda App Store’a taşıdım. Ardından Android sürümünü Google Play’de yayımladım. Şu sıralar Godot’ta bağımsız bir oyun üzerinde çalışıyorum.',
            )}
          </p>
          <div className="actions">
            <a className="button" href="#pawtrck">
              {t('Explore pawtrck', 'pawtrck’i incele')} <span>↗</span>
            </a>
            <a
              className="link cv"
              href="/assets/Karahan-Karatas-Product-Designer.pdf"
              download="Karahan-Karatas-Product-Designer.pdf"
            >
              {t('Download CV', 'CV’yi indir (EN)')} ↓
            </a>
          </div>
        </div>
        <a className="frame" href="#pawtrck" aria-label="pawtrck">
          <small>pawtrck</small>
          <span className="platform">iOS · Android</span>
          <img
            className="phone"
            fetchPriority="high"
            alt={t('pawtrck dashboard', 'pawtrck ana ekranı')}
            src="/assets/screen-home.webp"
            width={1125}
            height={2436}
          />
          <img
            className="phone second"
            alt={t('pawtrck exercise', 'pawtrck egzersiz')}
            src="/assets/screen-exercise-tracker.webp"
            width={1125}
            height={2436}
          />
          <span className="round">↗</span>
        </a>
      </section>
      <section className="featured-note">
        <a href="#walkthrough">
          <span className="play" aria-hidden="true">
            ▶
          </span>
          <span>{t('Watch the product tour', 'Uygulama turunu izle')}</span>
          <small>2:10</small>
        </a>
        <a href="#screens">{t('See all eight screens', '8 ekranı incele')} →</a>
        <a href="https://apps.apple.com/app/id6769860025">App Store ↗</a>
        <a href={googlePlay}>Google Play ↗</a>
      </section>
      <GameStudy t={t} />
      <section className="about" id="about">
        <h2>{t('About me', 'Hakkımda')}</h2>
        <div>
          <p>
            {t(
              'I studied astronautical engineering and worked in quality assurance. Investigating measurement errors taught me to retrace the steps that led to a problem. That’s still where I start when a prototype behaves unexpectedly.',
              'Uzay mühendisliği okudum. Kalite güvence mühendisi olarak çalışırken ölçüm hatalarının kaynağını araştırıyordum. Bugün bir prototipte sorun gördüğümde de önce hataya yol açan adımları buluyorum.',
            )}
          </p>
          <p>
            {t(
              'I map out user flows in Figma and use AI tools to generate code. I test the app on real devices and refine the design as I go. I’m based in Bolu, Türkiye, and open to remote product design roles.',
              'Kullanıcı akışlarını Figma’da tasarlıyor, yapay zekâ araçlarıyla kod üretiyor ve uygulamayı gerçek cihazlarda test ediyorum. Bolu’da yaşıyorum. Uzaktan çalışabileceğim bir ürün tasarımcısı pozisyonu arıyorum.',
            )}
          </p>
        </div>
      </section>
      <Archive t={t} />
    </div>
  )
}
function Pawtrck({ t }: Props) {
  return (
    <section className="case" id="pawtrck">
      <a className="back" href="#home">
        ← {t('Home', 'Ana sayfa')}
      </a>
      <div className="kicker">pawtrck · iOS · Android</div>
      <h1>
        {t(
          'Walks, meals and health records in one place.',
          'Yürüyüşler, öğünler ve sağlık kayıtları bir arada.',
        )}
      </h1>
      <p className="lead">
        {t(
          'I put shortcuts for starting a walk and logging a meal on the home screen. For less frequent tasks, like preparing for a vet visit, I brought the records together in one place. I chose the features, designed the interface and tested each release. I used AI tools to generate the code.',
          'Yürüyüş başlatma ve öğün kaydetme gibi sık yapılan işler için ana ekrana kısayollar ekledim. Veteriner ziyaretlerinde ihtiyaç duyulan kayıtları tek yerde topladım. Özellikleri belirledim, arayüzü tasarladım ve her sürümü test ettim. Kodu yapay zekâ araçlarıyla oluşturdum.',
        )}
      </p>
      <div className="actions">
        <a className="button" href="https://apps.apple.com/app/id6769860025">
          App Store ↗
        </a>
        <a className="button" href={googlePlay}>
          Google Play ↗
        </a>
        <a className="link" href="https://pawtrck.com/">
          {t('Website', 'Web sitesi')} ↗
        </a>
        <a className="link" href="#screens">
          {t('Screens', 'Ekranlar')} ↓
        </a>
        <a className="link" href="#walkthrough">
          {t('Videos', 'Videolar')} ↓
        </a>
        <a className="link" href="#evidence">
          {t('Release history', 'Sürüm geçmişi')} ↓
        </a>
      </div>
      <div className="numbers">
        <div>
          <strong>{t('4', '4 ay')}</strong>
          {t('Months to iOS launch', 'İlk iOS sürümüne kadar')}
        </div>
        <div>
          <strong>14</strong>
          {t('External beta testers', 'Harici beta katılımcısı')}
        </div>
        <div>
          <strong>14</strong>
          {t('Languages', 'Dil')}
        </div>
        <div>
          <strong>6</strong>
          {t('iOS updates through 1.1.4', 'iOS güncellemesi (1.1.4 dâhil)')}
        </div>
      </div>
      <div className="story">
        <div className="art violet">
          <img
            width={750}
            height={1624}
            src="/assets/screen-exercise-tracker.webp"
            alt={t('Walk tracker', 'Yürüyüş takibi')}
          />
          <img
            width={750}
            height={1624}
            src="/assets/screen-exercise-history.webp"
            alt={t('Activity history', 'Aktivite geçmişi')}
          />
        </div>
        <div>
          <div className="kicker">
            01 / {t('Interaction design', 'Etkileşim tasarımı')}
          </div>
          <h2>{t('One hand on the leash', 'Bir elde tasma')}</h2>
          <p>
            {t(
              'On a walk, checking the distance shouldn’t mean unlocking a phone and finding the app again. In version 1.1.0 for iOS, I added a Live Activity for walk tracking.',
              'Bir elinde tasma varken ne kadar yürüdüğünü görmek için telefonun kilidini açıp uygulamayı bulmak zor. iOS için 1.1.0 sürümünde yürüyüş takibine Canlı Etkinlik desteği ekledim.',
            )}
          </p>
          <p>
            {t(
              'Owners can glance at the Lock Screen during the walk, then open their history to review the full session later.',
              'Yürüyüş sırasında kilit ekranına bakmak yeterli. Eve döndükten sonra tüm ayrıntılar aktivite geçmişinde.',
            )}
          </p>
        </div>
      </div>
      <div className="story">
        <div className="art blue">
          <img
            loading="lazy"
            width={750}
            height={1624}
            src="/assets/screen-health.webp"
            alt={t('Health records', 'Sağlık kayıtları')}
          />
          <img
            loading="lazy"
            width={750}
            height={1624}
            src="/assets/screen-diet.webp"
            alt={t('Diet and weight', 'Beslenme ve kilo')}
          />
        </div>
        <div>
          <div className="kicker">
            02 / {t('Information design', 'Bilgi tasarımı')}
          </div>
          <h2>{t('At the vet’s office', 'Veterinerde')}</h2>
          <p>
            {t(
              'Logging a symptom takes a moment. Remembering when it started weeks later is harder. I grouped medication, symptoms and vet visits in a health record that owners can take to an appointment.',
              'Bir belirtiyi o an not etmek kolay. Haftalar sonra ilk kez ne zaman ortaya çıktığını hatırlamak zor. İlaçları, belirtileri ve veteriner ziyaretlerini tek bir sağlık kaydında topladım.',
            )}
          </p>
          <p>
            {t(
              'With pawtrck Plus, owners can send their vet a PDF summary before the appointment.',
              'pawtrck Plus kullananlar, randevudan önce kayıtların özetini veterinerle PDF olarak paylaşabiliyor.',
            )}
          </p>
          <div className="proof">
            <a className="link" href="/assets/vet-export.pdf">
              {t('View a sample report (PDF)', 'Örnek raporu aç (PDF)')} ↗
            </a>
          </div>
        </div>
      </div>
      <Showcase t={t} />
      <Films t={t} />
      <div id="evidence" className="about">
        <h2>{t('After launch', 'Yayın sonrası')}</h2>
        <div>
          <p>
            {t(
              'I launched pawtrck on the App Store on June 29, 2026, then brought it to Android on Google Play. Across six iOS updates through version 1.1.4, I expanded support to 14 languages, added multiple dog profiles for Plus subscribers and made it easier to log meals and symptoms.',
              'pawtrck’i 29 Haziran 2026’da App Store’da yayımladım. Daha sonra Android sürümünü Google Play’de kullanıma sundum. iOS’ta 1.1.4 dâhil altı güncellemeyle desteklenen dil sayısını 14’e çıkardım, Plus abonelerine birden fazla köpek profili ekleme olanağı sundum ve öğünlerle belirtilerin kaydını kolaylaştırdım.',
            )}
          </p>
          <p>
            {t(
              'I tested subscription access, trials and purchase restoration with RevenueCat. The internal TestFlight group had 14 builds. I also managed a separate external beta group of 14 testers.',
              'RevenueCat ile abonelik erişimini, denemeleri ve satın alımların geri yüklenmesini test ettim. TestFlight’ta ekip içi testler için 14 derleme kullandım. Ayrıca 14 kişilik harici beta grubunu yönettim.',
            )}
          </p>
          <p>
            {t(
              'People who adopt a dog may not know its birth date. In version 1.1.3 for iOS, I gave them the option to enter an age range.',
              'Sahiplendiğin köpeğin doğum tarihini bilmeyebilirsin. Bu yüzden iOS uygulamasının 1.1.3 sürümünde yaş aralığı girme seçeneği ekledim.',
            )}
          </p>
          <div className="examples">
            <a href="/assets/evidence-internal-testers.png">
              <img
                loading="lazy"
                src="/assets/evidence-internal-testers.png"
                width={648}
                height={270}
                alt={t(
                  '14 internal TestFlight builds',
                  'TestFlight’ta 14 dahili derleme',
                )}
              />
            </a>
            <a href="/assets/evidence-beta-testers.png">
              <img
                loading="lazy"
                src="/assets/evidence-beta-testers.png"
                width={627}
                height={282}
                alt={t(
                  'TestFlight group of 14 external testers',
                  'TestFlight’ta 14 kişilik beta grubu',
                )}
              />
            </a>
          </div>
          <div className="actions">
            <a
              className="link"
              href="https://apps.apple.com/us/app/pawtrck-dog-care-gps-walks/id6769860025"
            >
              {t('Version history on the App Store', 'App Store sürüm geçmişi')}{' '}
              ↗
            </a>
            <a className="link" href={googlePlay}>
              {t('Android app on Google Play', 'Google Play’de Android sürümü')}{' '}
              ↗
            </a>
          </div>
        </div>
      </div>
      <a className="back" href="#home">
        ← {t('Home', 'Ana sayfa')}
      </a>
    </section>
  )
}
export default function App() {
  const [locale, setLocale] = useState<Locale>(savedLocale)
  const [menu, setMenu] = useState(false)
  const [section, setSection] = useState(currentSection)
  const t: Translate = (en, tr) => (locale === 'en' ? en : tr)
  const isPawtrck = ['pawtrck', 'screens', 'walkthrough', 'evidence'].includes(
    section,
  )
  const Page = isPawtrck
    ? Pawtrck
    : section === 'recipes'
      ? Recipes
      : section === 'phaid'
        ? Phaid
        : Home
  const title = isPawtrck
    ? 'pawtrck'
    : section === 'recipes'
      ? 'ReadyRecipes'
      : section === 'phaid'
        ? 'PHAID'
        : t('Product Designer', 'Ürün Tasarımcısı')
  useEffect(() => {
    document.documentElement.lang = locale
    try {
      localStorage.setItem('portfolio-locale', locale)
    } catch {
      /* Language still works without storage. */
    }
  }, [locale])
  useEffect(() => {
    document.title = 'Karahan Karataş — ' + title
  }, [title])
  useEffect(() => {
    const update = () => {
      setMenu(false)
      setSection(currentSection())
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const target = document.getElementById(section)
      if (location.hash && target) {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
      if (['home', 'recipes', 'phaid', 'pawtrck'].includes(section))
        window.scrollTo(0, 0)
      else document.getElementById(section)?.scrollIntoView()
    })
    return () => cancelAnimationFrame(id)
  }, [section])
  return (
    <div id="home">
      <header
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setMenu(false)
            document.getElementById('menu-toggle')?.focus()
          }
        }}
      >
        <a className="brand" href="#home" onClick={() => setMenu(false)}>
          <img
            className="mark"
            src="/favicon.svg?v=3"
            width="40"
            height="40"
            alt=""
          />
          Karahan Karataş
        </a>
        <nav aria-label={t('Navigation', 'Gezinme')}>
          <div
            className={menu ? 'nav-items open' : 'nav-items'}
            id="menu-items"
            onClick={() => setMenu(false)}
          >
            <a href="#pawtrck">pawtrck</a>
            <a href="#game">{t('Game design', 'Oyun tasarımı')}</a>
            <a href="#about">{t('About', 'Hakkımda')}</a>
            <a href="#contact">{t('Contact', 'İletişim')}</a>
          </div>
          <div className="langs">
            <button
              aria-pressed={locale === 'en'}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
            <button
              aria-pressed={locale === 'tr'}
              onClick={() => setLocale('tr')}
            >
              TR
            </button>
          </div>
          <button
            id="menu-toggle"
            aria-controls="menu-items"
            aria-expanded={menu}
            aria-label={t('Menu', 'Menü')}
            onClick={() => setMenu(!menu)}
          >
            <svg width="23" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={menu ? 'M5 5L19 19M19 5L5 19' : 'M2 8H22M2 16H22'}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
        </nav>
      </header>
      <main onClick={() => setMenu(false)}>
        <Page t={t} />
      </main>
      <section className="contact" id="contact">
        <h2>{t('Get in touch', 'İletişim')}</h2>
        <div>
          <a href="mailto:hello@karahankaratas.com">
            hello@karahankaratas.com ↗
          </a>
          <div id="resume" className="proof">
            <a
              className="link"
              href="https://www.linkedin.com/in/karahan-karatas"
            >
              LinkedIn ↗
            </a>
            <a
              className="link"
              href="/assets/Karahan-Karatas-Product-Designer.pdf"
              download
            >
              CV (EN) ↓
            </a>
            <a
              className="link"
              href="/assets/karahan-karatas-resume-tr.pdf"
              download
            >
              CV (TR) ↓
            </a>
          </div>
        </div>
      </section>
      <footer>
        <span>© 2026 Karahan Karataş</span>
        <a href="#home">{t('Home', 'Ana sayfa')} ↑</a>
      </footer>
    </div>
  )
}
