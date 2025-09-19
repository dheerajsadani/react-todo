import {useEffect, useState} from 'react';
import Component from './Component';

export default function App() {
  const [tab,setTab] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div style={{background:"pink" , height:"100vh", overflowY:"auto", overflowX:"hidden"} }>
    {!isVisible && <div style={{display: "flex", justifyContent:"center", alignItems:"center", height:"100vh"} }>
      <button onClick={() => setIsVisible(!isVisible) }>START</button>
    </div>}
    
    <div >
       {isVisible && <Component tab={tab} setTab={setTab}/>}
    </div>
    </div>
  )
}
