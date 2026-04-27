import { useState } from "react"
import API from "../services/api"

function EditEventModal({
  event,
  closeModal,
  refreshEvents
}) {

  const [formData, setFormData] =
    useState({

      title: event.title || "",
      description: event.description || "",
      category: event.category || "",
      location: event.location || "",
      date: event.date
        ? event.date.split("T")[0]
        : "",
      price: event.price || ""

    })


  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]:
      e.target.value

    })

  }


  const handleSave = async () => {

    try {

      await API.put(

        `/event/update/${event._id}`,
        formData

      )

      alert("✅ Event updated successfully")

      refreshEvents()

      closeModal()

    }

    catch {

      alert("❌ Update failed")

    }

  }


  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl p-8 w-[420px] shadow-xl">

        <h2 className="text-xl font-semibold mb-4">

          Edit Event

        </h2>


        {/* TITLE */}

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Event title"
          className="w-full border px-4 py-2 rounded-lg mb-3"
        />


        {/* DESCRIPTION */}

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Event description"
          rows="3"
          className="w-full border px-4 py-2 rounded-lg mb-3"
        />


        {/* CATEGORY */}

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg mb-3"
        >

          <option>Hackathon</option>
          <option>Conference</option>
          <option>Workshop</option>
          <option>Competition</option>
          <option>Career Fair</option>
          <option>Webinar</option>

        </select>


        {/* LOCATION */}

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full border px-4 py-2 rounded-lg mb-3"
        />


        {/* DATE */}

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg mb-3"
        />


        {/* PRICE */}

        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full border px-4 py-2 rounded-lg mb-5"
        />


        {/* ACTION BUTTONS */}

        <div className="flex justify-end gap-3">

          <button
            onClick={closeModal}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>


          <button
            onClick={handleSave}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>

  )

}

export default EditEventModal