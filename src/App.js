import { useState } from "react";


function App() {

  const[display, setdisplay] = useState("");

  const handleClick=(val)=>{
   
   if(val == "AC"){
    setdisplay("");
    return;
   }

   if(val == 'DEL'){
    setdisplay(display.slice(0,-1));
    return;
   }

   if(val == "="){
    try{
      setdisplay(eval(display).toString());
    }
    catch{
      setdisplay("Syntax Errorrrr!!")
    }
    return;
   }
   if(display == "Syntax Errorrrr!!") {
     setdisplay("")
     return;
    }
   setdisplay(display+val)
    
  }

  const buttons = [
    "AC", "DEL", "=", "%",
    "1", "2", "3", "+",
    "4", "5", "6", "-",
    "7", "8", "9", "*",
    "0", ".", "00", "/"
  ];

  return(
    <>
     
     <div className="body">
     
     <div className="Cal-container">

      
      <input placeholder="00" value={display} />
      

      <div className="Operay">

       {buttons.map((btn) => (
          <button className="name"
            key={btn}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}

      </div>
       
     </div>

    </div>
      
    </>
  );

  
}

export default App;
