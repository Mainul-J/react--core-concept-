import { useState } from "react"


export default function Count (){
    const [count , setCount] = useState(0);

    const handleAdd = () =>{
        const newCount =count+1;
        setCount(newCount);
    }
    const countStyle ={
        border:'2px solid yellow'
    }
    return(
        <>
        <h1>
            hi
        </h1>
        <div style={countStyle}>
            <h3> count : {count}</h3>
            <button onClick={handleAdd}>Add</button>
        </div>
        </>
    )
}