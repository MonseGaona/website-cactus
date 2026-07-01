import contactCactus from '../assets/img/contact-cactus.png'

const Contact = () => {
  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">
        YOU WANT A CACTUS <br /> CONTACT US
      </h2>

      <div className="contact__container container grid">
        <img src={contactCactus} alt="Contact cactus" className="contact__img" />

        <div className="contact__content">
          <div>
            <h3 className="contact__title">Write to us</h3>
            <div className="contact__social">
              <a href="/" target="_blank" rel="noreferrer">
                <i className="ri-whatsapp-fill"></i>
              </a>
              <a href="/" target="_blank" rel="noreferrer">
                <i className="ri-facebook-fill"></i>
              </a>
              <a href="/" target="_blank" rel="noreferrer">
                <i className="ri-twitter-fill"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="contact__title">Call us at the numbers</h3>
            <address className="contact__info">
              +595 972 321 <br />
              +021 123 124
            </address>
          </div>

          <div>
            <h3 className="contact__title">Find us here</h3>
            <address className="contact__info">
              Asunción - Villa Morra - Paraguay <br />
              Av. Mariscal Lopez, #4321
            </address>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
