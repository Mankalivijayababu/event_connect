const express = require("express")

const router = express.Router()

const {

createEvent,
getOrganizerEvents,
updateEvent,
deleteEvent,
getEventById,
getEventRegistrations,
searchEvents,
getAllEvents   // ✅ ADD THIS LINE

} = require("../controllers/eventController")


/*
SEARCH ROUTE FIRST
*/

router.get("/search/query", searchEvents)


/*
GET ALL EVENTS (Landing page)
*/

router.get("/all", getAllEvents)


/*
CREATE EVENT
*/

router.post("/create", createEvent)


/*
UPDATE EVENT
*/

router.put("/update/:eventId", updateEvent)


/*
DELETE EVENT
*/

router.delete("/delete/:eventId", deleteEvent)


/*
GET ORGANIZER EVENTS
*/

router.get("/organizer/:organizerUID", getOrganizerEvents)


/*
GET EVENT REGISTRATIONS
*/

router.get("/registrations/:eventId", getEventRegistrations)


/*
GET SINGLE EVENT DETAILS (KEEP LAST ALWAYS)
*/

router.get("/:eventId", getEventById)


module.exports = router