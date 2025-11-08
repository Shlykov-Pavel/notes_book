export default function Note({note, onDelete}) {
    return (
        <p>
            {note.text.toUpperCase()}
            <span onClick={onDelete}> ✖</span>
        </p>
    );
}