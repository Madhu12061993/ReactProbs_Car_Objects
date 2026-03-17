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
    carImage: 'https://images.pexels.com/photos/995232/pexels-photo-995232.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 39990,
    carImage:'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'Honda',
    model: 'Civic',
    year: 2021,
    price: 24000,
    carImage: 'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'Ford',
    model: 'Mustang',
    year: 2022,
    price: 55000,
    carImage:'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'BMW',
    model:' X5',
    year: 2023,
    price: 65000,
    carImage: 'https://images.pexels.com/photos/712618/pexels-photo-712618.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'Audi',
    model: 'A4',
    year: 2022,
    price: 42000,
    carImage: 'https://images.pexels.com/photos/241316/pexels-photo-241316.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
  {
    name: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    price: 48000,
    carImage: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'Hyundai',
    model: 'Elantra',
    year: 2021,
    price: 21000,
    carImage: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name: 'Kia',
    model: 'Sportage',
    year: 2022,
    price: 26000,
    carImage: 'https://images.pexels.com/photos/381228/pexels-photo-381228.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    name:"Chevrolet",
    model: "Malibu",
    year: 2021,
    price: 23000,
    carImage: 'https://images.pexels.com/photos/261986/pexels-photo-261986.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  }
]
function App() {
  return (
    <div className='container'>
      <div className='row '>
      {objet.map((value , index) => (
        <div className='col-4 mt-3'>
        <ObjProbs values={value}  /> 
        </div>
      )
       )}
    </div>

       </div>
    // </div>
     );
}

export default App;
