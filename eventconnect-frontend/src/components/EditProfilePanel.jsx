import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import API from "../services/api"

function EditProfilePanel() {

const { user } = useAuth()

const [formData, setFormData] =
useState({

name: user?.displayName || "",
organization: "",
phone: ""

})


const handleChange = (e) => {

setFormData({

...formData,
[e.target.name]: e.target.value

})

}


const handleSave = async () => {

try {

await API.put(

`/user/profile/${user.uid}`,

formData

)

alert("Profile updated successfully ✅")

}

catch {

alert("Profile update failed ❌")

}

}


return (

<div className="space-y-4">

<input
name="name"
value={formData.name}
onChange={handleChange}
placeholder="Your Name"
className="w-full border px-4 py-2 rounded-lg"
/>

<input
name="organization"
value={formData.organization}
onChange={handleChange}
placeholder="Organization"
className="w-full border px-4 py-2 rounded-lg"
/>

<input
name="phone"
value={formData.phone}
onChange={handleChange}
placeholder="Phone Number"
className="w-full border px-4 py-2 rounded-lg"
/>

<button
onClick={handleSave}
className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
>

Save Changes

</button>

</div>

)

}

export default EditProfilePanel