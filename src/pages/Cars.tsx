import { CarCard } from '../components'
import CarsList from '../db/CarsList'
import './css/Cars.css'

const Cars = () => {
    return (
        <>
            <main className='cars-main'>
                <p className="page-breadcrumbs text-center">Home/Cars</p>
                <h1 className="page-title text-center">Our Impressive Fleet</h1>
                <div className="cars-main-pic">
                    <img src="/images/cars-main.png" alt="cars-main" />
                </div>
            </main>
            <div className="cars-wr">
                <div className="d-f jc-sb align-center">
                    <p className="cars-search-results">Showing 1-9 of 24 results</p>
                    <form className="cars-search-fm d-f">
                        <select name="carsSort">
                            <option value="default">Default Sorting</option>
                        </select>
                        <div className="input-wr d-f jc-sb align-center">
                            <input type="text" name='carsQuery' placeholder='Search Your Pick Car....' />
                            <button type="button" className='btn-clear d-b'>
                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_89_1474)">
                                        <path d="M13.8672 13.7745L10.2526 10.2177C11.1991 9.18927 11.7807 7.82921 11.7807 6.33261C11.7803 3.1311 9.14327 0.536133 5.89013 0.536133C2.63699 0.536133 0 3.1311 0 6.33261C0 9.53412 2.63699 12.1291 5.89013 12.1291C7.29571 12.1291 8.58488 11.6429 9.59751 10.8347L13.2261 14.4055C13.4029 14.5797 13.6899 14.5797 13.8668 14.4055C14.044 14.2313 14.044 13.9486 13.8672 13.7745ZM5.89013 11.2373C3.13762 11.2373 0.906279 9.04138 0.906279 6.33261C0.906279 3.62384 3.13762 1.42795 5.89013 1.42795C8.64266 1.42795 10.874 3.62384 10.874 6.33261C10.874 9.04138 8.64266 11.2373 5.89013 11.2373Z" fill="#222222" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_89_1474">
                                            <rect width="14" height="14" fill="white" transform="translate(0 0.536133)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>
                <div className="cars-content d-f jc-sb">
                    <div className="cars-box d-f jc-sb">
                        {
                            CarsList.map((car) => {
                                return (
                                    <CarCard
                                        key={`car${car.id}`}
                                        {...car}
                                    />
                                )
                            })
                        }
                    </div>
                    <aside className='cars-sidebar d-f'>
                        <div>
                            <h4 className="sidebar-bl-title">Popular cars</h4>
                            <div className="cars-popular d-f">
                                <div className="cars-popular-item d-f">
                                    <div><img src="/images/cars-popular1.png" alt="cars-popular1" /></div>
                                    <h5 className="popular-item-title">Stellar Orion Hybrid $39/day</h5>
                                </div>
                                <div className="cars-popular-item d-f">
                                    <div><img src="/images/cars-popular2.png" alt="cars-popular2" /></div>
                                    <h5 className="popular-item-title">Zephyr A4 Stratos $79/day</h5>
                                </div>
                                <div className="cars-popular-item d-f">
                                    <div><img src="/images/cars-popular3.png" alt="cars-popular3" /></div>
                                    <h5 className="popular-item-title">Equinox F-Eclipse $109/day</h5>
                                </div>
                                <div className="cars-popular-item d-f">
                                    <div><img src="/images/cars-popular4.png" alt="cars-popular4" /></div>
                                    <h5 className="popular-item-title">Zenith Tempest $129/day</h5>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="sidebar-bl-title">Categories</h4>
                            <div className="cars-categories-box d-f">
                                <ul className="cars-categories-list">
                                    <li>Hatchback</li>
                                    <li>Coupe</li>
                                    <li>Station Wagon</li>
                                    <li>Micro Car</li>
                                    <li>Pickup</li>
                                    <li>SUV</li>
                                    <li>Convertible</li>
                                </ul>
                                <ul className="cars-categories-list">
                                    <li>City Car</li>
                                    <li>Vintage</li>
                                    <li>Sports</li>
                                    <li>Minivan</li>
                                    <li>Sedan</li>
                                    <li>MPV</li>
                                    <li>Grand Tourer</li>
                                </ul>
                            </div>
                        </div>
                        <div>
                            <h4 className="sidebar-bl-title">Tags</h4>
                            <p className="cars-tags">
                                Affordable <span>/</span> Popular cars <span>/</span> Van Sedan
                                <span>/</span>  Family Car <span>/</span> Vintage
                            </p>
                        </div>
                    </aside>
                </div>
                <div className="cars-pagination d-f align-center">
                    <button className='btn-clear d-b'>
                        <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.62496 9.03617C5.62496 8.89231 5.67995 8.74831 5.78978 8.63848L11.4148 3.01348C11.6346 2.79368 11.9905 2.79368 12.2102 3.01348C12.4298 3.23328 12.4299 3.5892 12.2102 3.80886L6.98284 9.03617L12.2102 14.2635C12.4299 14.4833 12.4299 14.8392 12.2102 15.0589C11.9904 15.2785 11.6344 15.2787 11.4148 15.0589L5.78978 9.43386C5.67995 9.32403 5.62496 9.18003 5.62496 9.03617Z" fill="#222222" />
                        </svg>
                    </button>
                    <p className="pagination-num pagination-num__active">1</p>
                    <p className="pagination-num">2</p>
                    <p className="pagination-num">3</p>
                    <button className='btn-clear d-b'>
                        <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.375 9.0361C12.375 9.17996 12.3201 9.32396 12.2102 9.43379L6.58522 15.0588C6.36543 15.2786 6.0095 15.2786 5.78985 15.0588C5.57019 14.839 5.57005 14.4831 5.78985 14.2634L11.0172 9.0361L5.78985 3.80879C5.57005 3.58899 5.57005 3.23307 5.78985 3.01341C6.00964 2.79375 6.36557 2.79361 6.58522 3.01341L12.2102 8.63841C12.3201 8.74824 12.375 8.89224 12.375 9.0361Z" fill="#222222" />
                        </svg>
                    </button>
                </div>
                <div className="cars-cta">
                    <p className="cars-cta-above">Find Your Perfect Ride</p>
                    <h2 className="cars-cta-title">Explore Our Fleet and Book Your Dream Car Today!</h2>
                    <a href="" className="cars-cta-drive">Let's Drive with Us</a>
                </div>
            </div>
        </>
    )
}

export default Cars