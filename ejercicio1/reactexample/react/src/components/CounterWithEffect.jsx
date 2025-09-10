import { useEffect, useState } from "react"
const counterWithEffect = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(`El contador cambió a ${count}`)
    }, [count])

    return (
        <div>
            <p> {count} </p>
            <button onClick={() => { setCount(count + 1) }} >Increase</button>
        </div>
    )
}

export default counterWithEffect