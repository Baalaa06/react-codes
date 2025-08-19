import React from 'react';

const products=[{title:'cabbage',isfruit:false,price:20},
                {title:'apple',isfruit:true,price:30},  
                {title:'banana',isfruit:true,price:40},
                {title:'carrot',isfruit:false,price:50},
            ];
export default function shopping(){
  const items=products.map(product=>
      <li key={product.title} style={{color:product.isfruit?'green':'red'}}>
        {product.title} {product.isfruit ? '(fruit)' : '(not fruit)'}
        <br></br>
        {product.price}
      </li>
  );
  return (
      <div>
        <h1>Shopping List</h1>
        <ul>{items}</ul>
      </div>
  );
}