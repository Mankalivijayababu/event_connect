import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

function WishlistPanel() {

const { wishlistData } = useAuth()

const navigate = useNavigate()


if (!wishlistData || wishlistData.length === 0) {

return (

<p className="text-gray-500">

No wishlist events yet ⭐

</p>

)

}


return (

<div className="grid gap-4">

{wishlistData.map(event => (

<div
key={event._id}
onClick={() =>
navigate(`/event/${event._id}`)
}
className="border rounded-xl p-3 cursor-pointer hover:bg-gray-50"
>

<p className="font-medium">

{event.title}

</p>

<p className="text-xs text-gray-500">

{event.category}

</p>

<p className="text-xs text-gray-400">

📍 {event.location}

</p>

</div>

))}

</div>

)

}

export default WishlistPanel