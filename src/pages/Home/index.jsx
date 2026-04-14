
import styles from './home.module.css'
import {Link} from 'react-router-dom'
const Home =()=>{
  
  return (<>
   <div className={styles.section}>
    <div className ={styles.ctaTextContainer}>
      <p>Give  EV  Batteries </p>
      <p className = {styles.ctatext}>A second life</p>
      <p className ={styles.ctaTextSubTitle}>We transform retired electric vehicle cells into high performance energy 
        storage for hospitals and communities in need.</p>
      <Link to="/fleet" className={styles.explore}> 
        Explore Fleet Packs 
      </Link>
    </div>
    <div className = {styles.heroImage} ></div>
    </div>
  </>)
}
export default Home 