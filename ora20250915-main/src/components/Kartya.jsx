import React from "react";
import Adatok from "./Adatok.jsx";
import "../Adatok.css";

const Kartya = ({ kep, nev, szulDatum, hely }) => {
  return (
    <div className="kartya">
      <img src={kep} alt={nev} className="kep" />
      <Adatok nev={nev} szulDatum={szulDatum} hely={hely} />
    </div>
  );
};

export default Kartya;
