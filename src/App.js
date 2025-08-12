import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NC, SC, UC } from './data/passChar';


function App() {
  let [uppercase, setUppercase]=useState(false)
  let [lowercase, setLowercase]= useState(false)
  let [number, setNumber]= useState(false)
  let [symbol, setSymbol]= useState(false)
  let [passwordlen, setPasswordlen] = useState(10)
  let [fpass, setFpass]=useState(' ')

  let createPassword = ()=>{
    let finalpass=''
    let charSet=''
    if(uppercase || lowercase || number || symbol)
    {
      if(uppercase) charSet+=UC;
      if(lowercase) charSet+=LC;
      if(number) charSet+=NC;
      if(symbol) charSet+=SC;
      
      for(let i=0;i<passwordlen;i++)
      {
        finalpass+=charSet.charAt(Math.floor(Math.random()*charSet.length))
      }
      setFpass(finalpass)

    }
    else{
      alert("Check atleast one Chechkbox !")
    }
  }
  let copyPass=()=>{
    navigator.clipboard.writeText(fpass)
  }

  return (
    <>
      <div className='passwordBox'>
        <h3>Password Generator</h3>
        <div className='passwordBoxin'>
          <input type='text' value={fpass} /> <button onClick={copyPass}>Copy</button>
        </div>
        <div className='passlengh'>
          <label>Password length (Max: 20, Min :10)</label>
          <input type='number'max={20} min={10} value={passwordlen} onChange={(event)=>setPasswordlen(event.target.value)} />
        </div>
        <div className='passlengh'>
          <label>Include uppercase letters</label>
          <input type='checkbox' checked={uppercase}  onChange={()=>setUppercase(!uppercase)}/>
        </div>
        <div className='passlengh'>
          <label>Include lowercase letters</label>
          <input type='checkbox' checked={lowercase} onChange={()=>setLowercase(!lowercase)} />
        </div>
        <div className='passlengh'>
          <label>Including Numbers</label>
          <input type='checkbox' checked={number} onChange={()=>setNumber(!number)}/>
        </div>
        <div className='passlengh'>
          <label>Including symbols</label>
          <input type='checkbox' checked={symbol} onChange={()=>setSymbol(!symbol)} />
        </div>
        <button className='btn' onClick={createPassword}>
          Generate Password
        </button>
      </div>
    </>

  );
}

export default App;
