import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import API from "../services/api"
import RegisterModal from "../components/RegisterModal"

function EventDetailsPage() {

const { eventId } = useParams()

const navigate = useNavigate()

const {
user,
wishlist,
setWishlist,
registeredEvents
} = useAuth()

const [event, setEvent] = useState(null)

const [showModal, setShowModal] = useState(false)


/*
FETCH EVENT DETAILS
*/

useEffect(() => {

if (!eventId) {

console.log("Event ID missing — stopping fetch")

return

}

console.log("Event ID received:", eventId)

const fetchEvent = async () => {

try {

const response =
await API.get(`/event/${eventId}`)

setEvent(response.data)

}

catch (error) {

console.log("Event not found", error)

}

}

fetchEvent()

}, [eventId])


/*
LOADING STATE
*/

if (!event)

return (

<div className="p-10">

Loading event details...

</div>

)


/*
STATUS CHECK
*/

const saved =
wishlist.includes(String(event._id))

const registered =
registeredEvents.includes(String(event._id))


/*
WISHLIST HANDLER
*/

const handleWishlist = async () => {

if (!user) {

alert("Please login first")

return

}

try {

const response =
await API.post(

`/user/wishlist/${event._id}`,

{
firebaseUID: user.uid
}

)

setWishlist(
response.data.wishlist.map(id => String(id))
)

}

catch {

console.log("Wishlist failed")

}

}


/*
REGISTER BUTTON HANDLER
*/

const handleRegisterClick = () => {

if (!user) {

alert("Please login first")

return

}

if (!registered)

setShowModal(true)

}


return (

<div className="min-h-screen bg-gray-50 px-10 py-8">


{/* BACK BUTTON */}

<button
onClick={() => navigate(-1)}
className="mb-6 text-indigo-600"
>

← Back to events

</button>


<div className="grid md:grid-cols-3 gap-6">


{/* LEFT PANEL */}

<div className="md:col-span-2">

<div className="rounded-2xl p-8 text-white bg-gradient-to-r from-purple-600 to-indigo-600 mb-6">

<span className="bg-white/20 px-3 py-1 rounded-full text-sm">

{event.category}

</span>

<h1 className="text-3xl font-bold mt-4">

{event.title}

</h1>

<p className="opacity-90">

Powered by EventConnect

</p>

</div>


<h2 className="text-2xl font-semibold mb-2">

{event.title}

</h2>


<div className="flex flex-wrap gap-4 text-gray-600 mb-6">

<span>

📍 {event.location}

</span>

<span>

📅 {

new Date(
event.startDate || event.date
).toLocaleDateString()

}

</span>

</div>


<h3 className="font-semibold text-lg mb-2">

About this event

</h3>

<p className="text-gray-600 leading-relaxed">

{event.description}

</p>

</div>


{/* RIGHT PANEL */}

<div className="bg-white shadow-md rounded-2xl p-6 h-fit">

<h2 className="text-green-600 text-2xl font-bold">

{event.price || "Free"}

</h2>

<p className="text-gray-500 mb-4">

Registration fee

</p>


<button
onClick={handleRegisterClick}
className={`w-full py-3 rounded-lg text-white transition

${
registered
? "bg-green-500"
: "bg-indigo-600 hover:bg-indigo-700"
}

`}
>

{registered
? "✅ Registered"
: "Register now — It's free"}

</button>


<button
onClick={handleWishlist}
className={`w-full mt-3 py-3 rounded-lg transition border

${
saved
? "border-purple-600 text-purple-600"
: "border-gray-300"
}

`}
>

{saved
? "💜 Added to wishlist"
: "⭐ Add to wishlist"}

</button>

</div>

</div>


{/* REGISTER MODAL */}

{showModal && (

<RegisterModal
event={event}
closeModal={() => setShowModal(false)}
/>

)}

</div>

)

}

export default EventDetailsPage