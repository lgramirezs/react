const StaticComponent = () => {
    const items = ["Manzana", "Banana", "Cereza"];

    return (
        <>
            <h1>Lista</h1>
            <h1 className="text-3xl font-bold underline">    Hello world!  </h1>
            <ul>
                {
                    items.map((item, index) => (
                        <li key={index} > {item} </li>
                    ))
                }
            </ul>
        </>
    )

}


export default StaticComponent