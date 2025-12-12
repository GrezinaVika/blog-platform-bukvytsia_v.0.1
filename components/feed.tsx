"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import PostCard from "./post-card"

export default function Feed({ currentUser, allUsers, onUpdateUsers, onFollowAuthor }: any) {
  const getAllPosts = () => {
    const allPosts: any[] = []
    const following = currentUser.following || []
    const userIdsToShow = [currentUser.id, ...following]

    allUsers.forEach((user: any) => {
      if (userIdsToShow.includes(user.id) && user.posts) {
        user.posts.forEach((post: any) => {
          allPosts.push({
            ...post,
            authorId: user.id,
            authorName: user.name,
            authorEmail: user.email,
            authorAvatar: user.avatar,
          })
        })
      }
    })

    return allPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  const getRecommendedAuthors = () => {
    const following = currentUser.following || []
    return allUsers.filter((user: any) => user.id !== currentUser.id && !following.includes(user.id)).slice(0, 5)
  }

  const handleLike = (postId: string, authorId: number) => {
    const updatedUsers = allUsers.map((user: any) => {
      if (user.id === authorId) {
        return {
          ...user,
          posts: user.posts.map((post: any) => {
            if (post.id === postId) {
              const likes = post.likes || []
              const userLiked = likes.includes(currentUser.id)
              return {
                ...post,
                likes: userLiked ? likes.filter((id: number) => id !== currentUser.id) : [...likes, currentUser.id],
              }
            }
            return post
          }),
        }
      }
      return user
    })

    onUpdateUsers(updatedUsers)
  }

  const handleComment = (postId: string, authorId: number, comment: string) => {
    const updatedUsers = allUsers.map((user: any) => {
      if (user.id === authorId) {
        return {
          ...user,
          posts: user.posts.map((post: any) => {
            if (post.id === postId) {
              return {
                ...post,
                comments: [
                  ...(post.comments || []),
                  {
                    id: Date.now(),
                    authorId: currentUser.id,
                    authorName: currentUser.name,
                    text: comment,
                    createdAt: new Date().toISOString(),
                  },
                ],
              }
            }
            return post
          }),
        }
      }
      return user
    })

    onUpdateUsers(updatedUsers)
  }

  const handleEditPost = (postId: string, authorId: number, updatedPost: any) => {
    const updatedUsers = allUsers.map((user: any) => {
      if (user.id === authorId) {
        return {
          ...user,
          posts: user.posts.map((post: any) => (post.id === postId ? updatedPost : post)),
        }
      }
      return user
    })

    onUpdateUsers(updatedUsers)
  }

  const handleDeletePost = (postId: string, authorId: number) => {
    const updatedUsers = allUsers.map((user: any) => {
      if (user.id === authorId) {
        return {
          ...user,
          posts: user.posts.filter((post: any) => post.id !== postId),
        }
      }
      return user
    })

    onUpdateUsers(updatedUsers)
  }

  const allPosts = getAllPosts()
  const recommendedAuthors = getRecommendedAuthors()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Основная лента */}
      <div className="lg:col-span-2 space-y-6">
        {allPosts.length === 0 ? (
          <Card className="border-primary/20">
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground text-lg">Нет постов для отображения</p>
              <p className="text-muted-foreground text-sm mt-2">Подпишитесь на авторов, чтобы видеть их посты</p>
            </CardContent>
          </Card>
        ) : (
          allPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onLike={() => handleLike(post.id, post.authorId)}
              onComment={(comment) => handleComment(post.id, post.authorId, comment)}
              userLiked={(post.likes || []).includes(currentUser.id)}
              isOwner={post.authorId === currentUser.id}
              onEdit={(updatedPost) => handleEditPost(post.id, post.authorId, updatedPost)}
              onDelete={() => handleDeletePost(post.id, post.authorId)}
            />
          ))
        )}
      </div>

      {/* Боковая панель с рекомендациями */}
      <div className="space-y-4">
        {recommendedAuthors.length > 0 && (
          <Card className="border-primary/20 sticky top-24">
            <CardContent className="p-4 space-y-4">
              <h3 className="font-semibold text-foreground">Рекомендуемые авторы</h3>
              {recommendedAuthors.map((author: any) => (
                <div key={author.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{author.avatar}</span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{author.name}</p>
                      <p className="text-xs text-muted-foreground">{author.posts?.length || 0} постов</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => onFollowAuthor(author.id)}
                    size="sm"
                    className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
                  >
                    Подписаться
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Card className="border-primary/20">
          <CardContent className="p-4 space-y-4">
            <h3 className="font-semibold text-foreground">Все пользователи</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {allUsers
                .filter((user: any) => user.id !== currentUser.id)
                .map((user: any) => (
                  <div key={user.id} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{user.avatar}</span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.posts?.length || 0} постов</p>
                      </div>
                    </div>
                    {!(currentUser.following || []).includes(user.id) && (
                      <Button
                        onClick={() => onFollowAuthor(user.id)}
                        size="sm"
                        variant="outline"
                        className="border-primary/20 text-primary hover:bg-primary/5"
                      >
                        +
                      </Button>
                    )}
                    {(currentUser.following || []).includes(user.id) && (
                      <span className="text-xs text-primary font-semibold">✓</span>
                    )}
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
