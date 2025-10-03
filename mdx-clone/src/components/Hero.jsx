import EditableText from './EditableText'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      {/* Background Elements */}
      <div className="hero-bg">
        <div className="hero-ellipse hero-ellipse-center"></div>
        <div className="hero-ellipse hero-ellipse-bottom"></div>
        <div className="hero-gradient"></div>
      </div>

      {/* Main Content */}
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-heading">
            <h1 className="fade-in-up">
              <EditableText 
                initialText="Design That Feels." 
                tag="span"
                className="hero-title"
              />
            </h1>
            <h2 className="fade-in-up-delay-1">
              <EditableText 
                initialText="Experiences That Resonate." 
                tag="span"
                className="hero-subtitle"
              />
            </h2>
          </div>
          
          <p className="hero-description fade-in-up-delay-2">
            <EditableText 
              initialText="We blend creativity, emotion, and innovation to create digital worlds that your audience can connect with."
              tag="span"
            />
          </p>

          <button className="hero-cta fade-in-up-delay-3">
            <div className="hero-cta-bg"></div>
            <span className="hero-cta-text">
              <EditableText initialText="LET'S TALK" />
            </span>
            <span className="hero-cta-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 19.5L19.5 4.5M19.5 4.5H8.25M19.5 4.5V15.75" stroke="#FF8200" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </div>

        <div className="hero-right">
          <p className="hero-right-text fade-in-up-delay-2">
            <EditableText 
              initialText="Whether through intuitive interfaces, immersive 3D, or bold visual storytelling, "
              tag="span"
            />
            <span className="highlight">
              <EditableText 
                initialText="we design moments that people don't just see — they feel."
                tag="span"
              />
            </span>
          </p>

          <ul className="hero-services fade-in-up-delay-3">
            <li className="hero-service-item">
              <button className="service-btn">
                <div className="service-btn-bg"></div>
                <div className="service-btn-circle">
                  <div className="service-btn-inner"></div>
                </div>
                <span className="service-btn-text">
                  <EditableText initialText="UI/UX" />
                </span>
              </button>
            </li>
            
            <li className="hero-service-item">
              <button className="service-btn">
                <div className="service-btn-bg"></div>
                <div className="service-btn-circle">
                  <div className="service-btn-inner"></div>
                </div>
                <span className="service-btn-text">
                  <EditableText initialText="3D VISUALIZATION" />
                </span>
              </button>
            </li>
            
            <li className="hero-service-item">
              <button className="service-btn">
                <div className="service-btn-bg"></div>
                <div className="service-btn-circle">
                  <div className="service-btn-inner"></div>
                </div>
                <span className="service-btn-text">
                  <EditableText initialText="DEVELOPMENT" />
                </span>
              </button>
            </li>
            
            <li className="hero-service-item">
              <button className="service-btn">
                <div className="service-btn-bg"></div>
                <div className="service-btn-circle">
                  <div className="service-btn-inner"></div>
                </div>
                <span className="service-btn-text">
                  <EditableText initialText="BRANDING" />
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero