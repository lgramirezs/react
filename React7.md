# Estilos en React 

En react se debe usar className 

Se puede modularizar clases de css para componentes de react 

Un ejemplo sencillo 

componente card 

import styles from "./Card.modules.css"

const Card = () = {
    return (
        <div className={styles.card}>
          <Counter></Counter>
        </div>
    )
}

export default Card;

card es una clase del archivos Card.modules.css

Podríamos utilizar estilos en línea de la forma 

    <div style={{color: blue}}>
        <Counter></Counter>
    </div>