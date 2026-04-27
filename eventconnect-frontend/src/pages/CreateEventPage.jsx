import { useState } from "react"
import API from "../services/api"
import { useAuth } from "../context/AuthContext"
import axios from "axios"

function CreateEventPage() {

  const { user } = useAuth()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    date: "",
    price: ""
  })

  const [locationQuery, setLocationQuery] = useState("")
  const [suggestions, setSuggestions] = useState([])


  // GENERAL INPUT HANDLER

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }


  // LOCATION SEARCH FUNCTION

  const searchLocation = async (value) => {

setLocationQuery(value)

setFormData({
  ...formData,
  location: value
})

if (value.length < 3) {
  setSuggestions([])
  return
}

try {

const response = await axios.get(

"https://nominatim.openstreetmap.org/search",

{
params: {
q: value,
format: "json",
addressdetails: 1,
limit: 5
},
headers: {
"Accept-Language": "en"
}
}

)

setSuggestions(response.data)

}

catch (error) {

console.error(error)

}



  }


  // LOCATION SELECT FUNCTION

  const selectLocation = (place) => {

    setFormData({
      ...formData,
      location: place.display_name
    })

    setLocationQuery(place.display_name)

    setSuggestions([])

  }


  // SUBMIT EVENT

  const handleSubmit = async () => {

  if (
    !formData.title ||
    !formData.description ||
    !formData.category ||
    !formData.location ||
    !formData.date ||
    !formData.price
  ) {

    alert("⚠️ Please fill all fields before submitting")

    return

  }

  try {

    await API.post("/event/create", {

      ...formData,
      organizerUID: user.uid

    })

    alert("✅ Event created successfully")

    setFormData({
      title: "",
      description: "",
      category: "",
      location: "",
      date: "",
      price: ""
    })

    setLocationQuery("")
    setSuggestions([])

  }

  catch {

    alert("❌ Event creation failed")

  }

}


  return (

    <div className="min-h-screen bg-gray-50 flex justify-center pt-16">

      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">

        <h2 className="text-2xl font-semibold mb-6">
          Create New Event
        </h2>


        {/* EVENT TITLE */}

        <label className="block mb-1 font-medium">
          Event Title
        </label>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Global AI Hackathon"
          className="w-full border px-4 py-2 rounded-lg mb-4"
        />


        {/* DESCRIPTION */}

        <label className="block mb-1 font-medium">
          Description
        </label>

        <textarea
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your event"
          className="w-full border px-4 py-2 rounded-lg mb-4"
        />


        {/* CATEGORY */}

        <label className="block mb-1 font-medium">
          Category
        </label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg mb-4"
        >

          <option value="">Select category</option>
          <option>Hackathon</option>
          <option>Conference</option>
          <option>Workshop</option>
          <option>Competition</option>
          <option>Career Fair</option>
          <option>Webinar</option>

        </select>


        {/* LOCATION AUTOCOMPLETE */}

        <label className="block mb-1 font-medium">
          Event Location
        </label>

        <input
          type="text"
          value={locationQuery || formData.location}
          onChange={(e) =>
            searchLocation(e.target.value)
          }
          placeholder="Search venue address"
          className="w-full border px-4 py-2 rounded-lg"
        />


        {/* LOCATION DROPDOWN */}

        {suggestions.length > 0 && (

          <div className="border rounded-lg mt-2 bg-white shadow-md max-h-40 overflow-y-auto mb-4">

            {suggestions.map((place, index) => (

              <div
                key={index}
                onClick={() =>
                  selectLocation(place)
                }
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >

                {place.display_name}

              </div>

            ))}

          </div>

        )}


        {/* DATE PICKER */}

        <label className="block mb-1 font-medium">
          Event Date
        </label>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg mb-4"
        />


        {/* PRICE */}

        <label className="block mb-1 font-medium">
          Price
        </label>

        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Free / ₹499 / $10"
          className="w-full border px-4 py-2 rounded-lg mb-6"
        />


        {/* SUBMIT BUTTON */}

        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
        >

          Create Event

        </button>

      </div>

    </div>

  )

}

export default CreateEventPage