const express = require("express")
const router = express.Router()

const {

addToWishlist,
getWishlist,
registerForEvent,
getRegisteredEvents,
updateProfile

} = require("../controllers/userController")



/*
GET REGISTERED EVENTS
*/

router.get(
"/registered/:firebaseUID",
getRegisteredEvents
)



/*
GET WISHLIST EVENTS
*/

router.get(
"/wishlist/:firebaseUID",
getWishlist
)



/*
TOGGLE WISHLIST
*/

router.post(
"/wishlist/:eventId",
addToWishlist
)



/*
REGISTER EVENT
*/

router.post(
"/register-event/:eventId",
registerForEvent
)



/*
UPDATE PROFILE
*/

router.put(
"/profile/:firebaseUID",
updateProfile
)



module.exports = router