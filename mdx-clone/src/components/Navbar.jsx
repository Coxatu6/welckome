import { useState } from 'react'
import EditableText from './EditableText'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">
          <svg width="93" height="18" viewBox="0 0 93 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M5.2381 0C7.33333 0 8.73016 1.42857 9.42857 4.28571L11 9.49286L12.5714 4.28571C13.2698 1.42857 14.6667 0 16.7619 0C20.254 0 22 1.78571 22 5.35714V15H17.8095V4.82143C17.8095 4.46429 17.6349 4.28571 17.2857 4.28571C16.9365 4.28571 16.5873 5 16.2381 6.42857L14.1429 12.8571C13.7937 14.2857 12.9206 15 11.5238 15H10.4762C9.07937 15 8.20635 14.2857 7.85714 12.8571L5.7619 6.42857C5.4127 5 5.06349 4.28571 4.71429 4.28571C4.36508 4.28571 4.19048 4.46429 4.19048 4.82143V15H0V5.35714C0 1.78571 1.74603 0 5.2381 0Z"
              fill="#ffffff"
            />
            <path d="M36 3.21429V0H48.6667C52.8889 0 55 1.78571 55 5.35714V10.7143C55 13.5714 52.8889 15 48.6667 15H36V6.42857H40.2222V11.7857H48.6667C50.0741 11.7857 50.7778 11.0714 50.7778 9.64286V5.35714C50.7778 3.92857 50.0741 3.21429 48.6667 3.21429H36Z" fill="#ffffff" />
            <path d="M70 0L77.8964 7.60992L70 15.2198H75.2643L80.5286 10.1429L87.7357 18H93L83.1607 7.60992L91.0571 0H85.7928L80.5286 5.0769L75.2643 0H70Z" fill="#ffffff" />
          </svg>
        </div>
        <div className="navbar-divider"></div>
        <div className="wave-wrapper">
          <div className="wave-line"></div>
        </div>
      </div>

      <div className="navbar-center">
        <a href="#" className="navbar-link active">
          <EditableText initialText="Home" />
        </a>
        <a href="#" className="navbar-link">
          <EditableText initialText="Projects" />
        </a>
        <a href="#" className="navbar-link">
          <EditableText initialText="Services" />
        </a>
      </div>

      <div className="navbar-right">
        <button className="cta-button">
          <div className="cta-bg"></div>
          <span className="cta-text">
            <EditableText initialText="Let's talk" />
          </span>
          <span className="cta-arrow">
            <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.46054 0.646175L4.46053 2.42847L9.06702 2.42847L0.152926 10.1178L1.30269 11.4507L10.2168 3.76136L10.2168 8.55799L12.1526 8.55799L12.1526 0.646163L4.46054 0.646175Z" fill="#FF6711" />
            </svg>
          </span>
        </button>
        
        <div className="navbar-divider"></div>
        
        <button 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="menu-bar top"></span>
          <span className="menu-bar bottom"></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar