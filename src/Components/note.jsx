import React,{useState,useRef} from "react";

function withLogger(WrappedComponent)
{
    return function EnhancedComponent(props)
    {
        const logAction=(message)=>{
            console.log(message);
        };
        return <WrappedComponent {...props} logAction={logAction}/>

    };
}

function NotesApp({logAction})
{
    const[notes,setNotes]=useState([]);
    const[editind,setEditind]=useState(null);
    const noteInputRef=useRef();

    const handleAddNote=()=>{
        const newNote=noteInputRef.current.value.trim();
        if(!newNote)
            return;
        
        if(editind!==null)
        {
            const updatedNotes=notes.map((note, index) => 
                index === editind ? newNote : note
            );
            setNotes(updatedNotes);
            setEditind(null);
            logAction(`Note updated: ${newNote}`);
        }
        else{
            setNotes([...notes, newNote]);
            logAction(`Note added: ${newNote}`);
        }

        noteInputRef.current.value="";
        noteInputRef.current.focus();
        setEditind(null);
    };

    const handleEditNote=(index)=>{
        noteInputRef.current.value = notes[index];
        noteInputRef.current.focus();
        setEditind(index);
        logAction(`Editing note at index ${index}`);

    };

    const handledelete=(index)=>{
        const updatedNotes = [...notes];
        updatedNotes.splice(editind, 1);
        setNotes(updatedNotes); 
        logAction(`Note deleted at index ${index}`);
    }

    return (
        <div style={{backgroundColor: "lightBlue",textAlign:"center"}}>
            <h1>Notes App</h1>
            <input type="text" ref={noteInputRef} placeholder="Enter a note" />
            <button onClick={handleAddNote}>
                {editind !== null ? 'Update Note' : 'Add Note'}
            </button>
            <ul style={{backgroundColor:"lightPink"}}>
                {notes.map((note, index) => (
                    <li key={index}>
                        {note}
                        <button onClick={() => handleEditNote(index)}>Edit</button>
                        <button onClick={()=>handledelete(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default withLogger(NotesApp);