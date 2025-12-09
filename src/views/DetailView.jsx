import { useLoaderData} from "react-router"

export default function DetailView() {

    const post = useLoaderData()

    return (
        <div className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
            <h1 className="text-4xl font-bold text-center text-red-600">DETTAGLIO</h1>

            <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-4">
                <h2 className="text-2xl font-semibold">
                    Titolo: <span className="font-normal">{post.title}</span>
                </h2>

                <p className="text-lg">
                    <strong className="text-blue-600">Body:</strong> {post.body}
                </p>
            </div>
        </div>
    );
}