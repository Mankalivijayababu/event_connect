import { useAuth } from "../context/AuthContext"
import API from "../services/api"
import { useState } from "react"
import RegisterModal from "./RegisterModal"
import { useNavigate } from "react-router-dom"

function EventCard({ event }) {

const {
user,
wishlist,
setWishlist,
registeredEvents
} = useAuth()

const navigate = useNavigate()

const [showModal, setShowModal] = useState(false)


/*
SUPPORT BOTH MOCK + DATABASE EVENTS
*/

const eventId = event?._id || event?.id


/*
STATUS CHECK
*/

const saved =
wishlist.includes(String(eventId))

const registered =
registeredEvents.includes(String(eventId))


/*
WISHLIST HANDLER
*/

const handleWishlist = async (e) => {

e.stopPropagation()

if (!user) {

alert("Please login first")
return

}

try {

const response =
await API.post(
`/user/wishlist/${eventId}`,
{
firebaseUID: user.uid
}
)

setWishlist(response.data.wishlist)

}

catch (error) {

console.error(error)

}

}


/*
CARD CLICK → DETAILS PAGE
*/

const handleCardClick = () => {

if (!eventId) {

console.log("Missing event ID:", event)
return

}

navigate(`/event/${eventId}`)

}


return (

<>

<div
onClick={handleCardClick}
className="rounded-2xl shadow-md overflow-hidden bg-white hover:shadow-xl transition relative cursor-pointer"
>

{/* CATEGORY */}

<div className="absolute top-3 left-3 bg-white/90 text-xs px-3 py-1 rounded-full font-medium shadow-sm">

{event.category}

</div>


{/* WISHLIST */}

<div
onClick={handleWishlist}
className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-full cursor-pointer hover:bg-white shadow-sm"
>

{saved ? "💜" : "⭐"}

</div>


{/* HEADER */}

<div className="h-32 flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600">

{event.category?.toUpperCase()}

</div>


{/* CONTENT */}

<div className="p-5">

<h3 className="font-semibold text-lg mb-1">

{event.title}

</h3>


<p className="text-gray-500 text-sm mb-3">

📍 {event.location}

</p>


<div className="flex justify-between items-center">

<span className="text-indigo-600 font-semibold">

{event.price || "Free"}

</span>


<button
onClick={(e) => {

e.stopPropagation()

if (!registered)
setShowModal(true)

}}
className={`px-4 py-1 rounded-lg text-sm text-white

${
registered
? "bg-green-500 cursor-not-allowed"
: "bg-indigo-600 hover:bg-indigo-700"
}

`}
>

{registered
? "Registered ✓"
: "Register"}

</button>

</div>

</div>

</div>


{/* REGISTER MODAL */}

{showModal && (

<RegisterModal
event={event}
closeModal={() =>
setShowModal(false)
}
/>

)}

</>

)

}

export default EventCard