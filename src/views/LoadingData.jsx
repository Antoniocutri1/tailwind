import List from "../components/List";
import { useLoaderData } from "react-router";


export default function LoadingData() {

    const posts = useLoaderData()

    return(
        <>
            <ul>
                {posts.map((post)=>{
                    return <List.Items key={post.id} name={post.title} id={post.id}></List.Items>
                })}
            </ul>
        </>
    )
}