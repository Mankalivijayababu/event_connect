import axios from "axios"

const API = axios.create({
 baseURL: "https://event-connect-74lp.onrender.com",
})

export default API