function Card({value,c}) {

    console.log("Value", value);

    return (
        <div>
            <h2>{value}</h2>
            <h2>{c}</h2>
        </div>
    )
}

export default Card