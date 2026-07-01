import shopCactus1 from '../assets/img/shop-cactus-1.png'
import shopCactus2 from '../assets/img/shop-cactus-2.png'
import shopCactus3 from '../assets/img/shop-cactus-3.png'
import shopCactus4 from '../assets/img/shop-cactus-4.png'
import shopCactus5 from '../assets/img/shop-cactus-5.png'

const shopItems = [
  { img: shopCactus1, title: 'Gymnocalycium\nCactus', price: '$15' },
  { img: shopCactus2, title: 'Echeveria\nSucculent', price: '$10' },
  { img: shopCactus3, title: 'Ferocactus\nCactus', price: '$15' },
  { img: shopCactus4, title: 'Key Lime Pie\nSucculent', price: '$10' },
  { img: shopCactus5, title: 'Melocactus\nCactus', price: '$15' },
]

const Shop = () => {
  return (
    <section className="shop section" id="shop">
      <h2 className="section__title">THE BEST PLANTS</h2>

      <div className="shop__container container grid">
        {shopItems.map(({ img, title, price }) => {
          const [line1, line2] = title.split('\n')
          return (
            <article className="shop__card" key={title}>
              <img src={img} alt={title} className="shop__img" />
              <h3 className="shop__title">
                {line1} <br /> {line2}
              </h3>
              <span className="shop__price">{price}</span>
              <button className="shop__button">
                <i className="ri-shopping-bag-line"></i>
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Shop
