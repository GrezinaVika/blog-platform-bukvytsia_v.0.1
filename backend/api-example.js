/**
 * Пример использования API Буквица на JavaScript
 */

const API_BASE_URL = 'http://localhost:8000';

// Хранилище токена
let authToken = null;

/**
 * Базовый метод для HTTP запросов
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Request failed');
  }

  return response.json();
}

/**
 * Аутентификация
 */
const auth = {
  // Регистрация
  async register(userData) {
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return data;
  },

  // Вход
  async login(email, password) {
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    authToken = data.access_token;
    return data;
  },

  // Получить текущего пользователя
  async getCurrentUser() {
    return await apiRequest('/api/auth/me');
  },
};

/**
 * Пользователи
 */
const users = {
  // Получить всех пользователей
  async getAll(search = null, skip = 0, limit = 100) {
    const params = new URLSearchParams({ skip, limit });
    if (search) params.append('search', search);
    return await apiRequest(`/api/users?${params}`);
  },

  // Получить пользователя по ID
  async getById(userId) {
    return await apiRequest(`/api/users/${userId}`);
  },

  // Обновить профиль
  async updateProfile(userData) {
    return await apiRequest('/api/users/me', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  // Получить подписки
  async getFollowing() {
    return await apiRequest('/api/users/me/following');
  },

  // Получить подписчиков
  async getFollowers() {
    return await apiRequest('/api/users/me/followers');
  },

  // Подписаться на пользователя
  async follow(userId) {
    return await apiRequest(`/api/users/${userId}/follow`, {
      method: 'POST',
    });
  },

  // Отписаться от пользователя
  async unfollow(userId) {
    return await apiRequest(`/api/users/${userId}/follow`, {
      method: 'DELETE',
    });
  },

  // Переключить подписку
  async toggleFollow(userId) {
    return await apiRequest(`/api/users/${userId}/toggle-follow`, {
      method: 'POST',
    });
  },
};

/**
 * Посты
 */
const posts = {
  // Получить все посты
  async getAll(skip = 0, limit = 100) {
    const params = new URLSearchParams({ skip, limit });
    return await apiRequest(`/api/posts?${params}`);
  },

  // Получить ленту
  async getFeed(skip = 0, limit = 100) {
    const params = new URLSearchParams({ skip, limit });
    return await apiRequest(`/api/posts/feed?${params}`);
  },

  // Получить пост по ID
  async getById(postId) {
    return await apiRequest(`/api/posts/${postId}`);
  },

  // Получить посты пользователя
  async getByUser(userId, skip = 0, limit = 100) {
    const params = new URLSearchParams({ skip, limit });
    return await apiRequest(`/api/posts/user/${userId}?${params}`);
  },

  // Создать пост
  async create(postData) {
    return await apiRequest('/api/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  },

  // Обновить пост
  async update(postId, postData) {
    return await apiRequest(`/api/posts/${postId}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
    });
  },

  // Удалить пост
  async delete(postId) {
    return await apiRequest(`/api/posts/${postId}`, {
      method: 'DELETE',
    });
  },

  // Поставить/убрать лайк
  async toggleLike(postId) {
    return await apiRequest(`/api/posts/${postId}/like`, {
      method: 'POST',
    });
  },
};

/**
 * Комментарии
 */
const comments = {
  // Получить комментарии к посту
  async getByPost(postId, skip = 0, limit = 100) {
    const params = new URLSearchParams({ skip, limit });
    return await apiRequest(`/api/comments/post/${postId}?${params}`);
  },

  // Создать комментарий
  async create(postId, text) {
    return await apiRequest(`/api/comments/post/${postId}`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  },

  // Удалить комментарий
  async delete(commentId) {
    return await apiRequest(`/api/comments/${commentId}`, {
      method: 'DELETE',
    });
  },
};

/**
 * Пример использования
 */
async function example() {
  try {
    // 1. Регистрация
    const newUser = await auth.register({
      name: 'Тестовый Пользователь',
      email: 'test@example.com',
      password: '123456',
      bio: 'Тестовый профиль',
      avatar: '👤',
    });
    console.log('Зарегистрирован:', newUser);

    // 2. Вход
    const loginData = await auth.login('test@example.com', '123456');
    console.log('Вход выполнен, токен получен');

    // 3. Получить текущего пользователя
    const currentUser = await auth.getCurrentUser();
    console.log('Текущий пользователь:', currentUser);

    // 4. Создать пост
    const post = await posts.create({
      title: 'Мой первый пост',
      content: 'Содержание поста...',
      image: null,
    });
    console.log('Пост создан:', post);

    // 5. Получить ленту
    const feed = await posts.getFeed();
    console.log('Лента:', feed);

    // 6. Получить всех пользователей
    const allUsers = await users.getAll();
    console.log('Все пользователи:', allUsers);

    // 7. Подписаться на пользователя
    if (allUsers.length > 1) {
      await users.follow(allUsers[1].id);
      console.log('Подписались на пользователя');
    }

    // 8. Поставить лайк
    if (feed.length > 0) {
      await posts.toggleLike(feed[0].id);
      console.log('Лайк поставлен');
    }

    // 9. Создать комментарий
    if (feed.length > 0) {
      const comment = await comments.create(feed[0].id, 'Отличный пост!');
      console.log('Комментарий создан:', comment);
    }

  } catch (error) {
    console.error('Ошибка:', error.message);
  }
}

// Экспорт для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { auth, users, posts, comments, API_BASE_URL };
}

// Для использования в браузере
if (typeof window !== 'undefined') {
  window.BukvitsaAPI = { auth, users, posts, comments, API_BASE_URL };
}

