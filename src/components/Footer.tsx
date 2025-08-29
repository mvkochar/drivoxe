import './Footer.css'
const Footer = () => {
  return (
    <footer className='footer'>
      <div className="footer-cta">
        <h2 className="footer-cta-title">Ready to Go?</h2>
        <p className="footer-cta-desc">
          Book your car wherever you are  and ride with us now!
        </p>
        <div className="footer-cta-actions d-f">
          <a href="" className="d-b">
            <img src="/images/app-store.png" alt="app-store" />
          </a>
          <a href="" className="d-b">
            <img src="/images/google-play.png" alt="google-play" />
          </a>
        </div>
      </div>
      <div className="footer-bar d-f jc-sb">
        <div>
          <h2 className="footer-title">Don't Miss a Thing</h2>
          <p className="footer-desc">
            Subscribe to our newsletter
            for exclusive deals and updates.
          </p>
          <form action="" className="footer-fm d-f jc-sb align-center">
            <input type="email" name="newsletterEmail" placeholder='Enter email address for newsletter ...' />
            <button type="button" className='btn-clear d-b'>
              <svg width="33" height="8" viewBox="0 0 33 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32.8536 4.48972C33.0488 4.29446 33.0488 3.97788 32.8536 3.78262L29.6716 0.600636C29.4763 0.405373 29.1597 0.405373 28.9645 0.600636C28.7692 0.795898 28.7692 1.11248 28.9645 1.30774L31.7929 4.13617L28.9645 6.9646C28.7692 7.15986 28.7692 7.47644 28.9645 7.6717C29.1597 7.86697 29.4763 7.86697 29.6716 7.6717L32.8536 4.48972ZM0.5 4.63617H32.5V3.63617H0.5V4.63617Z" fill="#222222" />
              </svg>
            </button>
          </form>
        </div>
        <div>
          <div className="footer-memu d-f">
            <div>
              <h3 className="footer-bl-title">Quick Link</h3>
              <ul className="footer-bl-list">
                <li><a href="">About us</a></li>
                <li><a href="">Who we are</a></li>
                <li><a href="">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="footer-bl-title">The Cars</h3>
              <ul className="footer-bl-list">
                <li><a href="">How it works</a></li>
                <li><a href="">Pick a car</a></li>
                <li><a href="">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h3 className="footer-bl-title">Social Media</h3>
              <ul className="footer-bl-list">
                <li><a href="">Facebook</a></li>
                <li><a href="">Instagram</a></li>
                <li><a href="">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-info d-f jc-sb">
            <p className="footer-copyright">Copyright &copy; 2023 GoCar. All rights reserved.</p>
            <button className='btn-clear d-b' onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}>
              <svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect y="36.1362" width="36" height="36" rx="18" transform="rotate(-90 0 36.1362)" fill="#FD3B3B" />
                <path d="M18.5303 10.6058C18.2374 10.3129 17.7626 10.3129 17.4697 10.6058L12.6967 15.3788C12.4038 15.6717 12.4038 16.1466 12.6967 16.4395C12.9896 16.7324 13.4645 16.7324 13.7574 16.4395L18 12.1968L22.2426 16.4395C22.5355 16.7324 23.0104 16.7324 23.3033 16.4395C23.5962 16.1466 23.5962 15.6717 23.3033 15.3788L18.5303 10.6058ZM18.75 25.1362L18.75 11.1362L17.25 11.1362L17.25 25.1362L18.75 25.1362Z" fill="white" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer