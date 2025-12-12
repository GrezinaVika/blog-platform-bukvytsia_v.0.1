// ============================================
// БУКВИЦА - Платформа для блогов
// ============================================

const app = {
  currentUser: null,
  users: [],
  posts: [],
  comments: [],
  selectedPostId: null,

  // Инициализация приложения
  init() {
    this.loadData()
    this.createTestUsers()
    this.showAuthPage()
  },

  // ============ DATA MANAGEMENT ============

  loadData() {
    const users = localStorage.getItem("bukvitsa_users")
    const posts = localStorage.getItem("bukvitsa_posts")
    const comments = localStorage.getItem("bukvitsa_comments")

    this.users = users ? JSON.parse(users) : []
    this.posts = posts ? JSON.parse(posts) : []
    this.comments = comments ? JSON.parse(comments) : []
  },

  saveData() {
    localStorage.setItem("bukvitsa_users", JSON.stringify(this.users))
    localStorage.setItem("bukvitsa_posts", JSON.stringify(this.posts))
    localStorage.setItem("bukvitsa_comments", JSON.stringify(this.comments))
  },

  createTestUsers() {
    if (this.users.length > 0) return

    this.users = [
      {
        id: "1",
        name: "Иван Петров",
        email: "ivan@example.com",
        password: "123456",
        bio: "Писатель и блогер. Люблю делиться своими мыслями.",
        following: ["2", "3"],
        followers: ["2", "3"],
      },
      {
        id: "2",
        name: "Мария Сидорова",
        email: "maria@example.com",
        password: "123456",
        bio: "Творческий человек, люблю путешествия.",
        following: ["1"],
        followers: ["1"],
      },
      {
        id: "3",
        name: "Алекс Волков",
        email: "alex@example.com",
        password: "123456",
        bio: "Технолог и мечтатель.",
        following: ["1"],
        followers: ["1"],
      },
    ]

    // Создаем тестовые посты
    const now = new Date()
    this.posts = [
      {
        id: "1",
        authorId: "1",
        title: "Мой первый пост на Буквице",
        content: "Я рад представить вам мой блог на платформе Буквица. Здесь я буду делиться своими мыслями и идеями.",
        image: null,
        likes: ["2"],
        createdAt: new Date(now.getTime() - 86400000).toISOString(),
      },
      {
        id: "2",
        authorId: "2",
        title: "Путешествие в горы",
        content: "На выходных я посетила горы и получила незабываемые впечатления. Природа просто чудесна!",
        image: null,
        likes: ["1"],
        createdAt: new Date(now.getTime() - 172800000).toISOString(),
      },
      {
        id: "3",
        authorId: "3",
        title: "Будущее технологий",
        content:
          "Я считаю, что технологии будут играть огромную роль в нашем будущем. Давайте вместе строить лучший мир!",
        image: null,
        likes: ["1", "2"],
        createdAt: new Date(now.getTime() - 259200000).toISOString(),
      },
    ]

    this.saveData()
  },

  // ============ AUTH ============

  showAuthPage() {
    document.getElementById("authPage").style.display = "flex"
    document.getElementById("mainPage").style.display = "none"
  },

  showLoginForm() {
    document.getElementById("loginForm").classList.add("active")
    document.getElementById("registerForm").classList.remove("active")
    document.querySelectorAll(".toggle-btn").forEach((btn) => btn.classList.remove("active"))
    document.querySelectorAll(".toggle-btn")[0].classList.add("active")
  },

  showRegisterForm() {
    document.getElementById("loginForm").classList.remove("active")
    document.getElementById("registerForm").classList.add("active")
    document.querySelectorAll(".toggle-btn").forEach((btn) => btn.classList.remove("active"))
    document.querySelectorAll(".toggle-btn")[1].classList.add("active")
  },

  login() {
    const email = document.getElementById("loginEmail").value
    const password = document.getElementById("loginPassword").value

    const user = this.users.find((u) => u.email === email && u.password === password)
    if (user) {
      this.currentUser = user
      this.showMainApp()
      this.showFeed()
    } else {
      alert("Неверные учетные данные")
    }
  },

  register() {
    const name = document.getElementById("registerName").value
    const email = document.getElementById("registerEmail").value
    const password = document.getElementById("registerPassword").value
    const passwordConfirm = document.getElementById("registerPassword2").value

    if (!name || !email || !password) {
      alert("Заполните все поля")
      return
    }

    if (password !== passwordConfirm) {
      alert("Пароли не совпадают")
      return
    }

    if (this.users.some((u) => u.email === email)) {
      alert("Пользователь с таким email уже существует")
      return
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      bio: "",
      following: [],
      followers: [],
    }

    this.users.push(newUser)
    this.saveData()
    this.currentUser = newUser
    this.showMainApp()
    this.showFeed()
  },

  logout() {
    this.currentUser = null
    document.getElementById("loginEmail").value = ""
    document.getElementById("loginPassword").value = ""
    document.getElementById("registerName").value = ""
    document.getElementById("registerEmail").value = ""
    document.getElementById("registerPassword").value = ""
    document.getElementById("registerPassword2").value = ""
    this.showAuthPage()
  },

  // ============ NAVIGATION ============

  showMainApp() {
    document.getElementById("authPage").style.display = "none"
    document.getElementById("mainPage").style.display = "flex"
  },

  showSection(sectionId) {
    document.querySelectorAll(".section").forEach((s) => {
      s.classList.remove("active")
    })
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.remove("active")
    })

    const section = document.getElementById(sectionId)
    if (section) {
      section.classList.add("active")
    }

    const navBtn = document.querySelector(`[onclick="show${sectionId.replace("Section", "")}()"]`)
    if (navBtn) {
      navBtn.classList.add("active")
    }
  },

  showFeed() {
    this.showSection("feedSection")
    this.renderFeed()
    document.querySelector('[onclick="showFeed()"]').classList.add("active")
  },

  showCreatePost() {
    this.showSection("createPostSection")
    document.querySelector('[onclick="showCreatePost()"]').classList.add("active")
  },

  showFriends() {
    this.showSection("friendsSection")
    this.renderFriends()
    document.querySelector('[onclick="showFriends()"]').classList.add("active")
  },

  showProfile() {
    this.showSection("profileSection")
    this.renderProfile()
    document.querySelector('[onclick="showProfile()"]').classList.add("active")
  },

  showUsers() {
    this.showSection("usersSection")
    this.renderUsers()
    document.querySelector('[onclick="showUsers()"]').classList.add("active")
  },

  // ============ FEED ============

  renderFeed() {
    const feedPosts = this.posts
      .filter((p) => this.currentUser.following.includes(p.authorId) || p.authorId === this.currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

    const html =
      feedPosts.length === 0
        ? '<div class="empty-state">📝 Подпишитесь на авторов, чтобы видеть их посты</div>'
        : feedPosts.map((post) => this.createPostHTML(post)).join("")

    document.getElementById("postsContainer").innerHTML = html
  },

  createPostHTML(post) {
    const author = this.users.find((u) => u.id === post.authorId)
    const date = new Date(post.createdAt).toLocaleDateString("ru-RU")
    const isLiked = post.likes.includes(this.currentUser.id)
    const isOwn = post.authorId === this.currentUser.id

    return `
            <div class="post">
                <div class="post-header">
                    <div class="post-author" onclick="app.viewUserProfile('${post.authorId}')">
                        <div class="avatar">${author.name.charAt(0)}</div>
                        <div>
                            <div class="post-author-name">${author.name}</div>
                            <div class="post-author-email">${author.email}</div>
                        </div>
                    </div>
                    <div class="post-meta">
                        <span class="post-time">${date}</span>
                        ${isOwn ? `<button class="post-actions-btn" onclick="app.deletePost('${post.id}')">🗑️</button>` : ""}
                    </div>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <div class="post-content">${post.content}</div>
                ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ""}
                <div class="post-footer">
                    <button class="post-action ${isLiked ? "liked" : ""}" onclick="app.toggleLike('${post.id}')">
                        ${isLiked ? "❤️" : "🤍"} ${post.likes.length}
                    </button>
                    <button class="post-action" onclick="app.openCommentsModal('${post.id}')">
                        💬 ${this.comments.filter((c) => c.postId === post.id).length}
                    </button>
                </div>
            </div>
        `
  },

  deletePost(postId) {
    if (confirm("Удалить пост?")) {
      this.posts = this.posts.filter((p) => p.id !== postId)
      this.comments = this.comments.filter((c) => c.postId !== postId)
      this.saveData()
      this.renderFeed()
    }
  },

  toggleLike(postId) {
    const post = this.posts.find((p) => p.id === postId)
    if (!post) return

    const idx = post.likes.indexOf(this.currentUser.id)
    if (idx > -1) {
      post.likes.splice(idx, 1)
    } else {
      post.likes.push(this.currentUser.id)
    }

    this.saveData()
    this.renderFeed()
  },

  // ============ CREATE POST ============

  publishPost() {
    const title = document.getElementById("postTitle").value
    const content = document.getElementById("postContent").value
    const imagePreview = document.getElementById("imagePreview")
    const image = imagePreview.innerHTML ? imagePreview.querySelector("img")?.src : null

    if (!title || !content) {
      alert("Заполните заголовок и текст")
      return
    }

    const newPost = {
      id: Date.now().toString(),
      authorId: this.currentUser.id,
      title,
      content,
      image,
      likes: [],
      createdAt: new Date().toISOString(),
    }

    this.posts.push(newPost)
    this.saveData()
    document.getElementById("postTitle").value = ""
    document.getElementById("postContent").value = ""
    document.getElementById("imagePreview").innerHTML = ""
    this.showFeed()
  },

  formatText(format) {
    const textarea = document.getElementById("postContent")
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const text = textarea.value
    const selectedText = text.substring(start, end)

    let wrapped = selectedText
    if (format === "bold") wrapped = `**${selectedText}**`
    if (format === "italic") wrapped = `*${selectedText}*`
    if (format === "underline") wrapped = `__${selectedText}__`

    textarea.value = text.substring(0, start) + wrapped + text.substring(end)
    textarea.focus()
  },

  // ============ IMAGE UPLOAD ============

  handleImageUpload(event) {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const img = document.createElement("img")
      img.src = e.target.result
      const container = document.getElementById("imagePreview")
      container.innerHTML = `
                <img src="${e.target.result}" alt="preview">
                <button type="button" class="remove-image-btn" onclick="document.getElementById('imagePreview').innerHTML = ''; document.getElementById('postImage').value = '';">×</button>
            `
    }
    reader.readAsDataURL(file)
  },

  // Привязываем обработчик к input
  init() {
    this.loadData()
    this.createTestUsers()
    this.showAuthPage()
    document.getElementById("postImage").addEventListener("change", (e) => this.handleImageUpload(e))
  },

  // ============ PROFILE ============

  renderProfile() {
    const userPosts = this.posts.filter((p) => p.authorId === this.currentUser.id)

    document.getElementById("profileAvatar").textContent = this.currentUser.name.charAt(0)
    document.getElementById("profileName").textContent = this.currentUser.name
    document.getElementById("profileEmail").textContent = this.currentUser.email
    document.getElementById("profileBio").textContent = this.currentUser.bio || "Биография не заполнена"
    document.getElementById("userPostsCount").textContent = userPosts.length
    document.getElementById("userFollowersCount").textContent = this.currentUser.followers.length
    document.getElementById("userFollowingCount").textContent = this.currentUser.following.length

    const html =
      userPosts.length === 0
        ? '<div class="empty-state">📝 Вы еще не создали ни одного поста</div>'
        : userPosts.map((p) => this.createPostHTML(p)).join("")

    document.getElementById("userPostsList").innerHTML = html
  },

  editProfile() {
    document.getElementById("editName").value = this.currentUser.name
    document.getElementById("editBio").value = this.currentUser.bio
    document.getElementById("editProfileForm").style.display = "block"
  },

  cancelEditProfile() {
    document.getElementById("editProfileForm").style.display = "none"
  },

  saveProfile() {
    this.currentUser.name = document.getElementById("editName").value
    this.currentUser.bio = document.getElementById("editBio").value
    this.saveData()
    document.getElementById("editProfileForm").style.display = "none"
    this.renderProfile()
  },

  // ============ FRIENDS ============

  renderFriends() {
    const friends = this.users.filter((u) => this.currentUser.following.includes(u.id))

    const html =
      friends.length === 0
        ? '<div class="empty-state">👥 Вы еще не подписаны на авторов</div>'
        : friends
            .map(
              (friend) => `
            <div class="friend-card">
                <div class="avatar" style="margin: 0 auto 12px;">${friend.name.charAt(0)}</div>
                <h3 onclick="app.viewUserProfile('${friend.id}')">${friend.name}</h3>
                <p>${friend.email}</p>
                <div class="friend-card-actions">
                    <button class="btn-secondary" onclick="app.viewUserProfile('${friend.id}')">Профиль</button>
                    <button class="btn-danger" onclick="app.unfollow('${friend.id}')">Отписаться</button>
                </div>
            </div>
        `,
            )
            .join("")

    document.getElementById("friendsList").innerHTML = html
  },

  // ============ USERS ============

  renderUsers() {
    const otherUsers = this.users.filter((u) => u.id !== this.currentUser.id)

    const html =
      otherUsers.length === 0
        ? '<div class="empty-state">🔍 Нет других пользователей</div>'
        : otherUsers
            .map(
              (user) => `
            <div class="user-card">
                <div class="avatar" style="margin: 0 auto 12px;">${user.name.charAt(0)}</div>
                <h3 onclick="app.viewUserProfile('${user.id}')">${user.name}</h3>
                <p>${user.email}</p>
                <p>${user.followers.length} подписчиков</p>
                <div class="user-card-actions">
                    <button class="btn-primary" onclick="app.follow('${user.id}')">Подписаться</button>
                    <button class="btn-secondary" onclick="app.viewUserProfile('${user.id}')">Профиль</button>
                </div>
            </div>
        `,
            )
            .join("")

    document.getElementById("usersList").innerHTML = html
  },

  searchUsers() {
    const query = document.getElementById("userSearchInput").value.toLowerCase()
    const otherUsers = this.users.filter(
      (u) =>
        u.id !== this.currentUser.id && (u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)),
    )

    const html =
      query.trim() === ""
        ? '<div class="empty-state">🔍 Введите имя или email для поиска</div>'
        : otherUsers.length === 0
          ? '<div class="empty-state">🔍 Авторы не найдены</div>'
          : otherUsers
              .map(
                (user) => `
            <div class="user-card">
                <div class="avatar" style="margin: 0 auto 12px;">${user.name.charAt(0)}</div>
                <h3 onclick="app.viewUserProfile('${user.id}')">${user.name}</h3>
                <p>${user.email}</p>
                <p>${user.followers.length} подписчиков</p>
                <div class="user-card-actions">
                    <button class="btn-primary" onclick="app.follow('${user.id}')">Подписаться</button>
                    <button class="btn-secondary" onclick="app.viewUserProfile('${user.id}')">Профиль</button>
                </div>
            </div>
        `,
              )
              .join("")

    document.getElementById("usersList").innerHTML = html
  },

  follow(userId) {
    const user = this.users.find((u) => u.id === userId)
    if (!user) return

    if (!this.currentUser.following.includes(userId)) {
      this.currentUser.following.push(userId)
      user.followers.push(this.currentUser.id)
      this.saveData()
      this.renderUsers()
    }
  },

  unfollow(userId) {
    const user = this.users.find((u) => u.id === userId)
    if (!user) return

    this.currentUser.following = this.currentUser.following.filter((id) => id !== userId)
    user.followers = user.followers.filter((id) => id !== this.currentUser.id)
    this.saveData()
    this.renderFriends()
  },

  viewUserProfile(userId) {
    const user = this.users.find((u) => u.id === userId)
    if (!user) return

    const userPosts = this.posts.filter((p) => p.authorId === userId)
    const isFollowing = this.currentUser.following.includes(userId)

    document.getElementById("otherProfileAvatar").textContent = user.name.charAt(0)
    document.getElementById("otherProfileName").textContent = user.name
    document.getElementById("otherProfileBio").textContent = user.bio || "Биография не заполнена"
    document.getElementById("otherUserPostsCount").textContent = userPosts.length

    const addBtn = document.getElementById("addFriendBtn")
    const removeBtn = document.getElementById("removeFriendBtn")

    if (isFollowing) {
      addBtn.style.display = "none"
      removeBtn.style.display = "block"
      removeBtn.onclick = () => this.unfollow(userId)
    } else {
      addBtn.style.display = "block"
      removeBtn.style.display = "none"
      addBtn.onclick = () => this.follow(userId)
    }

    const html =
      userPosts.length === 0
        ? '<div class="empty-state">📝 Этот автор еще не создал ни одного поста</div>'
        : userPosts
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map((p) => this.createPostHTML(p))
            .join("")

    document.getElementById("otherUserPostsList").innerHTML = html
    this.showSection("otherProfileSection")
  },

  addFriend() {
    // Реализуется через follow()
  },

  removeFriend() {
    // Реализуется через unfollow()
  },

  // ============ COMMENTS ============

  openCommentsModal(postId) {
    this.selectedPostId = postId
    const postComments = this.comments.filter((c) => c.postId === postId)

    const html =
      postComments.length === 0
        ? '<div class="empty-state">Комментариев еще нет</div>'
        : postComments
            .map((comment) => {
              const author = this.users.find((u) => u.id === comment.authorId)
              return `
                <div class="comment">
                    <div class="avatar">${author.name.charAt(0)}</div>
                    <div class="comment-body">
                        <div class="comment-author">${author.name}</div>
                        <div class="comment-text">${comment.text}</div>
                    </div>
                </div>
            `
            })
            .join("")

    document.getElementById("commentsList").innerHTML = html
    document.getElementById("newComment").value = ""
    document.getElementById("commentsModal").style.display = "flex"
  },

  closeCommentsModal() {
    document.getElementById("commentsModal").style.display = "none"
    this.selectedPostId = null
  },

  addComment() {
    const text = document.getElementById("newComment").value.trim()
    if (!text) return

    const newComment = {
      id: Date.now().toString(),
      postId: this.selectedPostId,
      authorId: this.currentUser.id,
      text,
      createdAt: new Date().toISOString(),
    }

    this.comments.push(newComment)
    this.saveData()
    this.openCommentsModal(this.selectedPostId)
  },
}

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  app.loadData()
  app.createTestUsers()
  app.showAuthPage()
  document.getElementById("postImage").addEventListener("change", (e) => app.handleImageUpload(e))
})

// Глобальные функции для onclick
function showLoginForm() {
  app.showLoginForm()
}
function showRegisterForm() {
  app.showRegisterForm()
}
function login() {
  app.login()
}
function register() {
  app.register()
}
function logout() {
  app.logout()
}
function showFeed() {
  app.showFeed()
}
function showCreatePost() {
  app.showCreatePost()
}
function showFriends() {
  app.showFriends()
}
function showProfile() {
  app.showProfile()
}
function showUsers() {
  app.showUsers()
}
function publishPost() {
  app.publishPost()
}
function formatText(format) {
  app.formatText(format)
}
function searchUsers() {
  app.searchUsers()
}
function editProfile() {
  app.editProfile()
}
function cancelEditProfile() {
  app.cancelEditProfile()
}
function saveProfile() {
  app.saveProfile()
}
function openCommentsModal(postId) {
  app.openCommentsModal(postId)
}
function closeCommentsModal() {
  app.closeCommentsModal()
}
function addComment() {
  app.addComment()
}
