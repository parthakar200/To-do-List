

export function Print(props){
    
    
    return (
        <div className="border border-1 text-start px-2 py-1 d-flex justify-content-between align-items-center rounded">
            <h5 className="text-secondary">{props.value}</h5>
            <i className="bi bi-trash3 ms-2 " onClick={()=>{
                props.dlt(props.idx);
            }} style={{cursor:"pointer"}}></i>
        </div>
        
    )
}