// Заглушка для Feed компонента
export class Feed {
  constructor({ currentUser, allUsers, onUpdateUsers, onFollowAuthor }) {
    this.currentUser = currentUser;
    this.allUsers = allUsers;
    this.onUpdateUsers = onUpdateUsers;
    this.onFollowAuthor = onFollowAuthor;
  }

  render() {
    const div = document.createElement('div');
    div.className = 'grid grid-cols-1 lg:grid-cols-3 gap-6';
    div.innerHTML = '<p class="text-center text-muted-foreground">Компонент Feed в разработке</p>';
    return div;
  }
}

