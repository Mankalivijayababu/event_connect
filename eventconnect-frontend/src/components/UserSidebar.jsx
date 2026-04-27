import { useAuth } from "../context/AuthContext"

function UserSidebar({ activeTab, setActiveTab }) {

  const { user, logout } = useAuth()

  return (

    <div className="w-64 bg-white shadow-md rounded-2xl p-6 h-fit">

      {/* USER PROFILE */}

      <div className="flex items-center gap-3 mb-6">

        <img
          src={user?.photoURL}
          alt="profile"
          className="w-12 h-12 rounded-full"
        />

        <div>

          <p className="font-semibold">
            {user?.displayName}
          </p>

          <p className="text-xs text-gray-500">
            {user?.email}
          </p>

        </div>

      </div>


      {/* NAVIGATION */}

      <div className="space-y-2">

        <SidebarItem
          label="Wishlist"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <SidebarItem
          label="Registered Events"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <SidebarItem
          label="Past Events"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <SidebarItem
          label="Upcoming Events"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <SidebarItem
          label="Edit Profile"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

      </div>


      {/* LOGOUT */}

      <button
        onClick={logout}
        className="mt-6 w-full text-red-500 border border-red-300 py-2 rounded-lg hover:bg-red-50 transition"
      >
        Logout
      </button>

    </div>

  )
}


/* SIDEBAR BUTTON COMPONENT */

function SidebarItem({ label, activeTab, setActiveTab }) {

  const isActive = activeTab === label

  return (

    <button
      onClick={() => setActiveTab(label)}
      className={`w-full text-left px-4 py-2 rounded-lg transition

      ${
        isActive
          ? "bg-indigo-600 text-white"
          : "hover:bg-gray-100"
      }

      `}
    >

      {label}

    </button>

  )

}

export default UserSidebar