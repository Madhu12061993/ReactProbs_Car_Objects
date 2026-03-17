import React from 'react'
import { Objret } from '../App'


interface carProbs {
    values : Objret
}
const ObjProbs = ({values} : carProbs) => {
  return (
    <>
    <h4>{values.carImage}</h4>
    <h4>{values.model}</h4>
    <h4>{values.name}</h4>
    <h4>{values.price}</h4>
    <h4>{values.year}</h4>

    </>
  )
}

export default ObjProbs