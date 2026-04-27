import { useAuth } from "../context/AuthContext"

function PastEventsPanel() {

const { registeredEventsData } = useAuth()

/*
FILTER PAST EVENTS
*/

const pastEvents =
registeredEventsData.filter(event => {

if (!event.startDate) return false

return new Date(event.startDate) < new Date()

})


if (!pastEvents.length)

return (

<p className="text-gray-400 text-sm">

No past events yet

</p>

)


return (

<div>

{pastEvents.map(event => {

const id = event._id || event.id

return (

<div
key={id}
className="border rounded-xl p-3 mb-3"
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

)

})}

</div>

)

}

export default PastEventsPanel