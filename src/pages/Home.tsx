import { CarCard } from '../components'
import CarsList from '../db/CarsList'
import './css/Home.css'
import step1 from '../assets/step-icon1.svg'
import step2 from '../assets/step-icon2.svg'
import step3 from '../assets/step-icon3.svg'
import step4 from '../assets/step-icon4.svg'

const Home = () => {
  return (
    <>
      <main className='home-main d-f'>
        <div>
          <h1 className="home-main-title">Your Journey, Your Car, Your Way</h1>
          <p className="home-main-desc">
            Experience the ultimate freedom of choice with
            GoCar - tailor your adventure by choosing from
            our premium fleet of vehicles.
          </p>
          <a href="" className="home-main-started">Get Started</a>
          <div className="home-main-social d-f align-center">
            <a href="" className="d-b">
              <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_7_2110)">
                  <path opacity="0.5" d="M15 8C15.0002 8.34177 14.9798 8.6832 14.9391 9.02219C14.9391 9.02906 14.9376 9.03594 14.9367 9.04281C14.9055 9.30094 14.8626 9.555 14.8081 9.805C14.5579 10.9538 14.073 12.0296 13.3881 12.9555C12.7033 13.8814 11.8352 14.6347 10.846 15.1616C10.3005 15.4525 9.72335 15.6705 9.12773 15.8106L9.10547 15.8159C8.57807 15.9387 8.0398 16.0004 7.5 16C3.35801 16 0 12.4181 0 8C0 3.58187 3.35801 0 7.5 0C11.642 0 15 3.58187 15 8Z" fill="#222222" />
                  <path d="M14.9391 9.02219C14.9391 9.02906 14.9376 9.03594 14.9367 9.04281C14.9055 9.30094 14.8626 9.555 14.8081 9.805C14.5579 10.9538 14.073 12.0296 13.3881 12.9555C12.7033 13.8814 11.8352 14.6347 10.846 15.1616C10.3005 15.4525 9.72335 15.6705 9.12773 15.8106L5.00977 12.4062L5.24414 11.1875C6.62109 6.96187 6.73828 3.47844 8.55469 4.15625L9.99023 3.625L14.9391 9.02219Z" fill="#222222" />
                  <path d="M7.01367 5.2251V7.1126H9.63867V8.7376H7.01367V10.7751H9.99023V12.4001H5.00977V3.6001H9.99023V5.2251H7.01367Z" fill="white" />
                </g>
                <defs>
                  <clipPath id="clip0_7_2110">
                    <rect width="15" height="16" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </a>
            <a href="" className="d-b">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect y="4.77271" width="9.33343" height="9.22724" fill="#222222" />
                <rect x="4.66663" width="9.33343" height="9.22724" fill="#222222" />
                <rect x="4.66663" y="4.77271" width="4.66672" height="4.45453" fill="white" />
              </svg>
            </a>
            <a href="" className="d-b">
              <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M3.20728 1.8492C2.67078 2.22434 2.18564 2.66787 1.7645 3.16715C3.48549 3.00737 5.67194 3.26827 8.21039 4.53751C10.9211 5.89283 13.1039 5.93866 14.623 5.64563C14.4852 5.22829 14.3117 4.82719 14.1061 4.44589C12.3671 4.62931 10.1377 4.38653 7.53959 3.08749C5.88974 2.26257 4.43541 1.92275 3.20728 1.8492ZM13.0903 2.99999C11.717 1.46562 9.72127 0.5 7.49999 0.5C6.84768 0.5 6.21475 0.58329 5.61138 0.739805C6.42858 0.962782 7.2967 1.28899 8.21039 1.74585C10.1126 2.69695 11.7549 3.00318 13.0903 2.99999ZM14.9478 7.11053C13.1126 7.47293 10.5783 7.39849 7.53959 5.87914C4.69874 4.45872 2.43766 4.47661 0.912713 4.81549C0.834001 4.83297 0.757141 4.85134 0.682137 4.87047C0.482483 5.30468 0.323113 5.76128 0.208763 6.23543C0.330895 6.20281 0.457099 6.17179 0.587311 6.14284C2.43734 5.73173 5.05128 5.74958 8.21039 7.32916C11.0513 8.74958 13.3123 8.7317 14.8373 8.39281C14.8896 8.38122 14.9411 8.36922 14.9917 8.35685C14.9972 8.23861 15 8.11962 15 8C15 7.69906 14.9823 7.40225 14.9478 7.11053ZM14.7468 9.93961C12.9294 10.2573 10.4689 10.1354 7.53959 8.6708C4.69874 7.25037 2.43766 7.26826 0.912713 7.60715C0.574219 7.68233 0.269715 7.77395 0.00109875 7.87066C0.000366376 7.91367 0 7.9568 0 8C0 12.1421 3.35786 15.5 7.49999 15.5C10.9714 15.5 13.892 13.1416 14.7468 9.93961Z" fill="#222222" />
              </svg>
            </a>
            <a href="" className="d-b">
              <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.42566 12.3927L4.26103 11.2904L3.58585 7.63306L2.42566 12.3927Z" fill="#222222" />
                <path d="M7.0072 15.1272L8.84257 14.0243L8.16799 10.3682L7.0072 15.1272Z" fill="#222222" />
                <path d="M11.6049 4.24152L9.31323 2.87402L7.47846 3.9763L7.02276 1.50653L4.73169 0.139648L2.45557 1.50653L4.74664 2.87402L5.87752 9.00055L7.03711 4.2409L9.32878 5.60901L11.5894 17.8614L13.8655 16.4946L11.6049 4.24152Z" fill="#222222" />
                <path d="M7.03704 4.24096L5.87745 9.00062L4.74657 2.87409L2.45549 1.50659L0.134521 11.0253L2.42559 12.3928L3.58578 7.63312L4.71666 13.7596L7.00714 15.1271L8.16792 10.3681L9.29881 16.4946L11.5893 17.8615L9.32871 5.60908L7.03704 4.24096Z" fill="white" />
                <path d="M11.6569 17.9821L13.933 16.6146C13.9826 16.5849 14.0083 16.5262 13.9976 16.4681L11.7364 4.215C11.7292 4.17544 11.7053 4.14082 11.6712 4.12041L9.37955 2.75292C9.33769 2.72819 9.28626 2.72819 9.24439 2.75292L7.57349 3.7569L7.15307 1.48001C7.14589 1.44045 7.12197 1.40583 7.08788 1.38542L4.79741 0.0185465C4.75555 -0.00618217 4.70412 -0.00618217 4.66225 0.0185465L2.38613 1.38604C2.38434 1.38728 2.38314 1.38913 2.38135 1.39037C2.37537 1.39408 2.37058 1.39841 2.3652 1.40335C2.36221 1.40644 2.35862 1.40892 2.35563 1.41262C2.35085 1.41819 2.34666 1.42375 2.34307 1.42993C2.34068 1.43364 2.33829 1.43674 2.3365 1.44045C2.33291 1.44786 2.32992 1.45528 2.32752 1.46332C2.32633 1.46641 2.32513 1.46888 2.32454 1.47197C2.32454 1.47259 2.32394 1.47259 2.32394 1.47321L0.00416028 10.9913C-0.0107906 11.0519 0.0155228 11.1149 0.0675518 11.1458L2.35922 12.5133C2.3658 12.517 2.37298 12.5201 2.38015 12.5226C2.38195 12.5232 2.38374 12.5245 2.38613 12.5251C2.39869 12.5294 2.41125 12.5313 2.42381 12.5313C2.425 12.5313 2.4256 12.5319 2.4268 12.5319C2.42979 12.5319 2.43218 12.5306 2.43517 12.5306C2.44235 12.53 2.44952 12.5294 2.4561 12.5275C2.46029 12.5263 2.46447 12.5251 2.46866 12.5238C2.47225 12.5226 2.47584 12.522 2.47943 12.5207C2.48242 12.5195 2.48481 12.5177 2.4878 12.5158C2.49019 12.5146 2.49258 12.5139 2.49438 12.5127L4.16529 11.5087L4.5857 13.7856C4.59288 13.8252 4.6168 13.8598 4.65089 13.8802L6.94136 15.2471C6.94794 15.2508 6.95512 15.2539 6.9617 15.2564C6.96349 15.257 6.96528 15.2582 6.96768 15.2588C6.98024 15.2632 6.99279 15.265 7.00535 15.265C7.00655 15.265 7.00715 15.2656 7.00834 15.2656C7.01133 15.2656 7.01373 15.265 7.01672 15.2644C7.02389 15.2638 7.03107 15.2632 7.03765 15.2613L7.05021 15.2576C7.05379 15.2564 7.05738 15.2557 7.06097 15.2545C7.06396 15.2533 7.06635 15.2514 7.06934 15.2496C7.07173 15.2483 7.07413 15.2477 7.07592 15.2465L8.74743 14.2425L9.16785 16.52C9.17502 16.5596 9.19894 16.5942 9.23303 16.6146L11.5235 17.9815C11.5253 17.9827 11.5271 17.9827 11.5289 17.9839C11.5313 17.9852 11.5325 17.9864 11.5349 17.9876C11.5397 17.9901 11.5444 17.9907 11.5492 17.9926C11.5522 17.9938 11.5558 17.9951 11.5588 17.9957C11.569 17.9981 11.5797 18 11.5905 18C11.603 18 11.6162 17.9975 11.6282 17.9938C11.6323 17.9926 11.6359 17.9907 11.6395 17.9889C11.6449 17.9876 11.6515 17.9858 11.6569 17.9821ZM4.73222 0.300453L6.90189 1.59562L7.34623 4.00234C7.35461 4.04685 7.38271 4.08394 7.42278 4.10311C7.46285 4.12165 7.5083 4.1198 7.54598 4.09692L9.31377 3.03483L11.484 4.32999L13.7153 16.4235L11.6856 17.6427L9.46029 5.5825C9.45311 5.54293 9.42919 5.50831 9.3951 5.48791L7.10343 4.12041C7.09386 4.11485 7.0831 4.11052 7.07233 4.10743C7.06874 4.1062 7.06516 4.1062 7.06217 4.10558C7.05499 4.10434 7.04722 4.10249 7.04004 4.10249C7.03884 4.10249 7.03765 4.10187 7.03645 4.10187C7.03167 4.10187 7.02688 4.10311 7.0215 4.10311C7.01851 4.10372 7.01492 4.10372 7.01193 4.10434C7.00236 4.1062 6.99279 4.10867 6.98382 4.113C6.94495 4.12969 6.91625 4.16493 6.90548 4.20697L5.8942 8.35644L4.87754 2.84751C4.87037 2.80794 4.84645 2.77332 4.81236 2.75292L2.72283 1.50598L4.73222 0.300453ZM2.63432 12.1065L3.56785 8.2773L4.11086 11.22L2.63432 12.1065ZM7.21586 14.8409L8.14999 11.0117L8.69301 13.9538L7.21586 14.8409ZM8.97468 13.9983L8.3001 10.3415C8.28814 10.2772 8.23491 10.2303 8.17212 10.2284C8.10873 10.2265 8.05311 10.2704 8.03756 10.3335L6.92043 14.9139L4.83748 13.6706L4.39314 11.2639L3.71796 7.60654C3.70599 7.54224 3.65277 7.49526 3.58938 7.49341C3.57383 7.49341 3.55888 7.49588 3.54453 7.50082C3.50207 7.51566 3.46618 7.55152 3.45482 7.5985L2.33829 12.1795L0.289422 10.9567L2.54222 1.71864L4.62517 2.96188L5.7441 9.02596C5.75606 9.09026 5.80928 9.13724 5.87267 9.1391C5.93607 9.14281 5.99168 9.09706 6.00723 9.034L7.12376 4.45302L9.20732 5.69687L11.4015 17.5889L9.41842 16.4056L8.97468 13.9983Z" fill="#222222" />
              </svg>
            </a>
          </div>
        </div>
        <div className="home-main-card">
          <dl>
            <dt>50+</dt>
            <dd>Car Types Available</dd>
          </dl>
        </div>
        <div className="home-main-info">
          <div><img src="/images/clients.png" alt="clients" /></div>
          <p className="info-nums">12.5K+ People</p>
          <p className="info-desc">
            has used our services such as renting,
            buying, or even selling their car.
          </p>
          <div className="info-tags d-f">
            <div className="info-tags-item">Rent</div>
            <div className="info-tags-item">Buy</div>
            <div className="info-tags-item">Sell</div>
            <div className="info-tags-item">Consult</div>
          </div>
          <div className="info-more d-f">
            <p className="infor-more-name">Learn more</p>
            <a href="" className="d-b">
              <svg width="25" height="9" viewBox="0 0 25 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.3536 4.96024C24.5488 4.76498 24.5488 4.4484 24.3536 4.25314L21.1716 1.07116C20.9763 0.875893 20.6597 0.875893 20.4645 1.07116C20.2692 1.26642 20.2692 1.583 20.4645 1.77826L23.2929 4.60669L20.4645 7.43512C20.2692 7.63038 20.2692 7.94696 20.4645 8.14222C20.6597 8.33749 20.9763 8.33749 21.1716 8.14222L24.3536 4.96024ZM0 5.10669H24V4.10669H0V5.10669Z" fill="#222222" />
              </svg>
            </a>
          </div>
        </div>
      </main>
      <div className="home-brands"><img src="/images/brand-logos.png" alt="brand-logos" /></div>
      <section className='home-cars'>
        <p className="page-above text-center">The cars</p>
        <h2 className="page-title text-center">Our Impressive Fleet</h2>
        <div className="home-cars-box d-f">
          {
            CarsList.filter((elem) => elem.id < 7).map((car) => {
              return (
                <CarCard
                  key={`recent-car${car.id}}`}
                  {...car}
                />
              )
            })
          }
        </div>
        <div className="home-cars-pagination d-f align-center">
          <button className='pagination-btn pagination-btn__active'>01</button>
          <button className='pagination-btn'>02</button>
          <button className='pagination-btn'>03</button>
          <button className='pagination-btn'>04</button>
          <button className='pagination-btn'>05</button>
        </div>
      </section>
      <section className='home-values d-f'>
        <div>
          <h2 className="page-title">Why Choose <br /> Drivoxe?</h2>
          <p className="home-values-desc">
            Join our satisfied customers who trust us for their journeys.
            We serve with a lot of values that you can feel directly.
          </p>
        </div>
        <div><img src="/images/home-values.png" alt="home-values" /></div>
      </section>
      <section className='home-testimonials d-f jc-sb align-center'>
        <button className='btn-clear d-b'>
          <svg width="50" height="51" viewBox="0 0 50 51" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g opacity="0.5">
              <rect width="50" height="50" rx="25" transform="matrix(-1 0 0 1 50 0.76001)" fill="#FD3B3B" />
              <path d="M15.4697 26.2903C15.1768 25.9974 15.1768 25.5226 15.4697 25.2297L20.2426 20.4567C20.5355 20.1638 21.0104 20.1638 21.3033 20.4567C21.5962 20.7496 21.5962 21.2245 21.3033 21.5174L17.0607 25.76L21.3033 30.0027C21.5962 30.2955 21.5962 30.7704 21.3033 31.0633C21.0104 31.3562 20.5355 31.3562 20.2426 31.0633L15.4697 26.2903ZM34 26.51L16 26.51L16 25.01L34 25.01L34 26.51Z" fill="white" />
            </g>
          </svg>
        </button>
        <div>
          <h3 className="home-testimonials-above">What our customers say</h3>
          <p className="home-testimonials-quote">
            "My Drivoxe experience was nothing short of incredible.
            The pristine car and impeccable service made my trip unforgettable.
            I'll be back for more."
          </p>
          <div className="home-testimonials-author">
            <div><img src="/images/testimonials-author1.png" alt="testimonials-author1" /></div>
            <h3 className="author-name">Aleea Thompson</h3>
          </div>
        </div>
        <button className='btn-clear d-b'>
          <svg width="50" height="51" viewBox="0 0 50 51" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.76001" width="50" height="50" rx="25" fill="#FD3B3B" />
            <path d="M34.5303 26.2903C34.8232 25.9974 34.8232 25.5226 34.5303 25.2297L29.7574 20.4567C29.4645 20.1638 28.9896 20.1638 28.6967 20.4567C28.4038 20.7496 28.4038 21.2245 28.6967 21.5174L32.9393 25.76L28.6967 30.0027C28.4038 30.2955 28.4038 30.7704 28.6967 31.0633C28.9896 31.3562 29.4645 31.3562 29.7574 31.0633L34.5303 26.2903ZM16 26.51L34 26.51L34 25.01L16 25.01L16 26.51Z" fill="white" />
          </svg>
        </button>
      </section>
      <section className='home-work'>
        <p className="page-above text-center">How it works</p>
        <h2 className="page-title text-center">Simple Steps to Get the Car</h2>
        <div className="home-work-steps">
          <div className="d-f">
            <div className="text-right">
              <h3 className="step-title">Select</h3>
              <p className="step-desc">
                Choose your desired car from our fleet.
              </p>
            </div>
            <div className="step-icon">
              <img src={step1} alt="step1" />
            </div>
            <div><img src="/images/step-line1.png" alt="step-line1" /></div>
          </div>
          <div className="d-f">
            <div><img src="/images/step-line2.png" alt="step-line2" /></div>
            <div className="step-icon">
              <img src={step2} alt="step2" />
            </div>
            <div>
              <h3 className="step-title">Book</h3>
              <p className="step-desc">
                Reserve your car online or through our app.
              </p>
            </div>
          </div>
          <div className="d-f">
            <div className="text-right">
              <h3 className="step-title">Drive</h3>
              <p className="step-desc">
                Pick up your car
                and hit the road.
              </p>
            </div>
            <div className="step-icon">
              <img src={step3} alt="step3" />
            </div>
            <div><img src="/images/step-line3.png" alt="step-line3" /></div>
          </div>
          <div className="d-f">
            <div><img src="/images/step-line4.png" alt="step-line4" /></div>
            <div className="step-icon">
              <img src={step4} alt="step4" />
            </div>
            <div>
              <h3 className="step-title">Return</h3>
              <p className="step-desc">
                Bring the car back at the end of your rental period.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="home-cta">
        <h2 className="home-cta-title">Ready to Go?</h2>
        <p className="home-cta-desc">
          Book your car wherever you are  and ride with us now!
        </p>
        <div className="home-cta-actions d-f">
          <a href="" className="d-b">
            <img src="/images/app-store.png" alt="app-store" />
          </a>
          <a href="" className="d-b">
            <img src="/images/google-play.png" alt="google-play" />
          </a>
        </div>
      </section>
    </>
  )
}

export default Home