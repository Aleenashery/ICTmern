import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Signup2 from './components/Signup2'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import StateBasic from './components/StateBasic'
import Name from './components/Name'
import Api from './components/api'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <br /><br /><br /><br />
<h1>welcome</h1>
<NavBar/>
<Routes>
<Route path='/' element={<Login />} />
<Route path='/S' element={<Signup />} />
<Route path='/State' element={<StateBasic/>}/>
<Route path='/Name' element={<Name/>}/>
<Route path='/Api' element={<Api/>}/>
</Routes>
 </>
  )
}

export default App
