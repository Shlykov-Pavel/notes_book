export default function TextInput({placeholder, onChange}) {
    return (<input onChange={onChange}
                   type="text"
                   placeholder={placeholder}/>);
}