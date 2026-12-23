import { useRef, useState } from 'react'
import type { Props } from './App'

type Shot = [path: string, english: string, turkish: string]
const screens: Shot[] = [
  ['/assets/screen-home.webp', 'Daily overview', 'Günlük özet'],
  ['/assets/screen-exercise-tracker.webp', 'Start a walk', 'Yürüyüş başlatma'],
  ['/assets/screen-exercise-history.webp', 'Walk history', 'Yürüyüş geçmişi'],
  [
    '/assets/screen-share-activity.webp',
    'Share a session',
    'Aktivite paylaşımı',
  ],
  ['/assets/screen-diet.webp', 'Meals and weight', 'Öğün ve kilo takibi'],
  ['/assets/screen-health.webp', 'Health records', 'Sağlık kayıtları'],
  ['/assets/screen-training-plan.webp', 'Training plan', 'Eğitim planı'],
  [
    '/assets/screen-subscription.webp',
    'Subscription options',
    'Abonelik seçenekleri',
  ],
]
const shares: Shot[] = [
  [
    '/assets/share-golden-walk.webp',
    'A walk with a golden retriever',
    'Golden retriever ile yürüyüş',
  ],
  [
    '/assets/share-bikejoring.webp',
    'A ride through the woods',
    'Ormanda bisiklet turu',
  ],
  ['/assets/share-autumn-walk.webp', 'Autumn walk', 'Sonbahar yürüyüşü'],
  ['/assets/share-evening-walk.webp', 'Evening walk', 'Akşam yürüyüşü'],
]
const campaign: Shot[] = [
  [
    '/assets/campaign-exercise-happier.webp',
    'Exercise and mood',
    'Egzersiz ve mutluluk',
  ],
  [
    '/assets/campaign-exercise-different.webp',
    'Different exercise needs',
    'Farklı egzersiz ihtiyaçları',
  ],
  [
    '/assets/campaign-pawtrck-difference.webp',
    'Campaign finale',
    'Kampanya kapanışı',
  ],
]

export function Showcase({ t }: Props) {
  const [category, choose] = useState(0)
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const items = [screens, shares, campaign][category]
  function step(delta: number) {
    setIndex((i) => (i + delta + items.length) % items.length)
  }
  return (
    <section className="showcase" id="screens">
      <div className="section-heading">
        <h2>{t('Inside pawtrck', 'pawtrck’e yakından bak')}</h2>
        <div className="switcher">
          {[
            t('App screens', 'Ekranlar'),
            t('Recaps', 'Özetler'),
            t('Campaign', 'Kampanya'),
          ].map((x, i) => (
            <button
              key={i}
              aria-pressed={i === category}
              onClick={() => {
                choose(i)
                setIndex(0)
              }}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <p>
        {
          [
            t(
              'Select an iOS screenshot to see it in detail.',
              'Ayrıntıları görmek için iOS ekranlarından birini seç.',
            ),
            t(
              'Owners can share a photo with the route, duration and distance of a walk or ride.',
              'Yürüyüşün veya bisiklet turunun rotası, süresi ve mesafesi bir fotoğrafla paylaşılabiliyor.',
            ),
            t(
              'Three posters from the launch campaign.',
              'Lansman kampanyasından üç afiş.',
            ),
          ][category]
        }
      </p>
      <div className={'shots group-' + category}>
        {items.map(([path, en, tr], i) => (
          <button
            key={path}
            onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
            }}
          >
            <img loading="lazy" src={path} alt="" />
            <span>
              {t(en, tr)} <b aria-hidden="true">↗</b>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={t('Gallery', 'Galeri')}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="viewer-head">
          <div aria-live="polite">
            {index + 1} / {items.length}　{t(items[index][1], items[index][2])}
          </div>
          <button
            aria-label={t('Close', 'Kapat')}
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {items.length > 0 && (
          <img
            src={items[index][0]}
            loading="lazy"
            alt={t(items[index][1], items[index][2])}
          />
        )}
        <div className="viewer-controls">
          <button onClick={() => step(-1)}>← {t('Previous', 'Önceki')}</button>
          <button onClick={() => step(1)}>{t('Next', 'Sonraki')} →</button>
        </div>
      </dialog>
    </section>
  )
}

export function Films({ t }: Props) {
  const list = [
    [
      t('Product tour', 'Ürün turu'),
      '2:10',
      '/assets/pawtrck-product-tour.m4v',
      '/assets/screen-home.webp',
    ],
    [
      t('Launch film', 'Lansman filmi'),
      '0:22',
      '/assets/pawtrck-launch-web.mp4',
      '/assets/poster-walkthrough.jpg',
    ],
    [
      t('Social campaign', 'Sosyal medya filmi'),
      '0:19',
      '/assets/pawtrck-social-campaign.mp4',
      '/assets/poster-social-campaign.jpg',
    ],
  ]
  const playing = useRef<HTMLVideoElement | null>(null)
  return (
    <section id="walkthrough" className="films">
      <h2>{t('From app to launch', 'Uygulamadan lansmana')}</h2>
      <p>
        {t(
          'See how pawtrck works in the product tour, then watch the two short launch films.',
          'Önce uygulama turunu, ardından lansman için hazırlanan iki kısa filmi izleyebilirsin.',
        )}
      </p>
      <div>
        {list.map(([name, time, src, poster]) => (
          <figure key={src}>
            <video
              aria-label={name}
              controls
              playsInline
              preload="none"
              poster={poster}
              onPlay={(e) => {
                if (playing.current !== e.currentTarget)
                  playing.current?.pause()
                playing.current = e.currentTarget
              }}
            >
              <source src={src} type="video/mp4" />
            </video>
            <figcaption>
              <a href={src}>{name} ↗</a>
              <span>{time}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
