import { useEffect,useState } from "react";
import API from "../services/api";

export default function Dashboard(){
    const [recordTypes,setRecordTypes] = useState([]);
    const [newName,setNewName] = useState("");
    const [newType,setNewType] = useState("Number");
    const [error,setError] = useState("");


    useEffect(()=>{
        fetchRecordTypes();
    },[]);

    const fetchRecordTypes = async()=>{
        try {
            const res = await API.get("/api/record-types/all-records");
            setRecordTypes(res.data);

        }
        catch(err){
            setError("Failed to load Calendars");
        }
    };

    const createRecordType = async ()=>{
        try{
            await API.post("/api/record-types",{
                name:newName,
                type:newType
            });
            setNewName("");
            fetchRecordTypes();
        }
        catch(err){
            setError("Could not create record type");
        }
    }
    return(
        <div>
            <h2>Dashboard</h2>
            <h3>Create Streak</h3>
            <input placeholder="Name" value={newName} onChange={(e)=>setNewName(e.target.value)} />
            <select value={newType} onChange={(e)=>setNewType(e.target.value)}>
                <option>Number</option>
                <option>Text</option>
                <option>Boolean</option>
            </select>
            <button onClick={createRecordType}>Create</button>

            {error && <p style = {{color:"red"}}>{error}</p>}
            <h3>Your Record Types</h3>
            <ul>
                {
                    recordTypes.map((rt)=>(
                        <li key={rt.recordTypeId}>
                            {rt.name} ({rt.type})
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}