import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  return (
    <header className='header d-f jc-sb align-center'>
      <div><Link to='/'><img src="/images/logo.svg" alt="Logo" /></Link> </div>
      <nav>
        <ul className="header-nav d-f">
          <li className="header-nav-item"><a href="">Service</a></li>
          <li className="header-nav-item"><Link to="/cars">Cars</Link></li>
          <li className="header-nav-item"><a href="">Pricing</a></li>
          <li className="header-nav-item"><Link to="/about">About</Link></li>
        </ul>
      </nav>
      <div className="header-actions d-f align-center">
        <a href="" className="header-contact">Contact</a>
        <div className="line"></div>
        <button className='header-sign'>Sign up</button>
      </div>
    </header>
  )
}

export default Header