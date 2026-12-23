import { useState, useEffect } from 'react'
import { Recipes, Phaid, Archive } from './Studies'
import { Showcase, Films } from './Showcase'
import './App.css'
import './Details.css'
type Locale = 'en' | 'tr'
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
            {t('Hi, I’m Karahan.', 'Merhaba, ben Karahan.')}
            <br />
            <em>
              {t('I design mobile apps.', 'Mobil uygulama tasarlıyorum.')}
            </em>
          </h1>
          <p>
            {t(
              'I took pawtrck from an idea to the App Store in four months. Today, dog owners can use it to log meals, track walks and manage medication.',
              'Köpek sahiplerinin yürüyüşleri, öğünleri ve ilaçları tek yerden takip edebildiği pawtrck’i tasarladım. İlk fikirden dört ay sonra uygulamayı App Store’da yayımladım.',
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
          <span className="platform">
            iOS · {t('Live on the App Store', 'App Store’da yayında')}
          </span>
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
      </section>
      <GameStudy t={t} />
      <section className="about" id="about">
        <h2>{t('About me', 'Hakkımda')}</h2>
        <div>
          <p>
            {t(
              'I studied astronautical engineering and worked in quality assurance. When something goes wrong in a prototype, my first instinct is still to find the steps that make it happen again.',
              'Uzay mühendisliği okudum, kalite güvence alanında çalıştım. Bugün de bir prototipte sorun gördüğümde ilk işim, hangi adımlarla aynı hatayı tekrar alabileceğimi bulmak.',
            )}
          </p>
          <p>
            {t(
              'I design flows in Figma, use AI tools to generate code and test the results on real devices. I’m based in Bolu and open to remote product design roles.',
              'Figma’da kullanıcı akışlarını tasarlıyor, yapay zekâ araçlarıyla kod üretiyor ve sonuçları gerçek cihazlarda test ediyorum. Bolu’da yaşıyorum ve uzaktan ürün tasarımı rollerine açığım.',
            )}
          </p>
        </div>
      </section>
      <Archive t={t} />
    </div>
  )
}
function GameStudy({ t }: Props) {
  const [size, setSize] = useState(72)
  return (
    <section className="game-study" id="game" aria-labelledby="game-heading">
      <div className="game-copy">
        <div className="kicker">
          {t(
            'In development · Godot & Blender',
            'Geliştirme aşamasında · Godot ve Blender',
          )}
        </div>
        <h2 id="game-heading">{t('An independent game', 'Bağımsız oyun')}</h2>
        <p>
          {t(
            'I’m writing the story, designing the mechanics and making the visual decisions for a game in Godot. I use AI tools to help build 3D scenes in Blender and generate code. I play each build, track down bugs and test the fixes.',
            'Godot’ta geliştirdiğim oyunun hikâyesini yazıyor, mekaniklerini tasarlıyor ve görsel kararlarını veriyorum. Blender’da 3B sahneler hazırlarken ve kod üretirken yapay zekâdan destek alıyorum. Her sürümü oynayıp hataları tespit ediyor ve düzeltmeleri test ediyorum.',
          )}
        </p>
        <h3>{t('From a sign to a stamp', 'Tabeladan kasa damgasına')}</h3>
        <p>
          {t(
            'I wanted players to recognise the same business on a shop sign and a small wooden crate. I used a simple wave on both. At 24 pixels, you can see how much of the shape survives.',
            'Oyuncunun bir tabelayla küçük bir ahşap kasanın aynı işletmeye ait olduğunu fark etmesini istedim. İkisinde de aynı dalga işaretini kullandım. 24 piksele küçülttüğünde hangi detayların hâlâ seçildiğini görebilirsin.',
          )}
        </p>
      </div>
      <figure className="signs">
        <div
          className="sign-grid"
          role="img"
          aria-label={t(
            'Three in-game symbols at ' +
              size +
              ' pixels each. Waves, parallel lines and a crate.',
            'Her biri ' +
              size +
              ' piksel genişliğinde üç oyun içi işaret. Dalgalar, paralel çizgiler ve kasa.',
          )}
        >
          {[0, 1, 2].map((index) => (
            <div key={index}>
              <span style={{ width: size }}>
                <img
                  src="/assets/sign-study.png"
                  alt=""
                  width="360"
                  height="100"
                  style={{ left: -100 * index + '%' }}
                />
              </span>
            </div>
          ))}
        </div>
        <figcaption>
          {t('In-game symbols', 'Oyun içi işaretler')}
          <div role="group" aria-label={t('Symbol width', 'İşaret genişliği')}>
            {[24, 72].map((width) => (
              <button
                key={width}
                type="button"
                aria-pressed={size === width}
                onClick={() => setSize(width)}
              >
                {width} px
              </button>
            ))}
          </div>
        </figcaption>
      </figure>
    </section>
  )
}
function Pawtrck({ t }: Props) {
  return (
    <section className="case" id="pawtrck">
      <a className="back" href="#home">
        ← {t('Home', 'Ana sayfa')}
      </a>
      <div className="kicker">pawtrck · iOS</div>
      <h1>
        {t(
          'Dog care, one routine at a time.',
          'Köpek bakımını kolaylaştıran rutinler.',
        )}
      </h1>
      <p className="lead">
        {t(
          'A walk starts outdoors, a meal gets logged in the kitchen and a health record matters most at the vet. I designed pawtrck around those moments. I chose the features, designed the interface and tested each release with AI tools handling the code.',
          'Sokakta yürüyüş başlatmak, mutfakta öğün kaydetmek, veterinerde sağlık geçmişini göstermek. pawtrck’i bu günlük ihtiyaçlara göre tasarladım. Özellikleri belirledim, arayüzü tasarladım ve her sürümü test ettim. Kodu yapay zekâ araçlarıyla oluşturdum.',
        )}
      </p>
      <div className="actions">
        <a className="button" href="https://apps.apple.com/app/id6769860025">
          App Store ↗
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
          <strong>4</strong>
          {t('Months to launch', 'Ayda yayına çıktı')}
        </div>
        <div>
          <strong>14</strong>
          {t('External beta testers', 'Harici beta kullanıcısı')}
        </div>
        <div>
          <strong>14</strong>
          {t('Languages', 'Dil')}
        </div>
        <div>
          <strong>6</strong>
          {t('Updates through 1.1.4', 'Güncelleme (1.1.4 dahil)')}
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
              'On a walk, checking the distance shouldn’t mean unlocking a phone and finding the app again. I kept the session controls in the app and added a Live Activity in version 1.1.0.',
              'Bir elde tasma varken yürüdüğün mesafeye bakmak için telefonun kilidini açıp uygulamayı bulmak zahmetli. Kontrolleri uygulamada tuttum ve 1.1.0 sürümünde bir Canlı Etkinlik ekledim.',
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
              'A PDF export lets the owner share a summary without handing over their phone.',
              'Köpek sahibi, telefonunu başkasına vermeden kayıtların özetini PDF olarak paylaşabiliyor.',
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
              'The first version went live on June 29, 2026. Over the next six updates I added multi-dog profiles, localized the app for 14 languages and refined how people record meals and symptoms.',
              'İlk sürüm 29 Haziran 2026’da yayımlandı. Sonraki altı güncellemede çoklu köpek profillerini ekledim, uygulamayı 14 dile uyarladım. Öğün ve belirti kayıtlarını da iyileştirdim.',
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
              'One small change in version 1.1.3 mattered for adopted dogs. Owners who don’t know a birthday can enter an age range instead of inventing a date.',
              '1.1.3 sürümünde küçük bir ayrıntıyı değiştirdim. Sahiplendiği köpeğin doğum tarihini bilmeyenler artık tahmini bir tarih yerine yaş aralığı girebiliyor.',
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
                  'TestFlight internal builds',
                  'TestFlight dahili sürümleri',
                )}
              />
            </a>
            <a href="/assets/evidence-beta-testers.png">
              <img
                loading="lazy"
                src="/assets/evidence-beta-testers.png"
                width={627}
                height={282}
                alt={t('TestFlight beta group', 'TestFlight beta grubu')}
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
          <span className="mark">KK</span>Karahan Karataş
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
