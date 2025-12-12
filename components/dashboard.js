// Компонент дашборда

import { Feed } from './feed.js';
import { UserProfile } from './user-profile.js';
import { Friends } from './friends.js';
import { CreatePost } from './create-post.js';

export class Dashboard {
  constructor({ currentUser, allUsers, onLogout, onUpdateUser, onUpdateUsers }) {
    this.currentUser = currentUser;
    this.allUsers = allUsers;
    this.onLogout = onLogout;
    this.onUpdateUser = onUpdateUser;
    this.onUpdateUsers = onUpdateUsers;
    this.activeTab = 'feed';
    this.showCreatePost = false;
  }

  render() {
    const container = document.createElement('div');
    container.className = 'min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5';

    // Header
    const header = document.createElement('header');
    header.className = 'sticky top-0 z-40 border-b border-primary/20 bg-background/95 backdrop-blur';
    header.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Б
          </div>
          <h1 class="text-2xl font-bold text-primary">Буквица</h1>
        </div>
        <div class="flex items-center gap-2">
          <button id="createPostBtn" class="px-4 py-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-lg font-semibold">
            ✏️ Новый пост
          </button>
          <button id="logoutBtn" class="px-4 py-2 border border-primary/20 text-primary hover:bg-primary/5 rounded-lg">
            Выход
          </button>
        </div>
      </div>
      <div class="border-t border-primary/10 bg-background/50">
        <div class="max-w-7xl mx-auto px-4 flex gap-8">
          <button data-tab="feed" class="tab-btn py-4 px-2 text-sm font-medium border-b-2 border-primary text-primary">
            📰 Лента
          </button>
          <button data-tab="profile" class="tab-btn py-4 px-2 text-sm font-medium border-b-2 border-transparent text-muted-foreground hover:text-foreground">
            👤 Профиль
          </button>
          <button data-tab="friends" class="tab-btn py-4 px-2 text-sm font-medium border-b-2 border-transparent text-muted-foreground hover:text-foreground">
            👥 Друзья
          </button>
        </div>
      </div>
    `;

    // Content area
    const main = document.createElement('main');
    main.className = 'max-w-7xl mx-auto px-4 py-8';
    main.id = 'dashboardContent';

    container.appendChild(header);
    container.appendChild(main);

    // Event listeners
    header.querySelector('#logoutBtn').addEventListener('click', () => {
      this.onLogout();
    });

    header.querySelector('#createPostBtn').addEventListener('click', () => {
      this.showCreatePost = true;
      this.renderContent();
    });

    header.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab;
        this.showCreatePost = false;
        this.updateTabs();
        this.renderContent();
      });
    });

    this.container = container;
    this.main = main;
    this.updateTabs();
    this.renderContent();

    return container;
  }

  updateTabs() {
    this.container.querySelectorAll('.tab-btn').forEach((btn) => {
      if (btn.dataset.tab === this.activeTab) {
        btn.className = 'tab-btn py-4 px-2 text-sm font-medium border-b-2 border-primary text-primary';
      } else {
        btn.className = 'tab-btn py-4 px-2 text-sm font-medium border-b-2 border-transparent text-muted-foreground hover:text-foreground';
      }
    });
  }

  renderContent() {
    this.main.innerHTML = '';

    if (this.showCreatePost) {
      const createPost = new CreatePost({
        currentUser: this.currentUser,
        onClose: () => {
          this.showCreatePost = false;
          this.renderContent();
        },
        onCreate: (post) => {
          const updatedUser = {
            ...this.currentUser,
            posts: [...(this.currentUser.posts || []), post],
          };
          this.onUpdateUser(updatedUser);
          this.showCreatePost = false;
          this.renderContent();
        },
      });
      this.main.appendChild(createPost.render());
      return;
    }

    if (this.activeTab === 'feed') {
      const feed = new Feed({
        currentUser: this.currentUser,
        allUsers: this.allUsers,
        onUpdateUsers: (users) => {
          this.allUsers = users;
          this.onUpdateUsers(users);
          this.renderContent();
        },
        onFollowAuthor: (authorId) => {
          const following = this.currentUser.following || [];
          if (!following.includes(authorId)) {
            const updatedUser = {
              ...this.currentUser,
              following: [...following, authorId],
            };
            this.onUpdateUser(updatedUser);
            this.renderContent();
          }
        },
      });
      this.main.appendChild(feed.render());
    } else if (this.activeTab === 'profile') {
      const profile = new UserProfile({
        currentUser: this.currentUser,
        onUpdateUser: (user) => {
          this.onUpdateUser(user);
          this.renderContent();
        },
      });
      this.main.appendChild(profile.render());
    } else if (this.activeTab === 'friends') {
      const friends = new Friends({
        currentUser: this.currentUser,
        allUsers: this.allUsers,
        onUpdateUser: (user) => {
          this.onUpdateUser(user);
          this.renderContent();
        },
        onUpdateUsers: (users) => {
          this.allUsers = users;
          this.onUpdateUsers(users);
          this.renderContent();
        },
      });
      this.main.appendChild(friends.render());
    }
  }
}

