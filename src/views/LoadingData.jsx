import { useState } from "react";
import List from "../components/List";
import useFetch from "../hooks/useFetch";

export default function LoadingData() {

    const [url, setUrl] = useState()
    const datas = useFetch(url, url)

    return(
        <>
            <button className="btn btn-success my-3 me-2 " onClick={()=>setUrl('https://jsonplaceholder.typicode.com/posts')}>Post</button>
            <button className="btn btn-warning my-3 ms-2" onClick={()=>setUrl('https://jsonplaceholder.typicode.com/users')}>User</button>

            <ul>
                {datas && datas.map((data)=>{
                    return <List.Items key={data.id} name={data.title || data.name} id={data.id}></List.Items>
                })}
            </ul>
        </>
    )
}