import { useState } from "react"
import API from "../services/api"
import { useAuth } from "../context/AuthContext"

function RegisterModal({ event, closeModal }) {

const {
user,
setRegisteredEvents,
setRegisteredEventsData
} = useAuth()


const [formData, setFormData] = useState({

name: user?.displayName || "",
email: user?.email || "",
organization: "",
phone: ""

})


/*
INPUT CHANGE HANDLER
*/

const handleChange = (e) => {

setFormData({

...formData,
[e.target.name]: e.target.value

})

}


/*
SUBMIT REGISTRATION
*/

const handleSubmit = async () => {

if (!event?._id) {

alert("Invalid event ID")
return

}

if (!formData.organization.trim()) {

alert("Organization is required")
return

}

try {

await API.post(

`/user/register-event/${event._id}`,

{
firebaseUID: user.uid,
...formData
}

)


/*
UPDATE CONTEXT STATE (instant UI refresh)
*/

setRegisteredEvents(prev => [

...prev,
String(event._id)

])

setRegisteredEventsData(prev => [

...prev,
event

])


alert("Registered successfully")

closeModal()

}

catch (error) {

const message =
error.response?.data?.message


/*
HANDLE DUPLICATE REGISTRATION
*/

if (message === "Already registered") {

alert("Already registered")

setRegisteredEvents(prev =>

prev.includes(String(event._id))
? prev
: [...prev, String(event._id)]

)

closeModal()

return

}

alert(message || "Registration failed")

}

}


return (

<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

<div className="bg-white rounded-2xl p-8 w-96 shadow-xl">

<h2 className="text-xl font-semibold mb-4">

Register for {event.title}

</h2>


<input
name="name"
placeholder="Name"
value={formData.name}
onChange={handleChange}
className="w-full mb-3 px-4 py-2 border rounded-lg"
/>


<input
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
className="w-full mb-3 px-4 py-2 border rounded-lg"
/>


<input
name="organization"
placeholder="Organization"
value={formData.organization}
onChange={handleChange}
className="w-full mb-3 px-4 py-2 border rounded-lg"
/>


<input
name="phone"
placeholder="Phone"
value={formData.phone}
onChange={handleChange}
className="w-full mb-6 px-4 py-2 border rounded-lg"
/>


<div className="flex justify-end gap-3">

<button
onClick={closeModal}
className="px-4 py-2 border rounded-lg"
>

Cancel

</button>


<button
onClick={handleSubmit}
className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
>

Confirm Registration

</button>

</div>

</div>

</div>

)

}

export default RegisterModal