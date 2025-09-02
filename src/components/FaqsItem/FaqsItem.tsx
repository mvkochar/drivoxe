import React from 'react'
import classes from './FaqsItem.module.css'

type FaqsItemProps = {
    question: string
    answer: string
}

const FaqsItem = ({question, answer}: FaqsItemProps) => {
    const [showAnswer, setShowAnswer] = React.useState(false)
    const handleAnswer = () => {
        setShowAnswer((prevState) => {
            return (
                !prevState
            )
        })
    } 

  return (
    <div className={showAnswer ? classes.faq_item__active : classes.faq_item}>
        <div className={classes.faq_item_top}>
            <p className={classes.faq_item_question}>{question}</p>
            <button className={classes.faq_item_btn} onClick={handleAnswer}>
                <img src={showAnswer ? "/images/arrow-up.png" : "/images/arrow-down.png"} alt="arrow" />
            </button>
        </div>
        <p className={classes.faq_item_answer}>{answer}</p>
    </div>
  )
}

export default FaqsItem