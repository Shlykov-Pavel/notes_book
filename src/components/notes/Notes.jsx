import Note from "./Note";

export default function Notes({notes, onDelete}) {
    return (
        <div>
            {notes.map(note =>
                <Note key={note.id}
                      note={note}
                      onDelete={()=>{onDelete(note.id)}} />)}
        </div>
    );
}