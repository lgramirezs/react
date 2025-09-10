# Evento sinteticos en React

- Se escriben en camel Case

## onClick 

    import { useState } from "react";

    const ToggleButton = () => {
        const [active, isActive] = useState(false)
        return (
            <>
                <button onClick={() => { isActive(!active) }} >Toggle</button>
                <div>{active ? "Activo" : "Inactivo"}</div>
            </>
        )
    }

    export default ToggleButton;

## onChange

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
