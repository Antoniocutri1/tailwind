import { Link } from "react-router";

export default function Items({name, index, id}) {
    return(
        <>
            <li  className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center" key={index}> 
                <strong>Titolo:</strong> {name} 
                <Link 
                    to={`/post/${id}`} 
                    className="text-blue-600 font-semibold hover:underline" 
                    >Dettaglio</Link>
            </li>
        </>
    )
}