// Заглушка для Friends компонента
export class Friends {
  constructor({ currentUser, allUsers, onUpdateUser, onUpdateUsers }) {
    this.currentUser = currentUser;
    this.allUsers = allUsers;
    this.onUpdateUser = onUpdateUser;
    this.onUpdateUsers = onUpdateUsers;
  }

  render() {
    const div = document.createElement('div');
    div.className = 'grid gap-6 max-w-4xl';
    div.innerHTML = `
      <div class="p-6 border border-primary/20 rounded-lg">
        <h2 class="text-2xl font-bold text-primary mb-4">Друзья</h2>
        <p class="text-muted-foreground">Компонент Friends в разработке</p>
      </div>
    `;
    return div;
  }
}

