import { useState } from "react"
const NameForm = () => {
    const [name, setName] = useState("")
    return (
        <>
            <form>
                <input type="text"
                    placeholder="Nombre"
                    value={name}
                    name="name"
                    id="name"
                    onChange={(event) => { setName(event.target.value) }} />
                <div>Valor:</div>
                <p> {name} </p>
            </form>
        </>
    )
}

export default NameForm