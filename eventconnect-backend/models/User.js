const mongoose = require("mongoose")

const userSchema = new mongoose.Schema(

{

firebaseUID: {

type: String,
required: true,
unique: true

},

name: String,

email: {

type: String,
required: true,
unique: true

},

photoURL: String,

organization: String,

phone: String,


/*
EVENT RELATION DATA
*/

wishlist: [

{

type: String

}

],

registeredEvents: [

{

type: String

}

],

organizedEvents: [

{

type: mongoose.Schema.Types.ObjectId,
ref: "Event"

}

]

},

{ timestamps: true }

)

module.exports =
mongoose.model("User", userSchema)