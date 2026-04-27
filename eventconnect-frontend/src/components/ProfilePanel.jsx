import { useState } from "react"
import { useAuth } from "../context/AuthContext"

import WishlistPanel from "./WishlistPanel"
import RegisteredEventsPanel from "./RegisteredEventsPanel"
import UpcomingEventsPanel from "./UpcomingEventsPanel"
import PastEventsPanel from "./PastEventsPanel"
import EditProfilePanel from "./EditProfilePanel"

function ProfilePanel({ closePanel }) {

const { user, logout } = useAuth()

const [activeTab, setActiveTab] =
useState("Wishlist")

return (

<div className="fixed inset-0 bg-black/30 z-50 flex justify-end">

<div className="w-96 bg-white h-full shadow-xl flex flex-col">


{/* HEADER */}

<div className="flex justify-between items-center p-6 border-b">

<div>

<p className="font-semibold">

{user?.displayName}

</p>

<p className="text-sm text-gray-500">

{user?.email}

</p>

</div>

<button
onClick={closePanel}
className="text-gray-500 text-xl"
>

✕

</button>

</div>


{/* MENU */}

<div className="space-y-2 p-6 border-b">

<MenuItem
label="Wishlist"
activeTab={activeTab}
setActiveTab={setActiveTab}
/>

<MenuItem
label="Registered Events"
activeTab={activeTab}
setActiveTab={setActiveTab}
/>

<MenuItem
label="Upcoming Events"
activeTab={activeTab}
setActiveTab={setActiveTab}
/>

<MenuItem
label="Past Events"
activeTab={activeTab}
setActiveTab={setActiveTab}
/>

<MenuItem
label="Edit Profile"
activeTab={activeTab}
setActiveTab={setActiveTab}
/>

</div>


{/* PANEL CONTENT */}

<div className="flex-1 overflow-y-auto px-6 py-4">

{activeTab === "Wishlist" &&
<WishlistPanel />}

{activeTab === "Registered Events" &&
<RegisteredEventsPanel />}

{activeTab === "Upcoming Events" &&
<UpcomingEventsPanel />}

{activeTab === "Past Events" &&
<PastEventsPanel />}

{activeTab === "Edit Profile" &&
<EditProfilePanel />}

</div>


{/* LOGOUT */}

<div className="p-6 border-t">

<button
onClick={logout}
className="w-full border border-red-400 text-red-500 py-2 rounded-lg hover:bg-red-50"
>

Logout

</button>

</div>

</div>

</div>

)

}


function MenuItem({

label,
activeTab,
setActiveTab

}) {

const active =
activeTab === label

return (

<button
onClick={() => setActiveTab(label)}
className={`

w-full text-left px-3 py-2 rounded-lg transition

${active
? "bg-indigo-600 text-white"
: "hover:bg-gray-100"}

`}
>

{label}

</button>

)

}

export default ProfilePanel