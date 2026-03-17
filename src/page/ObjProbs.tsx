import React from 'react'
import { Objret } from '../App'


interface carProbs {
    values: Objret
}
const ObjProbs = ({ values }: carProbs) => {
    return (
        <>
            <div>
                <div className="card ">
                    <img src={values.carImage} className="card-img-top" alt={values.name} />
                    <div className="card-body">
                        <h4 className='text-warning card-text'>{values.model}</h4>
                        <h4 className='card-text'>{values.name}</h4>
                        <h4 className='card-text'>{values.price}</h4>
                        <h4 className='card-text'>{values.year}</h4>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ObjProbs