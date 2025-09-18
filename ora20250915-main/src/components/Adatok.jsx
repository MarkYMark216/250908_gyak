import React from "react";
import "../Adatok.css";  

const Adatok = ({ nev, szulDatum, hely }) => {
  return (
    <div className="adatok">
      <p><strong>Név:</strong> {nev}</p>
      <p><strong>Születési dátum:</strong> {szulDatum}</p>
      <p><strong>Hely:</strong> {hely}</p>
    </div>
  );
};

export default Adatok;
