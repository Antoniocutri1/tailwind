import { useState } from "react";

export default function Counter(){
    const [counter, setCounter] = useState(0)

    const increment = () => {
        setCounter((prev) => prev + 1)
    }
    const decrement = () => {
        setCounter((prev) => prev - 1)
    }

    return (
        <div className="flex flex-col items-center gap-6 p-6">
            <h1 className="text-3xl font-bold">Contatore</h1>

            <p className="text-xl">
                Il valore del contatore è{" "}
                <span className="font-semibold text-blue-600">{counter}</span>
            </p>

            <div className="flex gap-4">
                <button
                    type="button"
                    className="flex items-center justify-center px-6 py-2 rounded-xl bg-green-500 text-white text-xl font-bold shadow hover:bg-green-600 transition"
                    onClick={increment}>+ </button>

                <button
                    type="button"
                    className=" flex items-center justify-center px-6 py-2 rounded-xl bg-red-500 text-white text-xl font-bold shadow hover:bg-red-600 transition"
                    onClick={decrement}> - </button>
            </div>
        </div>
    );


}


