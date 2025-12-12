// Тестовые данные для приложения

export const SEED_USERS = [
  {
    id: 1,
    name: "Иван Петров",
    email: "ivan@example.com",
    password: "123456",
    bio: "Писатель и разработчик. Люблю создавать истории.",
    avatar: "👨‍💼",
    followers: [],
    following: [],
    createdAt: new Date("2024-01-01").toISOString(),
  },
  {
    id: 2,
    name: "Мария Сидорова",
    email: "maria@example.com",
    password: "123456",
    bio: "Литературный критик и блогер. Обожаю хорошие книги.",
    avatar: "👩‍💻",
    followers: [],
    following: [],
    createdAt: new Date("2024-01-05").toISOString(),
  },
  {
    id: 3,
    name: "Алексей Морозов",
    email: "alex@example.com",
    password: "123456",
    bio: "Журналист и фотограф. Путешествую по миру.",
    avatar: "📷",
    followers: [],
    following: [],
    createdAt: new Date("2024-01-10").toISOString(),
  },
  {
    id: 4,
    name: "Елена Васильева",
    email: "elena@example.com",
    password: "123456",
    bio: "Поэтесса и переводчица. Вдохновляюсь природой.",
    avatar: "✍️",
    followers: [],
    following: [],
    createdAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: 5,
    name: "Даниил Козлов",
    email: "danilo@example.com",
    password: "123456",
    bio: "Научный блогер. Пишу о науке и технологиях.",
    avatar: "🔬",
    followers: [],
    following: [],
    createdAt: new Date("2024-01-20").toISOString(),
  },
  {
    id: 6,
    name: "Софья Краснова",
    email: "sophia@example.com",
    password: "123456",
    bio: "Фантастика и фэнтези. Автор нескольких романов.",
    avatar: "✨",
    followers: [],
    following: [],
    createdAt: new Date("2024-01-25").toISOString(),
  },
];

export const SEED_POSTS = [
  {
    id: 0,
    authorId: 1,
    title: "Начало моего пути как блогера",
    content:
      "Здравствуйте! Это мой первый пост на платформе Буквица. Я рад поделиться с вами своими мыслями о литературе, программировании и жизни в целом. Надеюсь, вам понравятся мои истории и размышления. Добро пожаловать в мой блог!",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%238B5CF6' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EНовое начало%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: 1,
    authorId: 2,
    title: "Как писать вдохновляющие истории",
    content:
      "Каждая хорошая история начинается с идеи. Самое важное - найти то, что действительно вас волнует. Потом нужно создать персонажей, которые читатели полюбят и запомнят. История должна иметь начало, развитие и конец, но не всегда в таком порядке...",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%238B5CF6' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EИскусство повествования%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: 2,
    authorId: 3,
    title: "Мое путешествие в Японию",
    content:
      "Япония - это страна контрастов. Древние храмы соседствуют с ультрасовременными небоскребами. Я побывал в Киото, Токио, Осаке. Каждый город имеет свой характер и историю. Народ очень дружелюбный и любопытный...",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%23A78BFA' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EПутешествия%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-02").toISOString(),
  },
  {
    id: 3,
    authorId: 4,
    title: "Стихи о весне",
    content:
      "Весна приходит с теплом и светом,\nОсвобождает землю от забвенья,\nПриносит новый ветерок с приветом,\nИ пробуждает душу вдохновенья.\n\nЗеленеют поля, расцветают сады,\nПоют птицы на ветках высоко,\nСбываются все долгожданные мечты,\nВесне открыто сердце широко.",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%23C4B5FD' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EПоэзия%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-03").toISOString(),
  },
  {
    id: 4,
    authorId: 5,
    title: "Будущее искусственного интеллекта",
    content:
      "Искусственный интеллект развивается быстрыми темпами. Сейчас нейросети уже могут писать тексты, создавать изображения, программировать. Но что будет дальше? Какие возможности откроются перед человечеством? И какие вызовы нас ожидают?",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%238B5CF6' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EТехнологии%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-04").toISOString(),
  },
  {
    id: 5,
    authorId: 6,
    title: "Новый мир - фантастический роман",
    content:
      "Я недавно закончил свой новый роман 'Новый мир'. История рассказывает о параллельной вселенной, где люди научились управлять временем. Главный герой - молодая девушка, которая случайно открыла портал в другое время...",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%23DDD6FE' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='%238B5CF6' text-anchor='middle' dy='.3em'%3EФантастика%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-05").toISOString(),
  },
  {
    id: 6,
    authorId: 2,
    title: "Критика современной литературы",
    content:
      "Современная литература развивается в интересном направлении. С одной стороны, у нас есть классические авторы, продолжающие традицию. С другой стороны, появляются молодые таланты со свежим взглядом. Но часто качество страдает от спешки и коммерциализации.",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%23A78BFA' width='400' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EЛитература%3C/text%3E%3C/svg%3E",
    likes: [],
    comments: [],
    createdAt: new Date("2024-02-06").toISOString(),
  },
];

