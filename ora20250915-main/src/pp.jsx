// App.jsx
import React from 'react';
import Kartya from './components/Kartya';
import styles from './App.module.css';

const App = () => {
  const szemelyek = [
    {
      nev: 'Tom Hanks',
      szulDatum: '1956-07-09',
      hely: 'Concord, USA',
      kep: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Tom_Hanks_TIFF_2019.jpg'
    },
    {
      nev: 'Lionel Messi',
      szulDatum: '1987-06-24',
      hely: 'Rosario, Argentína',
      kep: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Lionel_Messi_20180626.jpg'
    },
    {
      nev: 'Emma Watson',
      szulDatum: '1990-04-15',
      hely: 'Paris, Franciaország',
      kep: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Emma_Watson_2013.jpg'
    },
  ];

  return (
    <div className={styles.app}>
      {szemelyek.map((s, index) => (
        <Kartya 
          key={index}
          kep={s.kep}
          nev={s.nev}
          szulDatum={s.szulDatum}
          hely={s.hely}
        />
      ))}
    </div>
  );
};

export default App;
