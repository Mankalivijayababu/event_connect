const Event = require("../models/Event")
const Registration = require("../models/Registration")

/*
CREATE EVENT
*/

exports.createEvent = async (req, res) => {

try {

const {
title,
description,
category,
location,
date,
price,
organizerUID
} = req.body

if (
!title ||
!description ||
!category ||
!location ||
!date ||
!price ||
!organizerUID
) {

return res.status(400).json({
message: "All fields are required"
})

}

const event = new Event(req.body)

await event.save()

res.json({
message: "Event created successfully",
event
})

}

catch (error) {

res.status(500).json({
message: error.message
})

}

}


/*
GET ORGANIZER EVENTS
*/

exports.getOrganizerEvents = async (req, res) => {

try {

const { organizerUID } = req.params

const events = await Event.find({
organizerUID
})

res.json(events)

}

catch (error) {

res.status(500).json({
message: error.message
})

}

}


/*
UPDATE EVENT
*/

exports.updateEvent = async (req, res) => {

try {

const { eventId } = req.params

const updatedEvent =
await Event.findByIdAndUpdate(
eventId,
req.body,
{ new: true }
)

if (!updatedEvent)
return res.status(404).json({
message: "Event not found"
})

res.json({
message: "Event updated successfully",
event: updatedEvent
})

}

catch (error) {

res.status(500).json({
message: error.message
})

}

}


/*
DELETE EVENT
*/

exports.deleteEvent = async (req, res) => {

try {

const { eventId } = req.params

const deletedEvent =
await Event.findByIdAndDelete(eventId)

if (!deletedEvent)
return res.status(404).json({
message: "Event not found"
})

res.json({
message: "Event deleted successfully"
})

}

catch (error) {

res.status(500).json({
message: error.message
})

}

}


/*
GET EVENT BY ID
*/



exports.getEventById = async (req, res) => {

try {

const { eventId } = req.params

if (!eventId || eventId === "undefined") {

return res.status(400).json({
message: "Invalid event ID"
})

}

const event = await Event.findById(eventId)

if (!event) {

return res.status(404).json({
message: "Event not found"
})

}

res.json(event)

}

catch (error) {

console.error(error)

res.status(500).json({
message: "Server error"
})

}

}




/*
GET EVENT REGISTRATIONS
*/

exports.getEventRegistrations = async (req, res) => {

try {

const registrations =
await Registration.find({
eventId: req.params.eventId
})

res.json(registrations)

}

catch (error) {

res.status(500).json({
message: error.message
})

}

}


/*
SEARCH EVENTS
*/

exports.searchEvents = async (req, res) => {

try {

const query = req.query.q

if (!query) return res.json([])

const events = await Event.find({

title: { $regex: query, $options: "i" }

}).select("_id title location category startDate")

res.json(events)

}

catch (error) {

console.error(error)

res.status(500).json({

message: "Search failed"

})

}

}


exports.getAllEvents = async (req, res) => {

try {

const events = await Event.find()

res.json(events)

}

catch (error) {
const mongoose = require("mongoose")

const getEventById = async (req, res) => {

try {

const { eventId } = req.params


// 🚨 PREVENT INVALID IDS

if (!mongoose.Types.ObjectId.isValid(eventId)) {

return res.status(400).json({

message: "Invalid event ID"

})

}


const event = await Event.findById(eventId)


if (!event) {

return res.status(404).json({

message: "Event not found"

})

}


res.json(event)

}

catch (error) {

console.error(error)

res.status(500).json({

message: "Server error"

})

}

}
res.status(500).json({
message: "Failed to fetch events"
})

}

}