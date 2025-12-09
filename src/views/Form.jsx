import { useState } from "react";
import Card from "../components/Card";
import Input from "../components/Input";

export default function Form() {
      
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [card, setCard] = useState(null);
    
    const submit = (e) => {
        setCard({name, email})
        e.preventDefault()
    }
    

    return (
    <div className="flex flex-col items-center gap-6 p-6">
        <form
        className="bg-white shadow-md rounded-2xl p-6 w-full max-w-sm"
        onSubmit={submit}
        >
        <div className="mb-4">
            <Form.Input
            name="name"
            onChange={(e) => setName(e.target.value)}
            />
        </div>

        <div className="mb-6">
            <Form.Input
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            />
        </div>

        <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
            Invia
        </button>
        </form>

        {card && (
        <div >
            <Form.Card name={card.name} email={card.email} />
        </div>
        )}
    </div>
    );

    
}

Form.Card = Card;
Form.Input = Input;
