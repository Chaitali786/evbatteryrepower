import useFetch from '../../Hooks/useFetch';
import styles from './monitor.module.css';

const Monitor = () => {
  const data = useFetch();

  if (!data) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      <h1>Vehicle Monitor</h1>
      
      
      <div className={styles.headerRow}>
        <span>Vehicle</span>
        <span>SOC</span>
        <span>Status</span>
      </div>

      
      {data.map((car) => (
        <div key={car.id} className={styles.carRow}>
          <div className={styles.info}>
            <p className={styles.name}>{car.make} {car.model}</p>
            <p className={styles.id}>ID: {car.id.slice(0, 5)}</p>
          </div>

          <div className={styles.batterySection}>
            <div className={styles.batteryBar}>
              <div 
                className={styles.fill} 
                style={{ width: `${car.bms_attributes?.soc}%` }}
              ></div>
            </div>
            <span>{car.bms_attributes?.soc}%</span>
          </div>

          <div className={styles.status}>
            Connected 
          </div>
        </div>
      ))}
    </div>
  );
};

export default Monitor;