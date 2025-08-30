import './css/About.css'
import step1 from '../assets/step-icon1.svg'
import step2 from '../assets/step-icon2.svg'
import step3 from '../assets/step-icon3.svg'
import step4 from '../assets/step-icon4.svg'

const About = () => {
    return (
        <>
            <main className='about-main'>
                <p className="page-breadcrumbs text-center">Home/About Us</p>
                <h1 className="page-title text-center">Who We are</h1>
                <div className="about-main-pic"><img src="/images/about-main.png" alt="about-main" /></div>
                <div><img src="/images/about-brands.png" alt="about-brands" /></div>
            </main>
            <section className='about-journey d-f jc-sb'>
                <div className="about-journey-pic d-f align-center">
                    <a href="" className="d-b">
                        <svg width="50" height="51" viewBox="0 0 50 51" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="0.0361328" width="50" height="50" rx="25" fill="#FD3B3B" />
                            <path d="M34.5303 25.5665C34.8232 25.2736 34.8232 24.7987 34.5303 24.5058L29.7574 19.7328C29.4645 19.4399 28.9896 19.4399 28.6967 19.7328C28.4038 20.0257 28.4038 20.5006 28.6967 20.7935L32.9393 25.0361L28.6967 29.2788C28.4038 29.5717 28.4038 30.0465 28.6967 30.3394C28.9896 30.6323 29.4645 30.6323 29.7574 30.3394L34.5303 25.5665ZM16 25.7861L34 25.7861L34 24.2861L16 24.2861L16 25.7861Z" fill="white" />
                        </svg>
                    </a>
                    <p className="pic-name">Pick the car</p>
                </div>
                <div>
                    <p className="page-bl-above">Our journey</p>
                    <h2 className="page-title">Pioneering <br /> Premium <br /> Car Rentals</h2>
                    <p className="about-journey-desc">
                        Drivoxe embarked on a remarkable journey over a decade ago,
                        driven by a relentless passion for redefining the travel experience.
                        From the outset, our mission was clear: to provide the finest vehicles
                        and exceptional service to make every journey unforgettable. We've upheld
                        our commitment to delivering quality and variety, offering a diverse range
                        of meticulously maintained vehicles to ensure you always drive in style.
                    </p>
                </div>

            </section>
            <section className='about-values'>
                <h2 className="page-title text-center">Why Choose Drivoxe?</h2>
                <div className="about-values-box d-f">
                    <div className="about-values-item">
                        <div className="values-item-heading d-f align-center">
                            <div><img src="/images/about-values/1.png" alt="about-values1" /></div>
                            <h3 className="values-item-title">Quality & Variety</h3>
                        </div>
                        <p className="values-item-desc">
                            Discover our diverse range of meticulously maintained vehicles,
                            ensuring you always drive in style. From sleek sedans to rugged
                            SUVs, our fleet offers the perfect ride for every occasion.
                            We meticulously maintain each vehicle to the highest standards,
                            ensuring not just style but also performance and reliability
                            on your journey.
                        </p>
                    </div>
                    <div className="about-values-item">
                        <div className="values-item-heading d-f align-center">
                            <div><img src="/images/about-values/2.png" alt="about-values2" /></div>
                            <h3 className="values-item-title">Affordable Rates</h3>
                        </div>
                        <p className="values-item-desc">
                            We believe that luxury travel should be accessible to all.
                            We offer competitive prices without hidden fees, giving
                            you the freedom to experience the comfort and style of
                            our premium vehicles without breaking the bank. We're committed
                            to providing affordable luxury for your travels.
                        </p>
                    </div>
                    <div className="about-values-item">
                        <div className="values-item-heading d-f align-center">
                            <div><img src="/images/about-values/3.png" alt="about-values3" /></div>
                            <h3 className="values-item-title">Easy Booking</h3>
                        </div>
                        <p className="values-item-desc">
                            Reserving your dream car is a breeze with Drivoxe.
                            Our user-friendly online platform and mobile app
                            make the booking process straightforward and efficient.
                            In just a few clicks, you can secure your choice of vehicle
                            and hit the road, ensuring a seamless and hassle-free experience
                            from start to finish.
                        </p>
                    </div>
                    <div className="about-values-item">
                        <div className="values-item-heading d-f align-center">
                            <div><img src="/images/about-values/4.png" alt="about-values4" /></div>
                            <h3 className="values-item-title">Customer Satisfaction</h3>
                        </div>
                        <p className="values-item-desc">
                            Our loyal customers trust Drivoxe for the excellence
                            of our service and the exquisite selection in our fleet.
                            From the moment you book to the final mile of your journey,
                            we are dedicated to providing top-notch service. We pride
                            ourselves on our responsive customer support, available 24/7
                            to assist you. Your satisfaction is our ultimate reward.
                        </p>
                    </div>
                </div>
            </section>
            <section className='about-work'>
                <p className="page-above text-center">How it works</p>
                <h2 className="page-title text-center">Simple Steps to Get the Car</h2>
                <div className="about-work-steps d-f">
                    <div>
                        <div className="steps-item d-f align-center">
                            <div className="steps-item-icon">
                                <img src={step1} alt="step1" />
                            </div>
                            <div>
                                <h3 className="steps-item-title">Select</h3>
                                <p className="steps-item-desc">
                                    Choose your desired car from our fleet.
                                </p>
                            </div>
                        </div>
                        <div className='steps-item-line'>
                            <img src="/images/about-work-step-line1.png" alt="about-work-step-line1" />
                        </div>
                    </div>
                    <div>
                        <div className="steps-item d-f align-center">
                            <div className='text-right'>
                                <h3 className="steps-item-title">Drive</h3>
                                <p className="steps-item-desc">
                                    Pick up your car and hit the road
                                </p>
                            </div>
                            <div className="steps-item-icon">
                                <img src={step3} alt="step3" />
                            </div>
                        </div>
                        <div className='steps-item-line'>
                            <img src="/images/about-work-step-line3.png" alt="about-work-step-line3" />
                        </div>
                    </div>
                    <div>
                        <div className='steps-item-line'>
                            <img src="/images/about-work-step-line2.png" alt="about-work-step-line2" />
                        </div>
                        <div className="steps-item d-f align-center">
                            <div className="steps-item-icon">
                                <img src={step2} alt="step2" />
                            </div>
                            <div>
                                <h3 className="steps-item-title">Book</h3>
                                <p className="steps-item-desc">
                                    Reserve your car online or through our app.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='steps-item-line'>
                            <img src="/images/about-work-step-line4.png" alt="about-work-step-line4" />
                        </div>
                        <div className="steps-item d-f align-center">
                            <div className='text-right'>
                                <h3 className="steps-item-title">Return</h3>
                                <p className="steps-item-desc">
                                    Bring the car back at the end of your rental period.
                                </p>
                            </div>
                            <div className="steps-item-icon">
                                <img src={step4} alt="step4" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='about-awards d-f jc-sb'>
                <div>
                    <p className="page-above">Achievements</p>
                    <h2 className="page-title">Let's See Our <br /> Celebrate <br /> Milestones</h2>
                </div>
                <div className="about-awards-box d-f jc-sb">
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/1.png" alt="about-awards1" /></div>
                        <h3 className="awards-item-title">Customer Choice Award</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/2.png" alt="about-awards2" /></div>
                        <h3 className="awards-item-title">Safety Drive Excellence</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/3.png" alt="about-awards3" /></div>
                        <h3 className="awards-item-title">Innovation Champion</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/4.png" alt="about-awards4" /></div>
                        <h3 className="awards-item-title">Sustainable Travel Partner</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/5.png" alt="about-awards5" /></div>
                        <h3 className="awards-item-title">Best Customer Support</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/6.png" alt="about-awards6" /></div>
                        <h3 className="awards-item-title">Business Growth Milestone</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/7.png" alt="about-awards7" /></div>
                        <h3 className="awards-item-title">Community Engagement</h3>
                    </div>
                    <div className="about-awards-item">
                        <div><img src="/images/about-awards/8.png" alt="about-awards8" /></div>
                        <h3 className="awards-item-title">Industry Leadership</h3>
                    </div>
                </div>
            </section>
            <section className='about-cta'>
                <h2 className="about-cta-title">Reserve Your Dream Car Today and Feel Best Experience Travel</h2>
                <a href="" className="about-cta-drive">Let's Drive with Us</a>
            </section>
        </>
    )
}

export default About