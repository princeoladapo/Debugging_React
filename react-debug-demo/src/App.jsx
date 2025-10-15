import { useState } from 'react'
import Greeting from './components/Greeting'
import Counter from './components/Counter'
import './App.css'


export default function App() {
  const [name, setName] = useState('Dapo')

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <Greeting name={name} />
      <Counter />
    </div>
  )
}
