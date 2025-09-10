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