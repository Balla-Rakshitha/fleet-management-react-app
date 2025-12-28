import {
    useState, useCallback
} 
from"react";
import FleetCard from "./FleetCard";
export default function Admin() {
    cont [FileList, setlist] = useState({reg:" ", cat:" ", driver:" "});
    const add = () => {
        if(!form.reg || !form.cat || !form.driver)
            return alert("Fill all");
        setList([...list, { ...form, id: Date.now(), avail:true}]);
        setForm({ reg:" ", cat: " ",driver: " "});
    }
};
    const update = useCallback(id=> {
        const d = promt("Driver name");
        if(!d?. trim()) 
            return;
        setlist(p=>p.map(x=>x.id===id?{...x,driver:d}:x));
}, []);
    const toggle = useCallback(id => setList(p=>p.map(x=>x.id===id?{...x,avail:!x.avail}:x)), []);
    const del = useCallback(id => {
        if(confirm("Delete?"))
            setlist(p=>p.filter(x=>x.id!==id));
    }, []);
    return (
        <>
    <input placeholder=" Reg No" value={ form.reg} onChange={e=> setForm({...form, reg:e.target.value})} />
    <select onChange={e=>setForm({...form, cat:e.target.value})}
        value={form.cat}>
        <option value=""> Category</option>
        <option value="Auto"> Auto</option><option value="Car"> Car</option>
        <option value="Truck"> Truck</option>
        <option value="Bus"> Bus</option>
        </select>
        <input placeholder=" Driver"value={ form.driver}onChange={ e=> setForm({...form,driver:e.target.value})} />
        <button onClick={add}> Add Fleet</button>
        {list.map(f=>(<FleetCard key={f.id} f={f} u={update} t={toggle} d={del} />
    ))}
    </>
    );

        