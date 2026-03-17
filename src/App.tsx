import React from 'react';
import './App.css';
import ObjProbs from './page/ObjProbs';


export interface Objret {
  name:string,
  model:string,
  year:number,
  price: number,
  carImage:string
}

const objet : Objret[] = [
  {
    name: 'Toyota',
    model: 'Camry',
    year: 2022,
    price: 27000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/2018_Toyota_Camry_XSE_front_3.29.18.jpg'
  },
  {
    name: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 39990,
    carImage:' https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_Model_3_parked%2C_front_driver_side.jpg'
  },
  {
    name: 'Honda',
    model: 'Civic',
    year: 2021,
    price: 24000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/2019_Honda_Civic_SR_VTEC_CVT_1.0_Front.jpg'
  },
  {
    name: 'Ford',
    model: 'Mustang',
    year: 2022,
    price: 55000,
    carImage:' https://upload.wikimedia.org/wikipedia/commons/1/19/2018_Ford_Mustang_GT_5.0.jpg'
  },
  {
    name: 'BMW',
    model:' X5',
    year: 2023,
    price: 65000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/BMW_G05_IMG_3545.jpg'
  },
  {
    name: 'Audi',
    model: 'A4',
    year: 2022,
    price: 42000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Audi_A4_B9_front.jpg'
    },
  {
    name: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    price: 48000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/2019_Mercedes-Benz_C_300_Automatic_2.0.jpg'
  },
  {
    name: 'Hyundai',
    model: 'Elantra',
    year: 2021,
    price: 21000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/2021_Hyundai_Elantra.jpg'
  },
  {
    name: 'Kia',
    model: 'Sportage',
    year: 2022,
    price: 26000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/2022_Kia_Sportage.jpg'
  },
  {
    name:"Chevrolet",
    model: "Malibu",
    year: 2021,
    price: 23000,
    carImage: 'https://upload.wikimedia.org/wikipedia/commons/7/75/2019_Chevrolet_Malibu_RS.jpg'
  }
]
function App() {
  return (
    <div className="App">
      {objet.map((value , index) => (
        <ObjProbs values={value}  /> 
      )
       )}
    </div>
  );
}

export default App;
