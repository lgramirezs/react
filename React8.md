# Styled-components

Utilizar lógica y estilos al mismo tiempo a través de una libreria 

    # with npm
    npm install styled-components

Componente Button.jsx

const StyleButton = styled.button`
    background-color: ${(props) = props.color ? "blue" : "gray"};

`

import styled from "styled-components"
const Button  = ({children, color }) = {
    return ( 
          <StyleButton color={color}> {children} </StyleButton>
    )
}

export default Button
