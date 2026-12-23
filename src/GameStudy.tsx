import { useRef, useState } from 'react'
import type { Props } from './App'
import './GameStudy.css'

export function GameStudy({ t }: Props) {
  const [open, setOpen] = useState(false)
  const [scene, setScene] = useState(0)
  const [size, setSize] = useState(72)
  const toggle = useRef<HTMLButtonElement>(null)
  const cover = useRef<HTMLDivElement>(null)
  const interior = useRef<HTMLDivElement>(null)
  const depth = '/assets/depth-1216.webp'
  // Only the first and last rows of the original sheet are still needed.
  const sheet = '/assets/scene-sheet.webp'
  const images = [
    { src: depth, width: 1216, height: 684, top: '0%' },
    { src: sheet, width: 960, height: 1620, top: '0%' },
    { src: sheet, width: 960, height: 1620, top: '-200%' },
  ]
  const shots = [
    [
      t('Depth', 'Derinlik'),
      t(
        'A narrow crossing above the tracks, framed by steel beams.',
        'Rayların üzerinde, çelik kirişlerle çevrili dar bir geçit.',
      ),
      t('Above the tracks', 'Rayların üzerinde'),
      t(
        'From overhead, it can be hard to tell which surface you can walk on. The rails disappear under the walkway and the beams cast shadows across it.',
        'Tepeden bakınca hangi zeminde yürünebildiğini anlamak zor olabiliyor. Raylar geçidin altında kayboluyor. Kirişlerin geçide düşen gölgeleri de yükseklik farkını belirginleştiriyor.',
      ),
    ],
    [
      t('Lighting', 'Işık'),
      t(
        'Warm and cool reflections on wet pavement between two stalls.',
        'İki tezgâh arasında ıslak zemine yansıyan sıcak ve soğuk ışıklar.',
      ),
      t('A street after rain', 'Yağmurdan sonra'),
      t(
        'I gave the two stalls different colours of light. Their reflections carry those colours down the street, leaving a quieter patch around the player.',
        'İki tezgâhı farklı renklerde ışıklandırdım. Islak zemindeki yansımalar bu renkleri sokağa taşıyor. Karakterin etrafındaki alanı daha sade tuttum.',
      ),
    ],
    [
      t('Motion', 'Hareket'),
      t(
        'Three blue streaks fan out to the right of a figure in yellow.',
        'Sarı giysili karakterin sağında yelpaze gibi açılan üç mavi ışık izi.',
      ),
      t('A sense of direction', 'Hareketin yönü'),
      t(
        'The bright tips and fading trails tell you which way the lights are moving, even in a still frame. The yellow silhouette stands out against the blue.',
        'Işıkların parlak uçları ve arkalarında bıraktıkları izler, tek karede bile hareketin yönünü gösteriyor. Sarı siluet de mavi ışıkların arasında kolayca seçiliyor.',
      ),
    ],
  ]
  function reveal(next: boolean) {
    if (next) setScene(0)
    setOpen(next)
    if (!next) toggle.current?.focus({ preventScroll: true })
    const rect = cover.current?.getBoundingClientRect()
    if (!rect) return
    const height = rect.height + (interior.current?.offsetHeight ?? 0)
    if (rect.top < 0 || (next && rect.top + height > window.innerHeight)) {
      // Align the whole cover or the toggle, never part of the heading.
      const offset =
        next && height > window.innerHeight + 70
          ? (toggle.current?.offsetTop ?? 0) - 6
          : 0
      window.scrollTo({
        top: window.scrollY + rect.top + offset - 12,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      })
    }
  }
  return (
    <section
      className="game-study"
      id="game"
      aria-labelledby="game-heading"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) reveal(false)
      }}
    >
      <div className="game-project" data-open={open}>
        <div className="game-cover" ref={cover}>
          <div className="game-glimpse" aria-hidden="true">
            <img src={depth} width="1216" height="684" alt="" />
          </div>
          <div className="kicker">
            {t(
              'In development · Godot & Blender',
              'Geliştirme aşamasında · Godot ve Blender',
            )}
          </div>
          <h2 id="game-heading">{t('An independent game', 'Bağımsız oyun')}</h2>
          <p>
            {t(
              'I write the story, design the mechanics and shape the look of the game.',
              'Hikâyeyi yazıyor, mekanikleri tasarlıyor ve oyunun görsel dilini belirliyorum.',
            )}
          </p>
          <button
            className="game-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="game-scenes"
            ref={toggle}
            onClick={() => reveal(!open)}
          >
            {open
              ? t('Close gallery', 'Galeriyi kapat')
              : t('Explore 3 scenes', '3 sahneyi incele')}
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M4 7l6 6 6-6"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="game-reveal" id="game-scenes" inert={!open}>
          <div className="game-clip">
            <div className="game-interior" ref={interior}>
              <figure
                className="scene-gallery"
                aria-label={t(
                  'In-game screenshots',
                  'Oyun içi ekran görüntüleri',
                )}
              >
                <div className="scene-view">
                  {shots.map((shot, i) => (
                    <img
                      key={i}
                      aria-hidden={i !== scene}
                      alt={shot[1]}
                      className={i === scene ? 'current' : ''}
                      width={images[i].width}
                      height={images[i].height}
                      src={images[i].src}
                      style={{ top: images[i].top }}
                    />
                  ))}
                </div>
                <figcaption>
                  {shots.map(([label], i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={scene === i}
                      onClick={() => setScene(i)}
                    >
                      <span>0{i + 1}</span>
                      {label}
                    </button>
                  ))}
                </figcaption>
              </figure>
              <div className="game-copy">
                <div aria-live="polite" aria-atomic="true">
                  <div key={scene} className="scene-description">
                    <h3>{shots[scene][2]}</h3>
                    <p>{shots[scene][3]}</p>
                  </div>
                </div>
                <p>
                  {t(
                    'I use AI tools to help build 3D scenes in Blender and generate code. I play each build in Godot, reproduce bugs and test the fixes.',
                    'Blender’da 3B sahneler hazırlarken ve kod üretirken yapay zekâdan destek alıyorum. Godot’ta her sürümü oynuyor, hataları yeniden oluşturup düzeltmeleri test ediyorum.',
                  )}
                </p>
                <details className="symbol-detail">
                  <summary>
                    {t(
                      'A closer look at the signs',
                      'Çevredeki işaretleri incele',
                    )}
                  </summary>
                  <p>
                    {t(
                      'Look for the wave on the blue stall in the lighting study. I repeated it on wooden crates so the connection would be clear even at a small scale.',
                      'Işık sahnesinde mavi tezgâhın üzerindeki dalgaya bak. Küçük boyutlarda da bağlantı kurulabilsin diye ahşap kasalarda aynı işareti kullandım.',
                    )}
                  </p>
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
                      <div
                        role="group"
                        aria-label={t('Symbol width', 'İşaret genişliği')}
                      >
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
                </details>
              </div>
              <button
                className="game-end"
                type="button"
                onClick={() => reveal(false)}
              >
                {t('Close gallery', 'Galeriyi kapat')} ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
