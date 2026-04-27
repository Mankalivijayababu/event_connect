import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import UserDashboard from "./pages/UserDashboard"
import CreateEventPage from "./pages/CreateEventPage"
import MyEventsPage from "./pages/MyEventsPage"
import EventDetailsPage from "./pages/EventDetailsPage"

import { Routes, Route } from "react-router-dom"

function App() {

return (

<>

<Navbar />

<Routes>

{/* HOME PAGE */}

<Route
path="/"
element={<LandingPage />}
/>


{/* EVENT DETAILS PAGE */}

<Route
path="/event/:eventId"
element={<EventDetailsPage />}
/>


{/* USER DASHBOARD */}

<Route
path="/dashboard"
element={<UserDashboard />}
/>


{/* CREATE EVENT */}

<Route
path="/create-event"
element={<CreateEventPage />}
/>


{/* MY EVENTS */}

<Route
path="/my-events"
element={<MyEventsPage />}
/>

</Routes>

</>

)

}

export default App