import { FaqsItem } from '../components'
import { FaqItemsList, subjects } from '../db/FaqsList'
import './css/Faqs.css'

const Faqs = () => {
    return (
        <>
            <main className='faqs-main'>
                <p className="page-breadcrumbs text-center">Home/Faqs</p>
                <h1 className="page-title text-center">Frequently Asked Questions</h1>
                <div className="faqs-main-pic">
                    <img src="/images/faqs-main.png" alt="faqs-main" />
                </div>
            </main>
            <div className="faqs-wr">
                <div className="faqs-content d-f jc-sb">
                    {
                        [0, 1, 2, 3].map((val) => {
                            return (
                                <div>
                                    <h3 className="faqs-bl-title">{subjects[val]}</h3>
                                    <div className="faqs-bl-box d-f">
                                        {
                                            FaqItemsList.filter((elem) => elem.subjectIndex === val).map((faq) => {
                                                return (
                                                    <FaqsItem
                                                        key={`faq${faq.id}`}
                                                        {...faq}
                                                    />
                                                )

                                            })
                                        }
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
                <div className="faqs-cta">
                    <h2 className="faqs-cta-title">Still Have Questions?</h2>
                    <p className="faqs-cta-desc">Contact Us for Assistance</p>
                    <a href="" className="faqs-cta-contact">Contact Us</a>
                </div>
            </div>
            
        </>
    )
}

export default Faqs