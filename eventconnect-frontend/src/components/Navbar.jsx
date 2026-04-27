import { useAuth } from "../context/AuthContext"
import { useState } from "react"
import ProfilePanel from "./ProfilePanel"
import { useNavigate } from "react-router-dom"
import API from "../services/api"

function Navbar() {

const { user, loginWithGoogle } = useAuth()

const navigate = useNavigate()

const [panelOpen, setPanelOpen] = useState(false)
const [searchText, setSearchText] = useState("")
const [results, setResults] = useState([])


/*
SEARCH FUNCTION
*/

const handleSearch = async (e) => {

const value = e.target.value

setSearchText(value)

if (value.length < 2) {

setResults([])
return

}

try {

const response =
await API.get(`/event/search/query?q=${value}`)

console.log("Search results:", response.data)

setResults(response.data)

}

catch {

console.log("Search failed")

}

}


/*
CLICK RESULT
*/

const handleResultClick = (eventObj) => {

const id = eventObj?._id || eventObj?.id

if (!id) {

console.log("Missing event ID", eventObj)
return

}

navigate(`/event/${id}`)

setResults([])
setSearchText("")

}


return (

<nav className="relative flex items-center justify-between px-10 py-4 shadow-md bg-white">


{/* LEFT SECTION */}

<div className="flex items-center gap-6">

<h1
onClick={() => navigate("/")}
className="text-2xl font-bold text-indigo-600 cursor-pointer"
>

EventConnect

</h1>


{/* SEARCH BAR */}

<div className="relative">

<input
type="text"
placeholder="Search events..."
value={searchText}
onChange={handleSearch}
className="px-4 py-2 border rounded-lg w-80"
/>


{/* DROPDOWN */}

{results.length > 0 && (

<div className="absolute bg-white shadow-lg rounded-lg mt-2 w-full z-50 max-h-60 overflow-y-auto">

{results.map(event => {

const id = event?._id || event?.id

if (!id) return null

return (

<div
key={id}
onClick={() => handleResultClick(event)}
className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
>

{event.title}

</div>

)

})}

</div>

)}

</div>


<button
onClick={() => navigate("/")}
className="font-medium text-gray-600 hover:text-indigo-600"
>

Explore

</button>

</div>


{/* RIGHT SECTION */}

<div className="flex items-center gap-6">

{!user ? (

<>

<button
onClick={loginWithGoogle}
className="text-indigo-600 font-semibold"
>

Login

</button>

<button
onClick={loginWithGoogle}
className="px-5 py-2 bg-indigo-600 text-white rounded-lg"
>

Signup

</button>

</>

) : (

<>

<button
onClick={() => navigate("/create-event")}
className="font-medium text-gray-700 hover:text-indigo-600"
>

Want to organize an event

</button>

<button
onClick={() => navigate("/my-events")}
className="font-medium text-gray-700 hover:text-indigo-600"
>

My Events

</button>

<span>🔔</span>

<img
src={user?.photoURL}
alt="profile"
onClick={() => setPanelOpen(true)}
className="w-10 h-10 rounded-full cursor-pointer"
/>

</>

)}

</div>


{/* PROFILE PANEL */}

{panelOpen && (

<ProfilePanel
closePanel={() => setPanelOpen(false)}
/>

)}

</nav>

)

}

export default Navbar