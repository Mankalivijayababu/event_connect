import { useState } from "react"
import UserSidebar from "../components/UserSidebar"

function UserDashboard() {

  const [activeTab, setActiveTab] =
    useState("Wishlist")

  return (

    <div className="min-h-screen bg-gray-50">

      {/* DASHBOARD CONTAINER */}

      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8 items-start">

        {/* SIDEBAR */}

        <div className="w-72">

          <UserSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

        </div>


        {/* RIGHT PANEL */}

        <div className="flex-1 bg-white rounded-2xl shadow-md p-8 min-h-[500px]">

          <h2 className="text-2xl font-semibold mb-4">
            {activeTab}
          </h2>

          <p className="text-gray-500">
            Content coming next...
          </p>

        </div>

      </div>

    </div>

  )

}

export default UserDashboard