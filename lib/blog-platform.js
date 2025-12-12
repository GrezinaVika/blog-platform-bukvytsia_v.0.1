// ============================================
// БУКВИЦА - Главный класс приложения
// ============================================

import { SEED_USERS, SEED_POSTS } from './seed-data.js';
import { LoginForm } from '../components/login-form.js';
import { Dashboard } from '../components/dashboard.js';

export class BlogPlatform {
  constructor(rootElement) {
    this.root = rootElement;
    this.currentUser = null;
    this.users = [];
    this.initialized = false;
  }

  init() {
    this.loadData();
    this.render();
    this.initialized = true;
  }

  loadData() {
    const savedUsers = localStorage.getItem('bukvitsia_users');
    const savedCurrentUser = localStorage.getItem('bukvitsia_current_user');

    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    } else {
      // Инициализация с тестовыми данными
      this.users = SEED_USERS.map((user) => ({
        ...user,
        following: SEED_USERS.filter((u) => u.id !== user.id).map((u) => u.id),
        posts: SEED_POSTS.filter((post) => post.authorId === user.id),
      }));
      localStorage.setItem('bukvitsia_users', JSON.stringify(this.users));
    }

    if (savedCurrentUser) {
      this.currentUser = JSON.parse(savedCurrentUser);
      // Обновить данные пользователя из общего списка
      const updatedUser = this.users.find((u) => u.id === this.currentUser.id);
      if (updatedUser) {
        this.currentUser = updatedUser;
      }
    }
  }

  saveData() {
    localStorage.setItem('bukvitsia_users', JSON.stringify(this.users));
    if (this.currentUser) {
      localStorage.setItem('bukvitsia_current_user', JSON.stringify(this.currentUser));
    }
  }

  handleLogin(user) {
    this.currentUser = user;
    this.saveData();
    this.render();
  }

  handleRegister(newUser) {
    this.users = [...this.users, newUser];
    this.saveData();
    this.handleLogin(newUser);
  }

  handleLogout() {
    this.currentUser = null;
    localStorage.removeItem('bukvitsia_current_user');
    this.render();
  }

  handleUpdateUser(updatedUser) {
    this.currentUser = updatedUser;
    this.users = this.users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    this.saveData();
    this.render();
  }

  handleUpdateUsers(updatedUsers) {
    this.users = updatedUsers;
    // Обновить текущего пользователя если он в списке
    if (this.currentUser) {
      const updatedUser = updatedUsers.find((u) => u.id === this.currentUser.id);
      if (updatedUser) {
        this.currentUser = updatedUser;
      }
    }
    this.saveData();
    this.render();
  }

  render() {
    if (!this.root) return;

    if (!this.currentUser) {
      // Показать форму входа/регистрации
      this.root.innerHTML = '';
      const loginForm = new LoginForm({
        onLogin: (user) => this.handleLogin(user),
        onRegister: (user) => this.handleRegister(user),
        users: this.users,
      });
      this.root.appendChild(loginForm.render());
    } else {
      // Показать дашборд
      this.root.innerHTML = '';
      const dashboard = new Dashboard({
        currentUser: this.currentUser,
        allUsers: this.users,
        onLogout: () => this.handleLogout(),
        onUpdateUser: (user) => this.handleUpdateUser(user),
        onUpdateUsers: (users) => this.handleUpdateUsers(users),
      });
      this.root.appendChild(dashboard.render());
    }
  }
}

