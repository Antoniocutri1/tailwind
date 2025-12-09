export default function Card({name, email}) {
    return(
        <>
            <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-sm">
                <h3>Card Utente</h3>
                <p><strong>Nome:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
            </div>
        </>
    )

}