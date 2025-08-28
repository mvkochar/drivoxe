import classes from './CarCard.module.css'

type CarCardProps = {
    id: number
    image: string
    title: string
    price: number
}

const CarCard = ({ id, image, title, price }: CarCardProps) => {
    return (
        <div className={classes.car_card}>
            <div><img src={image} alt={`car${id}`} width={256}/></div>
            <h3 className={classes.car_card_title}>{title}</h3>
            <div className={classes.car_card_bottom}>
                <dl>
                    <dt>Starting at</dt>
                    <dd>${price}/day</dd>
                </dl>
                <a href="" className={classes.car_card_rent}>Rent</a>
            </div>
        </div>
    )
}

export default CarCard