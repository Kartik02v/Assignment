"use client"

import { useState } from "react"
import "../src/styles/LoginPage.css"

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }
    onLogin()
  }

  return (
    <div className="login-container">
      {/* Header */}
      <header className="login-header">
        <div className="header-left">
          <span className="logo">IndoEcommerce</span>
          <input type="text" placeholder="Search" className="header-search" />
        </div>
        <nav className="header-nav">
          <a href="#overview">Overview</a>
          <a href="#catalog">Catalog</a>
          <a href="#help">Help</a>
          <a href="#login">Login</a>
        </nav>
      </header>

      {/* Login Form */}
      <div className="login-form-container">
        <div className="login-form">
          <div className="login-icon">👤</div>
          <h1>Login</h1>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="login-button">
              Login
            </button>
          </form>

          <div className="login-links">
            <a href="#forgot">Forgot password?</a>
            <a href="#signup">Create account</a>
          </div>
        </div>
      </div>
    </div>
  )
}
