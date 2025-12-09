import { useState } from "react";
import List from "../components/List";
import useFetch from "../hooks/useFetch";

export default function LoadingData() {

    const [url, setUrl] = useState()
    const datas = useFetch(url, url)

    return (
    <>
        <div className="flex gap-4 my-4 align-center justify-center">
            <button
                className="px-4 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                onClick={() => setUrl("https://jsonplaceholder.typicode.com/posts")}> Post </button>

            <button
                className="px-4 py-2 rounded-lg bg-yellow-500 text-white font-semibold hover:bg-yellow-600 transition"
                onClick={() => setUrl("https://jsonplaceholder.typicode.com/users")}> User </button>
        </div>

        <ul className="space-y-3">
        {datas &&
            datas.map((data) => (
            <List.Items
                key={data.id}
                name={data.title || data.name}
                id={data.id}
            />
            ))}
        </ul>
    </>
    );

}