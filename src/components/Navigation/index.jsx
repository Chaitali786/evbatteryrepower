import {NavLink} from 'react-router-dom'
import {useState} from 'react'
import styles from './navigation.module.css'
const Navigation = () => {
  const [isOpen,setIsOpen] = useState(false)
  console.log("ISOpen on page load " ,isOpen)
  
  return (
  <div className={styles.section}>
   <button  onClick={()=>setIsOpen(!isOpen)}>
      {console.log("is open on button click",isOpen)}
      {isOpen ?" X " : "\u2630"}
    </button>
   <nav className={`${styles.nav} ${isOpen ? styles.active :""}`} >
        <NavLink  className={styles.navItem} to="/">Home </NavLink> 
        <NavLink  className={styles.navItem} to="/mission">Mission </NavLink>
        <NavLink  className={styles.navItem} to="/monitor">Monitor </NavLink>
   </nav>
  </div>)
}
export default Navigation