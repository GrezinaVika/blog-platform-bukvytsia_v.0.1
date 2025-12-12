// Заглушка для CreatePost компонента
export class CreatePost {
  constructor({ currentUser, onClose, onCreate }) {
    this.currentUser = currentUser;
    this.onClose = onClose;
    this.onCreate = onCreate;
  }

  render() {
    const div = document.createElement('div');
    div.className = 'fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50';
    div.innerHTML = `
      <div class="w-full max-w-2xl p-6 bg-card border border-primary/20 rounded-lg">
        <h2 class="text-2xl font-bold text-primary mb-4">Создать пост</h2>
        <p class="text-muted-foreground mb-4">Компонент CreatePost в разработке</p>
        <button class="px-4 py-2 bg-primary text-white rounded-lg" onclick="this.closest('.fixed').remove()">Закрыть</button>
      </div>
    `;
    return div;
  }
}

