export default function Input({name, onChange}){
    return(
        <>
            <label htmlFor={name}>Inserisci {name}</label>
            <input type="text" name={name} onChange={onChange}  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </>
    )
}
