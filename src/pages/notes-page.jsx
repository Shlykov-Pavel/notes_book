import TextInput from "../components/input/TextInput";
import Button from "../components/input/Button";
import Notes from "../components/notes/Notes";
import {useDispatch, useSelector} from "react-redux";
import {allNotes, clear, create, deleteById} from "./noteSlice";
import {useState} from "react";


export default function NotesPage() {
    const [newNoteText, setNewNoteText] = useState("");
    const dispatch = useDispatch();
    const notesData = useSelector(allNotes);

    const handleDeleteById = id => {
        dispatch(deleteById(id));// {type: notes/delete, payload: id}
    }
    let notesDiv = notesData.length ?
        <section>
            <h1>Заметки</h1>
            <Notes notes={notesData} onDelete={handleDeleteById}/>
        </section> :
        <p>Создайте первую заметку</p>
    return (
        <section>
            <fieldset>
                <TextInput onChange={(e=>setNewNoteText(e.target.value))}
                           placeholder="Текст заметки"/>
                <Button type="button"
                        text="Создать"
                        onClick={()=>dispatch(create(newNoteText))}/>
                <Button type="button"
                        text="Удалить все заметки"
                        onClick={()=>dispatch(clear())}/>
            </fieldset>
            {notesDiv}
        </section>
    );
}