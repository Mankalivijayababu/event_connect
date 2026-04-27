const User = require("../models/User")

exports.firebaseLogin = async (req, res) => {
  try {
    const { name, email, firebaseUID } = req.body

    let user = await User.findOne({ email })

    if (!user) {
      user = await User.create({
        name,
        email,
        firebaseUID,
      })
    }

    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}