import React,{useState} from "react";
function BgChanger() {
    const [bgColor,setBgColor]=useState({"clr":"black",
        "padding":"30px"})
        function changeClr(p){
            setBgColor({...bgColor,clr:p})
        }

    return(
        <div style={{backgroundColor:bgColor.clr,padding:bgColor.padding}}>
            <button onClick={()=>changeClr("red")}>Red</button>
            <button onClick={()=>changeClr("green")}>Green</button>
            <button onClick={()=>changeClr("yellow")}>Yellow</button>
            <button onClick={()=>changeClr("orange")}>Orange</button>
        </div>
    )
}
export default BgChanger