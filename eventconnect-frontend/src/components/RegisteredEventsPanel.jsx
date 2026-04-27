import { useAuth } from "../context/AuthContext"

function RegisteredEventsPanel() {

  const {
    registeredEventsData
  } = useAuth()


  /*
  EMPTY STATE
  */

  if (!registeredEventsData ||
      registeredEventsData.length === 0)

    return (

      <p className="text-gray-400 text-sm">

        No registered events yet 📭

      </p>

    )


  /*
  EVENTS LIST
  */

  return (

    <div className="space-y-3">

      {registeredEventsData.map(event => (

        <div
          key={event._id}
          className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
        >

          <p className="font-semibold text-gray-800">

            {event.title}

          </p>

          <p className="text-xs text-indigo-600">

            {event.category}

          </p>

          <p className="text-xs text-gray-500">

            📍 {event.location}

          </p>

        </div>

      ))}

    </div>

  )

}

export default RegisteredEventsPanel