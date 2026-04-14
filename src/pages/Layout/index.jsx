import { Outlet } from "react-router-dom"
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import styles from './layout.module.css'
const Layout =() =>{
  return(
    <>
    
    <div className = {styles.appwrapper}>
    <Header/>
    <div className={styles.main}>
                  <Outlet />
              </div>
    </div>
    <Footer/>
  </>
  )
}
export default Layout