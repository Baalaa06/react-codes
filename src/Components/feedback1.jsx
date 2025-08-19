import React,{useState} from "react";

export default function Feedback1()
{
    const [name, setName] = useState('');
    const [feedback, setFeedback] = useState('');

    return(
        <div>
            <h2>Feedback Form</h2>
            <form>
                Name:<input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
                <br></br>
                <br></br>
                Feedback:<textarea value={feedback} onChange={(e)=>setFeedback(e.target.value)} required></textarea>
                <br></br>
                <br></br>
                <button type="submit" onClick={()=>alert("Submitted Danke!!")}>Submit</button>
            </form>
        </div>
    )
}