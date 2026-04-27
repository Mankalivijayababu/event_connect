import { useAuth } from "../context/AuthContext"
import { events } from "../data/events"

function UpcomingEventsPanel() {

  const { registeredEvents } = useAuth()

  const upcomingEvents =
    events.filter(event =>
      registeredEvents.includes(String(event._id)) &&
      event.deadlineDays > 0
    )

  if (upcomingEvents.length === 0) {

    return (
      <p className="text-gray-500">
        No upcoming registered events ⏳
      </p>
    )

  }

  return (

    <div className="space-y-4">

      {upcomingEvents.map(event => (

        <div
          key={event._id}
          className="p-4 rounded-xl border shadow-sm"
        >

          <h3 className="font-semibold">
            {event.title}
          </h3>

          <p className="text-sm text-gray-500">
            📍 {event.location}
          </p>

        </div>

      ))}

    </div>

  )

}

export default UpcomingEventsPanel