import {Outlet,useParams} from 'react-router-dom'
import useFetch from '../../Hooks/useFetch'
import styles from './fleetcard.module.css'
const FleetCard = () => {
  const { id } = useParams();
  const carCard = useFetch(id);
  const attributes = carCard.bms_attributes;

  if (!carCard || !attributes) {
    return <div> Accessing Secure Data...</div>;
  }
  
  const attributesArray = Object.entries(attributes)
  console.log("Attributes Array is :" ,attributesArray)
  //console.log("Value Of SOC is ",attributesArray[0])
  
  return (
    <div className={styles.contentFlex}>
      <div className={styles.bmsArrayBox} >
        {attributesArray.map((item, index) => (
  <div key={index}>
    {item[0] === 'image_url' ? null : (
      
      <p className={styles.attributeRow}>
        <span className={styles.attrLabel}>{item[0]}</span>
        <span className={styles.attrValue}>{item[1]}</span>
      </p>
    )}
  </div>
))}
      </div>      
        <div className={styles.imageBox}>
       <img src={attributes.image_url} alt="Car" />
        </div>
      <Outlet />
    </div>
  );
};
export default FleetCard