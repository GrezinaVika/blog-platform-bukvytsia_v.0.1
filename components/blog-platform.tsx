"use client"

import { useState, useEffect } from "react"
import LoginForm from "./login-form"
import Dashboard from "./dashboard"
import { SEED_USERS, SEED_POSTS } from "@/lib/seed-data"

export default function BlogPlatform() {
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    const savedUsers = localStorage.getItem("bukvitsia_users")
    const savedCurrentUser = localStorage.getItem("bukvitsia_current_user")

    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers)
      setUsers(parsedUsers)
    } else {
      const usersWithPosts = SEED_USERS.map((user) => ({
        ...user,
        following: SEED_USERS.filter((u) => u.id !== user.id).map((u) => u.id),
        posts: SEED_POSTS.filter((post) => post.authorId === user.id),
      }))
      setUsers(usersWithPosts)
      localStorage.setItem("bukvitsia_users", JSON.stringify(usersWithPosts))
    }

    if (savedCurrentUser) setCurrentUser(JSON.parse(savedCurrentUser))
  }, [])

  const handleLogin = (user: any) => {
    setCurrentUser(user)
    localStorage.setItem("bukvitsia_current_user", JSON.stringify(user))
  }

  const handleRegister = (newUser: any) => {
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem("bukvitsia_users", JSON.stringify(updatedUsers))
    handleLogin(newUser)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem("bukvitsia_current_user")
  }

  const handleUpdateUser = (updatedUser: any) => {
    setCurrentUser(updatedUser)
    const updatedUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    setUsers(updatedUsers)
    localStorage.setItem("bukvitsia_users", JSON.stringify(updatedUsers))
    localStorage.setItem("bukvitsia_current_user", JSON.stringify(updatedUser))
  }

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} onRegister={handleRegister} users={users} />
  }

  return (
    <Dashboard
      currentUser={currentUser}
      allUsers={users}
      onLogout={handleLogout}
      onUpdateUser={handleUpdateUser}
      onUpdateUsers={setUsers}
    />
  )
}
