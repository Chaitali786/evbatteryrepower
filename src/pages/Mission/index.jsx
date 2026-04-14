import styles from './mission.module.css';

const Mission = () => {
  const pillars = [
    { 
      title: "Responsible Collection", 
      desc: "We identify retired EV batteries that still have 70-80% capacity remaining." 
    },
    { 
      title: "Smart Re-Engineering", 
      desc: "Our BMS technology stabilizes these cells for stationary energy storage." 
    },
    { 
      title: "Community Power", 
      desc: "Deploying reliable power to hospitals and schools in energy-poor regions." 
    }
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Battery Second Life</h1>
        <p className={styles.subtitle}>
          An EV battery's journey doesn't end on the road. We repurpose "retired" 
          cells to provide life-saving energy storage for those who need it most.
        </p>
      </header>

      <div className={styles.grid}>
        {pillars.map((item, index) => (
          <div key={index} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDesc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mission;