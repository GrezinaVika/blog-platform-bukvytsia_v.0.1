// Компонент формы входа/регистрации

export class LoginForm {
  constructor({ onLogin, onRegister, users }) {
    this.onLogin = onLogin;
    this.onRegister = onRegister;
    this.users = users;
    this.isLogin = true;
    this.email = '';
    this.password = '';
    this.name = '';
    this.error = '';
  }

  render() {
    const container = document.createElement('div');
    container.className = 'min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4';

    const card = document.createElement('div');
    card.className = 'w-full max-w-md p-8 border-2 border-primary/20 bg-card rounded-lg shadow-lg';

    // Заголовок
    const header = document.createElement('div');
    header.className = 'text-center mb-8';
    header.innerHTML = `
      <div class="text-5xl mb-4 font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
        Б
      </div>
      <h1 class="text-3xl font-bold text-primary mb-2">Буквица</h1>
      <p class="text-muted-foreground">Платформа для блогов</p>
    `;

    // Форма
    const form = document.createElement('form');
    form.className = 'space-y-4';
    form.addEventListener('submit', (e) => this.handleSubmit(e));

    // Поле имени (только для регистрации)
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = 'Ваше имя';
    nameInput.className = 'w-full px-4 py-2 border border-primary/20 rounded-lg focus:border-primary focus:outline-none';
    nameInput.style.display = this.isLogin ? 'none' : 'block';
    nameInput.addEventListener('input', (e) => {
      this.name = e.target.value;
    });

    // Поле email
    const emailInput = document.createElement('input');
    emailInput.type = 'email';
    emailInput.placeholder = 'Email';
    emailInput.className = 'w-full px-4 py-2 border border-primary/20 rounded-lg focus:border-primary focus:outline-none';
    emailInput.addEventListener('input', (e) => {
      this.email = e.target.value;
    });

    // Поле пароля
    const passwordInput = document.createElement('input');
    passwordInput.type = 'password';
    passwordInput.placeholder = 'Пароль';
    passwordInput.className = 'w-full px-4 py-2 border border-primary/20 rounded-lg focus:border-primary focus:outline-none';
    passwordInput.addEventListener('input', (e) => {
      this.password = e.target.value;
    });

    // Сообщение об ошибке
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-destructive text-sm';
    errorDiv.style.display = this.error ? 'block' : 'none';

    // Кнопка отправки
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.className = 'w-full px-4 py-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-lg font-semibold';
    submitButton.textContent = this.isLogin ? 'Вход' : 'Регистрация';

    // Переключение между входом и регистрацией
    const toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = 'w-full mt-4 text-sm text-primary hover:text-secondary transition-colors';
    toggleButton.textContent = this.isLogin ? 'Создать аккаунт' : 'Уже есть аккаунт? Вход';
    toggleButton.addEventListener('click', () => {
      this.isLogin = !this.isLogin;
      nameInput.style.display = this.isLogin ? 'none' : 'block';
      submitButton.textContent = this.isLogin ? 'Вход' : 'Регистрация';
      toggleButton.textContent = this.isLogin ? 'Создать аккаунт' : 'Уже есть аккаунт? Вход';
      this.error = '';
      errorDiv.textContent = '';
      errorDiv.style.display = 'none';
    });

    // Тестовые аккаунты
    const testAccounts = document.createElement('div');
    testAccounts.className = 'mt-6 p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground';
    testAccounts.innerHTML = `
      <p class="font-semibold mb-2">Тестовые аккаунты:</p>
      <p>📧 ivan@example.com — Иван Петров</p>
      <p>📧 maria@example.com — Мария Сидорова</p>
      <p>📧 alex@example.com — Алексей Морозов</p>
      <p>📧 elena@example.com — Елена Васильева</p>
      <p>📧 danilo@example.com — Даниил Козлов</p>
      <p>📧 sophia@example.com — Софья Краснова</p>
      <p class="mt-2">🔐 Пароль: 123456</p>
    `;

    form.appendChild(nameInput);
    form.appendChild(emailInput);
    form.appendChild(passwordInput);
    form.appendChild(errorDiv);
    form.appendChild(submitButton);

    card.appendChild(header);
    card.appendChild(form);
    card.appendChild(toggleButton);
    card.appendChild(testAccounts);
    container.appendChild(card);

    // Сохранить ссылки для обновления
    this.errorDiv = errorDiv;
    this.nameInput = nameInput;

    return container;
  }

  handleSubmit(e) {
    e.preventDefault();
    this.error = '';

    if (this.isLogin) {
      const user = this.users.find((u) => u.email === this.email && u.password === this.password);
      if (user) {
        this.onLogin(user);
      } else {
        this.error = 'Неверный email или пароль';
        this.errorDiv.textContent = this.error;
        this.errorDiv.style.display = 'block';
      }
    } else {
      if (!this.name.trim()) {
        this.error = 'Введите имя';
        this.errorDiv.textContent = this.error;
        this.errorDiv.style.display = 'block';
        return;
      }
      if (this.users.find((u) => u.email === this.email)) {
        this.error = 'Пользователь с таким email уже существует';
        this.errorDiv.textContent = this.error;
        this.errorDiv.style.display = 'block';
        return;
      }
      const newUser = {
        id: Date.now(),
        name: this.name,
        email: this.email,
        password: this.password,
        bio: '',
        avatar: '👤',
        posts: [],
        followers: [],
        following: [],
        createdAt: new Date().toISOString(),
      };
      this.onRegister(newUser);
    }
  }
}

