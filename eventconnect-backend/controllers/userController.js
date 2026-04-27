const User = require("../models/User")
const Registration = require("../models/Registration")
const Event = require("../models/Event")
const mongoose = require("mongoose")


/*
TOGGLE WISHLIST
(Add / Remove)
*/

exports.addToWishlist = async (req, res) => {

try {

const { firebaseUID } = req.body
const { eventId } = req.params


if (!mongoose.Types.ObjectId.isValid(eventId))

return res.status(400).json({
message: "Invalid event ID"
})


const user = await User.findOne({ firebaseUID })

if (!user)

return res.status(404).json({
message: "User not found"
})


if (!Array.isArray(user.wishlist))

user.wishlist = []


const index = user.wishlist.indexOf(eventId)


if (index === -1)

user.wishlist.push(eventId)

else

user.wishlist.splice(index, 1)


await user.save()


/*
Return clean wishlist only
*/

const validWishlist = user.wishlist.filter(id =>

mongoose.Types.ObjectId.isValid(id)

)


const events = await Event.find({

_id: { $in: validWishlist }

})


res.json({

wishlist: validWishlist,
events

})

}

catch (error) {

console.error(error)

res.status(500).json({
message: error.message
})

}

}



/*
GET WISHLIST EVENTS
*/
exports.getWishlist = async (req, res) => {

try {

const { firebaseUID } = req.params

const user = await User.findOne({ firebaseUID })

if (!user)

return res.json({
wishlist: [],
events: []
})


/*
Remove invalid values BEFORE querying MongoDB
*/

const cleanedWishlist = (user.wishlist || []).filter(id =>

typeof id === "string" &&
id.trim() !== "" &&
id !== "undefined" &&
mongoose.Types.ObjectId.isValid(id)

)


/*
Auto-repair DB if corrupted values exist
*/

if (cleanedWishlist.length !== user.wishlist.length) {

user.wishlist = cleanedWishlist
await user.save()

}


const events = await Event.find({

_id: { $in: cleanedWishlist }

})


res.json({

wishlist: cleanedWishlist,
events

})

}

catch (error) {

console.error("Wishlist fetch error:", error)

res.status(500).json({
message: error.message
})

}

}


/*
REGISTER FOR EVENT
*/

exports.registerForEvent = async (req, res) => {

try {

const {

firebaseUID,
name,
email,
organization,
phone

} = req.body


const { eventId } = req.params


if (!mongoose.Types.ObjectId.isValid(eventId))

return res.status(400).json({
message: "Invalid event ID"
})


const existingRegistration =
await Registration.findOne({
firebaseUID,
eventId
})


if (existingRegistration)

return res.status(400).json({
message: "Already registered"
})


await Registration.create({

firebaseUID,
eventId,
name,
email,
organization,
phone

})


const user =
await User.findOne({ firebaseUID })


if (!Array.isArray(user.registeredEvents))
user.registeredEvents = []


if (!user.registeredEvents.includes(eventId)) {

user.registeredEvents.push(eventId)

await user.save()

}


const event =
await Event.findById(eventId)


if (event) {

event.participantsCount =
(event.participantsCount || 0) + 1

await event.save()

}


const registeredEventsData =
await Event.find({
_id: { $in: user.registeredEvents }
})


res.json({

message: "Registration successful",

registeredEvents:
user.registeredEvents,

events:
registeredEventsData

})

}

catch (error) {

console.error("Registration error:", error)

res.status(500).json({
message: error.message
})

}

}



/*
GET REGISTERED EVENTS
*/

exports.getRegisteredEvents = async (req, res) => {

try {

const { firebaseUID } = req.params

const user =
await User.findOne({ firebaseUID })

if (!user)

return res.json({

registeredEvents: [],
events: []

})


/*
Remove invalid IDs BEFORE Mongo query
*/

const cleanedRegisteredEvents =
(user.registeredEvents || []).filter(id =>

typeof id === "string" &&
id.trim() !== "" &&
id !== "undefined" &&
mongoose.Types.ObjectId.isValid(id)

)


/*
Auto-repair DB if corruption detected
*/

if (cleanedRegisteredEvents.length !== user.registeredEvents.length) {

user.registeredEvents = cleanedRegisteredEvents
await user.save()

}


/*
Fetch valid events only
*/

const events =
await Event.find({

_id: { $in: cleanedRegisteredEvents }

})


res.json({

registeredEvents: cleanedRegisteredEvents,
events

})

}

catch (error) {

console.error("Registered events error:", error)

res.status(500).json({
message: error.message
})

}

}



/*
UPDATE PROFILE
*/

exports.updateProfile = async (req, res) => {

try {

const { firebaseUID } = req.params

const {
name,
organization,
phone
} = req.body


const user =
await User.findOneAndUpdate(

{ firebaseUID },

{
name,
organization,
phone
},

{ new: true }

)


if (!user)

return res.status(404).json({
message: "User not found"
})


res.json({

message: "Profile updated successfully",
user

})

}

catch (error) {

console.error("Profile update error:", error)

res.status(500).json({
message: "Profile update failed"
})

}

}