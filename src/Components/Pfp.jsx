import React, { StrictMode } from 'react';

const user={
  name:'Bala',
  imageurl:'https://i.pinimg.com/736x/4c/6f/b8/4c6fb8799f6570790d3fce35e69870e1.jpg',
  imagesize:90,
};

export default function profile(){
  return (
    <div>
      <center>
        <h1>Profile</h1>
        <img src={user.imageurl} alt={user.name} style={{ width: user.imagesize*2, height: user.imagesize*4 }}/>
        <p>Name: {user.name}</p>
      </center>
    </div>
  );
}
