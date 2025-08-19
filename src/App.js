import logo from './logo.svg';
import React, { useState, useEffect } from 'react';
import feedback from './Components/feedback.jsx';
import Feedback1 from './Components/feedback1.jsx';
import Clock from './Components/Clock.jsx';
import Portfolio from './Components/Portfolio.jsx';
import NameRepeater from './Components/Namerepeater.jsx';     

import Pfp from './Components/Pfp.jsx';
import Colour from './Components/Colour.jsx';

import Counter from './Components/Counter.jsx'; 

import Validate from './Components/Mailvalidate.jsx';

import Sum from './Components/Sum.jsx';
import Rend from './Components/render.jsx';

import NotesApp from './Components/note.jsx';


function hello(){
  return(
    <div>
      <center> 
        <h1>Hello World</h1>
    <p>This is a simple React component.</p>
    <img src={logo} alt="logo" style={{ width: '100px', height: '100px' }} />
    <a href="https://hianime.bz" target="_blank" rel="noopener noreferrer">
      Visit React
    </a>
      </center>
  </div>
  );
};

export default function App() {
  return (
    <div className="App">
      <NotesApp />
    </div>
  );
}













