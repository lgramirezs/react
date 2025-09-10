import { useState } from 'react'
import Card from './components/Card'
import NameForm from './components/NameForm'
import Counter from './components/Counter'
import ToggleButton from './components/ToggleButton'
import CounterWithEffect from './components/CounterWithEffect'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const items = ["item1", "item2", "item3"];
  const description = "Prueba";

  return (
    <>
      <p className="text-xl underline font-extrabold">    Hello world!  </p>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Card title="hola" description={description}></Card>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <div>
        <h2>Prueba de mi componente contador</h2>
        <div>
          <Counter></Counter>
        </div>
      </div>

      <div>
        <ToggleButton></ToggleButton>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <div>
        <NameForm></NameForm>
      </div>

      <div>
        <CounterWithEffect></CounterWithEffect>
      </div>
    </>
  )
}

export default App
