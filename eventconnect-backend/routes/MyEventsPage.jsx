import { useEffect, useState } from "react"
import API from "../services/api"
import { useAuth } from "../context/AuthContext"
import EditEventModal from "../components/EditEventModal"

function MyEventsPage() {

const { user } = useAuth()

const [events, setEvents] = useState([])
const [selectedEvent, setSelectedEvent] = useState(null)

const [registrations, setRegistrations] = useState([])
const [showRegistrationsModal, setShowRegistrationsModal] =
useState(false)


/*
FETCH ORGANIZER EVENTS
*/

useEffect(() => {

if (user) fetchEvents()

}, [user])


const fetchEvents = async () => {

try {

const response =
await API.get(
`/event/organizer/${user.uid}`
)

setEvents(response.data)

}

catch (error) {

console.error(error)

}

}


/*
DELETE EVENT
*/

const handleDelete = async (eventId) => {

const confirmDelete =
window.confirm(
"Are you sure you want to delete this event?"
)

if (!confirmDelete) return

try {

await API.delete(
`/event/delete/${eventId}`
)

alert("✅ Event deleted successfully")

fetchEvents()

}

catch {

alert("❌ Failed to delete event")

}

}


/*
VIEW REGISTRATIONS
*/

const handleViewRegistrations =
async (eventId) => {

try {

const response =
await API.get(
`/event/registrations/${eventId}`
)

setRegistrations(response.data)

setShowRegistrationsModal(true)

}

catch {

alert("Failed to load registrations")

}

}


return (

<div className="min-h-screen bg-gray-50 px-10 py-8">

<h2 className="text-2xl font-semibold mb-8">

My Created Events

</h2>


{events.length === 0 ? (

<p className="text-gray-500">

No events created yet

</p>

) : (

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{events.map(event => (

<div
key={event._id}
className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6"
>

{/* CATEGORY BADGE */}

<div className="text-xs inline-block bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full mb-3">

{event.category}

</div>


{/* TITLE */}

<h3 className="text-lg font-semibold mb-2">

{event.title}

</h3>


{/* LOCATION */}

<p className="text-sm text-gray-500 mb-1">

📍 {event.location}

</p>


{/* DATE */}

<p className="text-sm text-gray-500 mb-2">

📅 {new Date(
event.startDate || event.date
).toLocaleDateString()}

</p>


{/* PARTICIPANTS COUNT */}

<p className="text-sm text-gray-600 mb-4">

👥 {event.participantsCount || 0} Registered

</p>


{/* ACTION BUTTONS */}

<div className="flex flex-wrap gap-2">

<button
onClick={() => setSelectedEvent(event)}
className="px-4 py-1 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
>

✏️ Edit

</button>


<button
onClick={() => handleDelete(event._id)}
className="px-4 py-1 text-sm border border-red-500 text-red-500 hover:bg-red-50 rounded-lg transition"
>

🗑 Delete

</button>


<button
onClick={() =>
handleViewRegistrations(event._id)
}
className="px-4 py-1 text-sm border border-indigo-500 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
>

👥 View Registrations

</button>

</div>

</div>

))}

</div>

)}


{/* EDIT MODAL */}

{selectedEvent && (

<EditEventModal

event={selectedEvent}

closeModal={() =>
setSelectedEvent(null)
}

refreshEvents={fetchEvents}

/>

)}


{/* REGISTRATIONS MODAL */}

{showRegistrationsModal && (

<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

<div className="bg-white rounded-2xl shadow-xl p-6 w-[500px]">

<h2 className="text-xl font-semibold mb-4">

Registered Users

</h2>


{registrations.length === 0 ? (

<p>No users registered yet</p>

) : (

registrations.map(user => (

<div
key={user._id}
className="border-b py-2"
>

<p className="font-medium">

{user.name}

</p>

<p className="text-sm text-gray-500">

{user.email}

</p>

<p className="text-sm text-gray-500">

{user.organization}

</p>

</div>

))

)}


<button
onClick={() =>
setShowRegistrationsModal(false)
}
className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg"
>

Close

</button>

</div>

</div>

)}

</div>

)

}

export default MyEventsPage