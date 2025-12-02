import { useState } from "react"
import UserProfileProducts from "./user-profile-products"

export default function UserProfileTabs() {
  const [activeTab, setActiveTab] = useState("products")

  return (
    <>
      <button className="cursor-pointer font-semibold border-b-2 border-gray-500 mt-8" onClick={() => setActiveTab("products")}>
        Products
      </button>
      {activeTab === "products" && <UserProfileProducts />}
    </>
  )
}
