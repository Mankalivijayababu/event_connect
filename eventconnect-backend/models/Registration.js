const mongoose = require("mongoose")

const registrationSchema = new mongoose.Schema({

  firebaseUID: {
    type: String,
    required: true
  },

  eventId: {
    type: String,
    required: true
  },

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  organization: {
    type: String,
    required: true
  },

  phone: {
    type: String
  },

  registeredAt: {
    type: Date,
    default: Date.now
  }

})

module.exports =
mongoose.model("Registration", registrationSchema)