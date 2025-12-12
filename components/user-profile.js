// Заглушка для UserProfile компонента
export class UserProfile {
  constructor({ currentUser, onUpdateUser }) {
    this.currentUser = currentUser;
    this.onUpdateUser = onUpdateUser;
  }

  render() {
    const div = document.createElement('div');
    div.className = 'grid gap-6 max-w-3xl';
    div.innerHTML = `
      <div class="p-6 border border-primary/20 rounded-lg">
        <h2 class="text-2xl font-bold text-primary mb-4">Профиль</h2>
        <p class="text-muted-foreground">Компонент UserProfile в разработке</p>
      </div>
    `;
    return div;
  }
}

