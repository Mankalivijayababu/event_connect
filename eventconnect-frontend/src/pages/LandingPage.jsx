import { useState, useEffect } from "react"
import CategoryFilters from "../components/CategoryFilters"
import EventCard from "../components/EventCard"
import API from "../services/api"

function LandingPage() {

const [activeCategory, setActiveCategory] =
useState("All Events")

const [events, setEvents] = useState([])


/*
FETCH EVENTS FROM DATABASE
*/

useEffect(() => {

const fetchEvents = async () => {

try {

const res = await API.get("/event/all")

setEvents(res.data)

}

catch (err) {

console.log("Failed to load events")

}

}

fetchEvents()

}, [])


/*
CATEGORY FILTER
*/

const filteredEvents =
activeCategory === "All Events"
? events
: events.filter(
(event) =>
event.category === activeCategory
)


return (

<>

{/* HERO */}

<div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 text-white">

<div className="max-w-7xl mx-auto px-10 py-24 flex justify-between items-center">

<div className="max-w-xl">

<div className="bg-white/20 inline-block px-4 py-1 rounded-full text-sm mb-6">

🟢 Live events available

</div>

<h1 className="text-5xl font-bold leading-tight mb-6">

Discover. Connect. <br />

Experience events that matter.

</h1>

<p className="text-lg text-indigo-100 mb-8">

From hackathons to conferences — find and register

for events tailored to your interests.

</p>

</div>

</div>

</div>


{/* CATEGORY FILTER */}

<CategoryFilters

activeCategory={activeCategory}

setActiveCategory={setActiveCategory}

/>


{/* EVENT GRID */}

<div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

{filteredEvents.map((event) => (

<EventCard

key={event._id}

event={event}

/>

))}

</div>

</>

)

}

export default LandingPage