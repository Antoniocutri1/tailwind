import Items from "./Items"
export default function List({children}) {
    return(
        <ul className="space-y-3">
            {children}
        </ul>
    )
}

List.Items= Items;