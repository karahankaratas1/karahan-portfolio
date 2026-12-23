import { useState } from 'react'
import type { Props } from './App'

export function RecipeDemo({ t }: Props) {
  const items = [
    t('180 g spaghetti', '180 g spagetti'),
    t('250 g cherry tomatoes', '250 g çeri domates'),
    t('2 cloves of garlic', '2 diş sarımsak'),
    t('2 tbsp olive oil', '2 yemek kaşığı zeytinyağı'),
    t('A handful of basil', 'Bir avuç fesleğen'),
  ]
  const [stock, setStock] = useState<number[]>([3])
  const [list, setList] = useState(false)
  return (
    <section className="demo food">
      <div className="demo-copy">
        <div className="kicker">
          {t('Interactive concept', 'Etkileşimli konsept')}
        </div>
        <h2>{t('What do I need to buy?', 'Ne almam gerekiyor?')}</h2>
        <p>
          {t(
            'The first prototype put ingredients, instructions and store selection on one screen. In this revision, a cook can check what’s already in the kitchen before making a shopping list.',
            'İlk prototipte malzemeler, tarif ve market seçimi aynı ekrandaydı. Yeni tasarımda önce mutfaktaki malzemeleri işaretleyip ardından yalnızca eksiklerden bir alışveriş listesi oluşturabiliyorsun.',
          )}
        </p>
      </div>
      <div className="sample">
        <div className="food-head">
          <span>ReadyRecipes</span>
          <h3>
            {t('Tomato & basil spaghetti', 'Domatesli fesleğenli spagetti')}
          </h3>
          <span>{t('20 min · Serves 2', '20 dk · 2 kişilik')}</span>
          <svg viewBox="0 0 150 150" aria-hidden="true">
            <circle cx="75" cy="75" r="73" fill="#fdf8eb" />
            <circle cx="75" cy="75" r="61" fill="#f0e1be" />
            {Array.from({ length: 13 }, (_, i) => (
              <ellipse
                key={i}
                transform={'rotate(' + i * 28 + ' 75 75)'}
                cx="84"
                cy="72"
                rx="42"
                ry="25"
                fill="none"
                stroke={i % 2 ? '#f89924' : '#fee394'}
                strokeWidth="5"
              />
            ))}
            {[
              [60, 41],
              [38, 83],
              [105, 100],
              [99, 55],
              [71, 89],
            ].map(([x, y]) => (
              <g key={x}>
                <circle cx={x} cy={y} r="11" fill="#c3331b" />
                <circle cx={x - 3} cy={y - 4} r="3" fill="#ff917b" />
              </g>
            ))}
            <path
              d="M70 75Q41 76 40 50Q66 46 70 75Q76 42 97 38Q102 63 70 75M80 93Q73 119 48 116Q57 94 80 93"
              fill="#40714b"
            />
          </svg>
        </div>
        <div className="sample-body">
          <h4 aria-live="polite">
            {list
              ? t('Shopping list', 'Alışveriş listesi')
              : t('Already in my kitchen', 'Mutfağımda olanlar')}
          </h4>
          {items.map((x, i) =>
            list ? (
              stock.includes(i) ? null : (
                <div className="item" key={i}>
                  • {x}
                </div>
              )
            ) : (
              <label className="item" key={i}>
                <input
                  type="checkbox"
                  checked={stock.includes(i)}
                  onChange={() =>
                    setStock(
                      stock.includes(i)
                        ? stock.filter((s) => s !== i)
                        : [...stock, i],
                    )
                  }
                />
                {x}
              </label>
            ),
          )}
          {list && stock.length === items.length && (
            <p>{t('You have everything you need.', 'Tüm malzemeler hazır.')}</p>
          )}
          <button onClick={() => setList(!list)}>
            {list
              ? t('Edit ingredients', 'Malzemeleri düzenle')
              : t('Make my list', 'Listemi oluştur') +
                ' (' +
                (items.length - stock.length) +
                ')'}
          </button>
        </div>
      </div>
    </section>
  )
}

export function PhaidDemo({ t }: Props) {
  const choices = [
    [
      t('Find support', 'Destek bul'),
      t('Explore support options', 'Destek seçenekleri'),
      t(
        'Browse available services by category, language or location.',
        'Hizmetleri kategoriye, dile veya konuma göre incele.',
      ),
    ],
    [
      t('Volunteer', 'Gönüllü ol'),
      t('Choose a role', 'Gönüllülük alanını seç'),
      t(
        'Compare the skills and time needed for each role.',
        'Her görev için gereken becerileri ve zaman beklentisini karşılaştır.',
      ),
    ],
    [
      t('Donate', 'Bağış yap'),
      t('Explore projects', 'Projeleri incele'),
      t(
        'See what each project funds and how donations are used.',
        'Her projenin amacını ve bağışların nasıl kullanıldığını incele.',
      ),
    ],
  ]
  const [choice, select] = useState(0)
  return (
    <section className="demo aid">
      <div className="demo-copy">
        <div className="kicker">
          {t('Interactive concept', 'Etkileşimli konsept')}
        </div>
        <h2>{t('A clearer first step', 'Daha net bir ilk adım')}</h2>
        <p>
          {t(
            'In my first version, the donation button stood out even on the support page. I moved the three paths together and gave people a preview of the next step before asking for any personal information.',
            'İlk tasarımda destek sayfasında bile en çok bağış düğmesi öne çıkıyordu. Üç seçeneği bir araya getirdim. Şimdi ziyaretçi kişisel bilgi vermeden bir sonraki adımda neyle karşılaşacağını görebiliyor.',
          )}
        </p>
      </div>
      <div className="sample">
        <div className="sample-body">
          <strong>✳　PHAID</strong>
          <h3>{t('What brings you here?', 'Bugün ne yapmak istersin?')}</h3>
          {choices.map(([name], i) => (
            <button
              key={i}
              aria-pressed={i === choice}
              onClick={() => select(i)}
            >
              {name}
              <span aria-hidden="true">{i === choice ? '✓' : '→'}</span>
            </button>
          ))}
          <div className="step" aria-live="polite">
            <div className="kicker">{t('Next step', 'Sonraki adım')}</div>
            <h4>{choices[choice][1]}</h4>
            <p>{choices[choice][2]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
