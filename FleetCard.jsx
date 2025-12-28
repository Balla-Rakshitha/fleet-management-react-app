import React from"react";
export default React.memo(function FleetCard({ f, u, t, d}){
    return(
        <div>
        <img src="https://via.placeholder.com/100"alt="vehicle"/>
       <p>{f.reg}</p> 
         <p>{f.cat}</p>
        <p>{f.driver}</p>
        <p>{f.avail ? "Available" : "Not Available"}</p>
        <button onClick={()=> u(f.id)}>Update</button>
        <button onClick={()=> t(f.id)}>Toggle</button>
        <button onClick={()=> d(f.id)}>Delete</button>
        </div>
    );
});