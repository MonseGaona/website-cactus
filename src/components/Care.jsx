import careCactus from '../assets/img/care-cactus.png'

const careItems = [
  'In cold times, add water once a month and during the summer do it when the soil is very dry.',
  'Have good drainage so that the cactus does not accumulate water.',
  'Place your cactus or succulent in a location with indirect light.',
  'Do not water more than necessary, as it can accumulate too much water and the plant will rot.',
  'Do not expose to high temperatures, as succulent plants are not fans of extremes.',
]

const Care = () => {
  return (
    <section className="care section" id="care">
      <h2 className="section__title">
        CARE AND HEALTH FOR <br /> YOUR CACTUS
      </h2>

      <div className="care__container container grid">
        <img src={careCactus} alt="Care cactus" className="care__img" />

        <ul className="care__list">
          {careItems.map((text, i) => (
            <li className="care__item" key={i}>
              <i className="ri-checkbox-fill"></i>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Care
