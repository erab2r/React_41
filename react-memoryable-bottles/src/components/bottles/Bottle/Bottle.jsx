import React from 'react';
import './Bottle.css';

const Bottle = ({bottle}) => {
    const { img,name,price,stock} = bottle;
    return (
        <div className='card bottle'>
             <img src={img} alt="" />
             <h3>{name}</h3>
             <p>$ {price.toFixed(2)}</p>
             <p>{stock} remaining</p>
             <button>Buy Now</button>
        </div>
    );
};

export default Bottle;