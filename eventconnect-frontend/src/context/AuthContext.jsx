import {
createContext,
useContext,
useEffect,
useState
} from "react"

import {
getAuth,
onAuthStateChanged,
GoogleAuthProvider,
signInWithPopup,
signOut
} from "firebase/auth"

import app from "../firebase/firebaseConfig"
import API from "../services/api"


const AuthContext = createContext()


export const AuthProvider = ({ children }) => {

const auth = getAuth(app)


/*
STATE VARIABLES
*/

const [user, setUser] = useState(null)

const [wishlist, setWishlist] = useState([])

const [wishlistData, setWishlistData] = useState([])

const [registeredEvents, setRegisteredEvents] = useState([])

const [registeredEventsData, setRegisteredEventsData] = useState([])


/*
GOOGLE LOGIN
*/

const loginWithGoogle = async () => {

try {

const provider =
new GoogleAuthProvider()

const result =
await signInWithPopup(auth, provider)

const firebaseUser = result.user

setUser(firebaseUser)


await API.post(
"/auth/firebase-login",
{
name: firebaseUser.displayName,
email: firebaseUser.email,
firebaseUID: firebaseUser.uid
}
)


/*
FETCH WISHLIST
*/

const wishlistRes =
await API.get(
`/user/wishlist/${firebaseUser.uid}`
)

setWishlist(
wishlistRes.data.wishlist || []
)

setWishlistData(
wishlistRes.data.events || []
)


/*
FETCH REGISTERED EVENTS
*/

const registeredRes =
await API.get(
`/user/registered/${firebaseUser.uid}`
)

setRegisteredEvents(
registeredRes.data.registeredEvents || []
)

setRegisteredEventsData(
registeredRes.data.events || []
)

}

catch (error) {

console.log("Login failed", error)

}

}


/*
SESSION RESTORE
*/

useEffect(() => {

onAuthStateChanged(
auth,
async (currentUser) => {

if (!currentUser) return

setUser(currentUser)

try {

/*
FETCH WISHLIST
*/

const wishlistRes =
await API.get(
`/user/wishlist/${currentUser.uid}`
)

setWishlist(
wishlistRes.data.wishlist || []
)

setWishlistData(
wishlistRes.data.events || []
)


/*
FETCH REGISTERED EVENTS
*/

const registeredRes =
await API.get(
`/user/registered/${currentUser.uid}`
)

setRegisteredEvents(
registeredRes.data.registeredEvents || []
)

setRegisteredEventsData(
registeredRes.data.events || []
)

}

catch (error) {

console.log(
"Session restore failed",
error
)

}

}
)

}, [])


/*
LOGOUT
*/

const logout = () => {

setUser(null)

setWishlist([])

setWishlistData([])

setRegisteredEvents([])

setRegisteredEventsData([])

return signOut(auth)

}


/*
CONTEXT EXPORT
*/

return (

<AuthContext.Provider

value={{

user,

loginWithGoogle,

logout,

wishlist,
setWishlist,

wishlistData,
setWishlistData,

registeredEvents,
setRegisteredEvents,

registeredEventsData,
setRegisteredEventsData

}}

>

{children}

</AuthContext.Provider>

)

}


/*
CUSTOM HOOK EXPORT
*/

export const useAuth = () =>
useContext(AuthContext)