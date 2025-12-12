"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function LoginForm({ onLogin, onRegister, users }: any) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (isLogin) {
      const user = users.find((u: any) => u.email === email && u.password === password)
      if (user) {
        onLogin(user)
      } else {
        setError("Неверный email или пароль")
      }
    } else {
      if (!name.trim()) {
        setError("Введите имя")
        return
      }
      if (users.find((u: any) => u.email === email)) {
        setError("Пользователь с таким email уже существует")
        return
      }
      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        bio: "",
        avatar: "👤",
        posts: [],
        followers: [],
        following: [],
        createdAt: new Date().toISOString(),
      }
      onRegister(newUser)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border-2 border-primary/20">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4 font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Б
          </div>
          <h1 className="text-3xl font-bold text-primary mb-2">Буквица</h1>
          <p className="text-muted-foreground">Платформа для блогов</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <Input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-primary/20 focus:border-primary"
            />
          )}
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-primary/20 focus:border-primary"
          />
          <Input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-primary/20 focus:border-primary"
          />
          {error && <p className="text-destructive text-sm">{error}</p>}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
          >
            {isLogin ? "Вход" : "Регистрация"}
          </Button>
        </form>

        <button
          onClick={() => {
            setIsLogin(!isLogin)
            setError("")
          }}
          className="w-full mt-4 text-sm text-primary hover:text-secondary transition-colors"
        >
          {isLogin ? "Создать аккаунт" : "Уже есть аккаунт? Вход"}
        </button>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground">
          <p className="font-semibold mb-2">Тестовые аккаунты:</p>
          <p>📧 ivan@example.com — Иван Петров</p>
          <p>📧 maria@example.com — Мария Сидорова</p>
          <p>📧 alex@example.com — Алексей Морозов</p>
          <p>📧 elena@example.com — Елена Васильева</p>
          <p>📧 danilo@example.com — Даниил Козлов</p>
          <p>📧 sophia@example.com — Софья Краснова</p>
          <p className="mt-2">🔐 Пароль: 123456</p>
        </div>
      </Card>
    </div>
  )
}
