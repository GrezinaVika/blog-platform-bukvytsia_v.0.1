"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Friends({ currentUser, allUsers, onUpdateUser, onUpdateUsers }: any) {
  const [searchQuery, setSearchQuery] = useState("")

  const handleFollow = (userId: number) => {
    const isFollowing = currentUser.following?.includes(userId)
    const updatedCurrentUser = {
      ...currentUser,
      following: isFollowing
        ? currentUser.following.filter((id: number) => id !== userId)
        : [...(currentUser.following || []), userId],
    }

    const updatedUsers = allUsers.map((user: any) => {
      if (user.id === currentUser.id) return updatedCurrentUser
      if (user.id === userId) {
        return {
          ...user,
          followers: isFollowing
            ? user.followers.filter((id: number) => id !== currentUser.id)
            : [...(user.followers || []), currentUser.id],
        }
      }
      return user
    })

    onUpdateUser(updatedCurrentUser)
    onUpdateUsers(updatedUsers)
  }

  const filteredUsers = allUsers.filter(
    (user: any) =>
      user.id !== currentUser.id &&
      (user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const isFollowing = (userId: number) => currentUser.following?.includes(userId) || false

  return (
    <div className="grid gap-6 max-w-4xl">
      <Card className="border-primary/20">
        <CardHeader>
          <h2 className="text-2xl font-bold text-primary">Найти авторов</h2>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Поиск по имени или email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-primary/20 focus:border-primary"
          />
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {filteredUsers.length === 0 ? (
          <Card className="border-primary/20">
            <CardContent className="text-center py-8">
              <p className="text-muted-foreground">Авторов не найдено</p>
            </CardContent>
          </Card>
        ) : (
          filteredUsers.map((user: any) => (
            <Card key={user.id} className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{user.avatar}</div>
                  <div>
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    {user.bio && <p className="text-sm text-foreground mt-1">{user.bio}</p>}
                  </div>
                </div>
                <Button
                  onClick={() => handleFollow(user.id)}
                  className={
                    isFollowing(user.id)
                      ? "bg-destructive hover:bg-destructive/90 text-white"
                      : "bg-primary hover:bg-primary/90 text-white"
                  }
                >
                  {isFollowing(user.id) ? "Отписаться" : "Подписаться"}
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {currentUser.following && currentUser.following.length > 0 && (
        <Card className="border-primary/20">
          <CardHeader>
            <h2 className="text-xl font-bold text-primary">На подписке ({currentUser.following.length})</h2>
          </CardHeader>
          <CardContent className="space-y-2">
            {currentUser.following.map((userId: number) => {
              const user = allUsers.find((u: any) => u.id === userId)
              return user ? (
                <div key={userId} className="p-3 bg-muted/50 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{user.avatar}</span>
                    <span className="font-semibold text-foreground">{user.name}</span>
                  </div>
                  <Button
                    onClick={() => handleFollow(userId)}
                    size="sm"
                    variant="ghost"
                    className="text-destructive hover:bg-destructive/10"
                  >
                    ✕
                  </Button>
                </div>
              ) : null
            })}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
