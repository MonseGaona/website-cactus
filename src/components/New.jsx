import newCactus1 from '../assets/img/new-cactus-1.png'
import newCactus2 from '../assets/img/new-cactus-2.png'
import newCactus3 from '../assets/img/new-cactus-3.png'

const newPlants = [
  { img: newCactus1, title: 'Gymnocalycium Cactus' },
  { img: newCactus2, title: 'Lily Pad Succulent' },
  { img: newCactus3, title: 'Rebutia Cactus' },
]

const New = () => {
  return (
    <section className="new section" id="new">
      <div className="new__container container grid">
        <div className="new__data">
          <h2 className="section__title">
            NEW PLANTS FOR <br /> YOUR HOME
          </h2>
          <p className="new__description">
            Select new ornamental plants for home decoration and obtain an atmosphere of harmony
            and freshness.
          </p>
        </div>

        <div className="new__content grid">
          {newPlants.map(({ img, title }) => (
            <article className="new__card" key={title}>
              <img src={img} alt={title} className="new__img" />
              <h2 className="new__title">{title}</h2>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default New
