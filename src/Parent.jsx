import { useState } from "react";
function Parent(){
    const[name,setname]=useState(0)
    const[mark1,setmark1]=useState(10);
    const Changevalue=(a ,b)=>{
        setname("Jayanth")
        setmark1("1000")
            }
    return(
    <>
    
    <div>
        name:{name}<br>
        </br>
        sub:{mark1}
    </div>
    
    <Changevalue/>
    
    </>
    )
   
}
export default Parent