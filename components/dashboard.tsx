"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Feed from "./feed"
import UserProfile from "./user-profile"
import Friends from "./friends"
import CreatePost from "./create-post"

export default function Dashboard({ currentUser, allUsers, onLogout, onUpdateUser, onUpdateUsers }: any) {
  const [activeTab, setActiveTab] = useState<"feed" | "profile" | "friends">("feed")
  const [showCreatePost, setShowCreatePost] = useState(false)

  const handleCreatePost = (post: any) => {
    const updatedUser = {
      ...currentUser,
      posts: [...(currentUser.posts || []), post],
    }
    onUpdateUser(updatedUser)
  }

  const handleFollowAuthor = (authorId: number) => {
    const following = currentUser.following || []
    if (!following.includes(authorId)) {
      const updatedUser = {
        ...currentUser,
        following: [...following, authorId],
      }
      onUpdateUser(updatedUser)
    }
  }

  const handleUpdateUsers = (updatedUsers: any[]) => {
    onUpdateUsers(updatedUsers)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-primary/20 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Б
            </div>
            <h1 className="text-2xl font-bold text-primary">Буквица</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShowCreatePost(true)}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
            >
              ✏️ Новый пост
            </Button>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-primary/20 text-primary hover:bg-primary/5 bg-transparent"
            >
              Выход
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t border-primary/10 bg-background/50">
          <div className="max-w-7xl mx-auto px-4 flex gap-8">
            {(["feed", "profile", "friends"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "feed" && "📰 Лента"}
                {tab === "profile" && "👤 Профиль"}
                {tab === "friends" && "👥 Друзья"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "feed" && (
          <Feed
            currentUser={currentUser}
            allUsers={allUsers}
            onUpdateUsers={handleUpdateUsers}
            onFollowAuthor={handleFollowAuthor}
          />
        )}
        {activeTab === "profile" && <UserProfile currentUser={currentUser} onUpdateUser={onUpdateUser} />}
        {activeTab === "friends" && (
          <Friends
            currentUser={currentUser}
            allUsers={allUsers}
            onUpdateUser={onUpdateUser}
            onUpdateUsers={handleUpdateUsers}
          />
        )}
      </main>

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePost currentUser={currentUser} onClose={() => setShowCreatePost(false)} onCreate={handleCreatePost} />
      )}
    </div>
  )
}
