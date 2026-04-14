import {NavLink,Outlet} from 'react-router-dom'
import useFetch from '../../Hooks/useFetch'
import FleetCardContainer from '../../components/FleetCardContainer'
import styles from './fleetpacks.module.css'
const FleetPacks = () => {
  
  const data = useFetch()
  return(<>
  
  
  <div className = {styles.carCardsWrapper}>
    {
    data && data.map((car,index)=>(
    <NavLink to={`/fleet/${car.id}`} key={car.id}>
      <FleetCardContainer car={car}/>
    </NavLink>
  ))
    }
  </div>
 
 
  </>)
}
export default FleetPacks