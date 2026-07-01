import homeCactus from '../assets/img/home-cactus.png'

const Home = () => {
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <img src={homeCactus} alt="Home cactus" className="home__img" />

        <div className="home__data">
          <h1 className="home__title">
            ORNAMENTAL <br />
            <span>PLANTS</span> FOR <br />
            YOUR HOME <br />
          </h1>

          <p className="home__description">
            We design ornamental plants for your home in-house for an original style and quality
            you won't find anywhere else.
          </p>

          <div className="home__buttons">
            <a href="/" className="button">
              <span>
                <i className="ri-arrow-right-line"></i>
              </span>
              GO TO SHOP
            </a>
            <a href="/" className="button__link">
              MORE DETAILS
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
