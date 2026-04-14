import logoimage from '../../assets/carbatteryicon.png'
import Navigation from '../Navigation'
import styles from './header.module.css'
const Header = () => {
  return (<>
  <div className={styles.section}>
    <div className ={styles.logowrapper}>
      <img src={logoimage} className ={styles.logo} alt="RePower Logo"></img>
      <p className={styles.title}>RePower</p>
    </div>
    <div><Navigation/></div>
  </div>
 
  </>)
}
export default Header