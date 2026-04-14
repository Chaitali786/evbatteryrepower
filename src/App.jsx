
import Home from './pages/Home'
import FleetPacks from './pages/FleetPacks'
import Mission from './pages/Mission'
import Monitor from './pages/Monitor'
import Layout from './pages/Layout'
import FleetCard from './pages/FleetCard'
import {Routes,Route} from 'react-router-dom'

function App() {
 return (
    <>
    <Routes>
      <Route element={<Layout/>}>
         <Route path="/" element={<Home/>}/>
         <Route path="/fleet" element={<FleetPacks/>}/>
         <Route path="/fleet/:id" element={<FleetCard/>}/>         
         <Route path="/mission"element={<Mission/>}/>
         <Route path="/monitor"element={<Monitor/>}/>
      </Route>
    </Routes>
    
      
    </>
  )
}

export default App
