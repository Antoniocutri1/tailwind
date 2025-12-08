import { useLoaderData} from "react-router"

export default function DetailView() {

    const post = useLoaderData()

    return(
        <>
            <h1>DETTAGLIO</h1>

            <h2>Titolo: {post.title}</h2>
            <p><strong>Body:</strong> {post.body}</p>
        </>
    )
    
}