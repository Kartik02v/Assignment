"use client"

import { useState } from "react"
import LoginPage from "../pages/LoginPage"
import CataloguePage from "../pages/CataloguePage"

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div>
      {!isLoggedIn ? (
        <LoginPage onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <CataloguePage onLogout={() => setIsLoggedIn(false)} />
      )}
    </div>
  )
}
