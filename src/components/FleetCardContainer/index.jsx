import styles from './fleetcardcontainer.module.css'
import useFetch from '../../Hooks/useFetch'

const FleetCardContainer= ({car}) =>{
  
  const attributes = car.bms_attributes
  const imageUrl = attributes.image_url
  console.log("Image URL IS ",imageUrl)
  return (
  <>
  <div className = {styles.cardContainer}>
    <div className={styles.imageWrapper}>
       <img 
          src={imageUrl} 
          alt="Fleet Pack" 
          
        />
      </div>
      <div className={styles.carDetailWrapper}>
      <p>{car.make}</p>
      </div>
    
  </div>
  </>)
}
export default FleetCardContainer