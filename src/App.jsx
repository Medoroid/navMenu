import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import SideMenu from './components/SideMenu/SideMenu'
function App() {
  // const [count, setCount] = useState(0)
     let [sideMenuBtn, setSideMenuBtn] = useState(false)
  return (<>
  <Navbar  sideMenuBtn={sideMenuBtn} setSideMenuBtn={setSideMenuBtn}/>
  <SideMenu sideMenuBtn={sideMenuBtn} setSideMenuBtn={setSideMenuBtn} />
  </>

  )
}

export default App
