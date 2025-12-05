import { useEffect, useState } from "react";
import { Print } from "./print";

export function TodoList(){

    const [value, setValue] = useState('');

    const [print, setPrint] = useState([]);

    const formSubmit = (e)=>{
        e.preventDefault();

        if(!(value.trim().length===0)){
            setPrint([...print,value]);
        }
        setValue('');
    }

    const deleteData = (idx)=>{
        const dlt = [...print];
        dlt.splice(idx,1);
        setPrint([...dlt]);
        
    }

    const [isActive, setIsActive] = useState(false);

    

    const deleteAll = print.length>1?<button  className="btn btn-outline-danger" style={{ transform: isActive ? "scale(0.6)" : "scale(1)"}} onClick={()=>{
        setIsActive(true);
        setIsActive(true);
        setPrint([]);
    }}>Clear All</button>:'';

    useEffect(()=>{
        setIsActive(false);
    },[isActive])

    return (
        <div className="card border border-2 d-flex flex-column gap-3">
            <form action="" onSubmit={formSubmit}>
                <input type="text" placeholder="Enter your List" className="form form-control border" value={value} onChange={(e)=>{
                        setValue(e.target.value);
                }}/>
                
            </form>
            {
                print.map((ele,idx)=>{
                    return (
                       <Print value={ele} key={idx} idx={idx} dlt={deleteData}/>
                    )
                })
            }
            {
              deleteAll  
            }
        </div>
    )
}