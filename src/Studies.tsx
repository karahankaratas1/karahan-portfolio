import type { Props } from './App'
import './Archive.css'

export function Archive({ t }: Props) {
  return (
    <section className="archive" id="work">
      <h2>{t('Earlier concepts', 'Konsept arşivi')}</h2>
      <div>
        <a href="#recipes">
          ReadyRecipes{' '}
          <span>{t('Cooking & shopping', 'Tarif ve alışveriş')}</span>
          <i aria-hidden="true">↗</i>
        </a>
        <a href="#phaid">
          PHAID <span>{t('Community health', 'Toplum sağlığı')}</span>
          <i aria-hidden="true">↗</i>
        </a>
      </div>
    </section>
  )
}

export function Recipes({ t }: Props) {
  return <Study t={t} recipe />
}
export function Phaid({ t }: Props) {
  return <Study t={t} />
}
function Study({ t, recipe = false }: Props & { recipe?: boolean }) {
  const name = recipe ? 'ReadyRecipes' : 'PHAID'
  const shots = recipe
    ? [
        ['/assets/readyrecipes-recipes.avif', t('Home', 'Ana sayfa')],
        ['/assets/readyrecipes-home.avif', t('Navigation', 'Menü')],
      ]
    : [
        ['/assets/phaid-home.avif', t('Home', 'Ana sayfa')],
        ['/assets/phaid-screen-help.png', t('Finding support', 'Destek arama')],
      ]
  return (
    <article className="folio" id={recipe ? 'recipes' : 'phaid'}>
      <a className="folio-back" href="#work">
        ← {t('Earlier concepts', 'Konsept arşivi')}
      </a>
      <div className="folio-layout">
        <div>
          <div className="kicker">
            {t('Mobile & web concept', 'Mobil ve web konsepti')}
          </div>
          <h1>{name}</h1>
          <p>
            {recipe
              ? t(
                  'I designed ReadyRecipes for people learning to cook. After choosing a recipe, they can find nearby stores that sell the ingredients.',
                  'ReadyRecipes’i yemek yapmayı yeni öğrenenler için tasarladım. Tarif seçtikten sonra malzemeleri alabilecekleri yakın marketleri görebiliyorlar.',
                )
              : t(
                  'I designed PHAID to help people find free healthcare or contribute their time or money. The home screen offers separate paths to find care, volunteer or donate.',
                  'PHAID’i ücretsiz sağlık desteği arayanlarla katkıda bulunmak isteyenler için tasarladım. Ana sayfada destek arama, gönüllülük ve bağış için ayrı yollar oluşturdum.',
                )}
          </p>
          <h2>
            {recipe
              ? t('A shortcut for repeat orders', 'Tekrar sipariş')
              : t('Finding the right service', 'Uygun hizmeti bulmak')}
          </h2>
          <p>
            {recipe
              ? t(
                  'I put recent orders on the home screen to make it easy to reorder ingredients for a favorite meal. I kept payment and address settings in the menu.',
                  'Sevdiğin bir yemeğin malzemelerini kolayca yeniden sipariş edebilmen için son siparişleri ana ekrana aldım. Ödeme ve adres ayarlarını menüde tuttum.',
                )
              : t(
                  'The support screen pairs search and filters with short service descriptions. Someone who doesn’t know what to search for can still browse the options.',
                  'Destek ekranında arama ve filtrelerin yanında kısa hizmet açıklamalarına yer verdim. Böylece ne arayacağını henüz bilmeyen biri de seçenekleri inceleyebiliyor.',
                )}
          </p>
          <a
            className="folio-web"
            target="_blank"
            rel="noreferrer"
            href={
              recipe
                ? '/assets/readyrecipes-web-home.png'
                : '/assets/phaid-web-home.png'
            }
          >
            {t('View original web design', 'İlk web tasarımını gör')} ↗
          </a>
        </div>
        <div className="originals">
          <div className="pair">
            {shots.map(([url, title], i) => (
              <figure key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    'shell ' +
                    (recipe
                      ? i
                        ? 'rr-menu'
                        : 'rr-home'
                      : i
                        ? 'ph-help'
                        : 'ph-home')
                  }
                >
                  <span>
                    <img src={url} alt={name + ' · ' + title} />
                  </span>
                </a>
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
          <small>
            {recipe
              ? t(
                  'Early prototype with sample text.',
                  'İlk prototipte örnek metinler kullanıldı.',
                )
              : t(
                  'The figures shown are sample data.',
                  'Bu konseptteki sayılar temsilidir.',
                )}
          </small>
        </div>
      </div>
      <div className="folio-bottom">
        <a href="#pawtrck">← pawtrck</a>
        <a href={recipe ? '#phaid' : '#recipes'}>
          {recipe ? 'PHAID' : 'ReadyRecipes'} →
        </a>
      </div>
    </article>
  )
}
