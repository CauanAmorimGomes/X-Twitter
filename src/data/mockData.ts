import { User, Post, Notification } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'johndoe',
    displayName: 'John Doe',
    email: 'john@example.com',
    bio: '🚀 Full-Stack Developer | React & TypeScript enthusiast | Building cool stuff',
    avatar: '',
    banner: '',
    followers: ['user-2', 'user-3', 'user-4', 'user-5', 'user-6'],
    following: ['user-2', 'user-3'],
    joinedAt: '2023-01-15T00:00:00Z',
    verified: true,
    location: 'São Paulo, Brasil',
    website: 'https://johndoe.dev',
  },
  {
    id: 'user-2',
    username: 'janedeveloper',
    displayName: 'Jane Developer 💻',
    email: 'jane@example.com',
    bio: 'Senior Frontend Engineer @BigTech | Open Source contributor | Coffee addict ☕',
    avatar: '',
    banner: '',
    followers: ['user-1', 'user-3', 'user-5'],
    following: ['user-1', 'user-4', 'user-5'],
    joinedAt: '2023-03-20T00:00:00Z',
    verified: true,
    location: 'Rio de Janeiro, Brasil',
    website: 'https://jane.dev',
  },
  {
    id: 'user-3',
    username: 'techguru',
    displayName: 'Tech Guru',
    email: 'tech@example.com',
    bio: 'AI/ML Engineer | Tech content creator | 100K+ followers on YouTube',
    avatar: '',
    banner: '',
    followers: ['user-1', 'user-4', 'user-6'],
    following: ['user-1', 'user-2', 'user-6'],
    joinedAt: '2022-11-01T00:00:00Z',
    verified: true,
    location: 'Belo Horizonte, Brasil',
  },
  {
    id: 'user-4',
    username: 'designqueen',
    displayName: 'Design Queen 🎨',
    email: 'design@example.com',
    bio: 'UI/UX Designer | Figma wizard | Making the web beautiful one pixel at a time ✨',
    avatar: '',
    banner: '',
    followers: ['user-2', 'user-5'],
    following: ['user-1', 'user-3'],
    joinedAt: '2023-06-10T00:00:00Z',
    verified: false,
    location: 'Curitiba, Brasil',
  },
  {
    id: 'user-5',
    username: 'devops_master',
    displayName: 'DevOps Master 🔧',
    email: 'devops@example.com',
    bio: 'Cloud Architect | Docker & K8s | Automating everything | AWS certified',
    avatar: '',
    banner: '',
    followers: ['user-1', 'user-2'],
    following: ['user-1', 'user-2', 'user-3', 'user-4'],
    joinedAt: '2023-02-28T00:00:00Z',
    verified: false,
    location: 'Porto Alegre, Brasil',
  },
  {
    id: 'user-6',
    username: 'data_scientist',
    displayName: 'Data Scientist 📊',
    email: 'data@example.com',
    bio: 'PhD in Data Science | Python & R lover | Making sense of data',
    avatar: '',
    banner: '',
    followers: ['user-1', 'user-3'],
    following: ['user-3', 'user-4'],
    joinedAt: '2023-04-15T00:00:00Z',
    verified: false,
    location: 'Florianópolis, Brasil',
  },
];

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 60 * 60 * 1000).toISOString();
const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString();

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    authorId: 'user-1',
    content: '🚀 Acabei de lançar meu novo projeto open source! Um clone do Twitter feito com React, TypeScript e Tailwind CSS. Confira o repositório! #react #typescript #opensource',
    likes: ['user-2', 'user-3', 'user-4', 'user-5'],
    retweets: ['user-2', 'user-3'],
    comments: [
      { id: 'c-1', authorId: 'user-2', content: 'Incrível! Parabéns pelo projeto! 🔥', createdAt: hoursAgo(1), likes: ['user-1'] },
      { id: 'c-2', authorId: 'user-3', content: 'Muito bom! Vou contribuir no repo!', createdAt: hoursAgo(0.5), likes: [] },
    ],
    hashtags: ['react', 'typescript', 'opensource'],
    createdAt: hoursAgo(2),
  },
  {
    id: 'post-2',
    authorId: 'user-2',
    content: 'Dica de dev: Sempre use TypeScript em projetos grandes. A tipagem estática vai te salvar de muitos bugs! 💡 #typescript #dicas #programação',
    likes: ['user-1', 'user-3', 'user-5', 'user-6'],
    retweets: ['user-1'],
    comments: [
      { id: 'c-3', authorId: 'user-5', content: 'Concordo 100%! TypeScript é essencial!', createdAt: hoursAgo(3), likes: ['user-2'] },
    ],
    hashtags: ['typescript', 'dicas', 'programação'],
    createdAt: hoursAgo(5),
  },
  {
    id: 'post-3',
    authorId: 'user-3',
    content: 'O futuro da IA é agora! GPT-5 promete revolucionar ainda mais a forma como interagimos com a tecnologia. O que vocês acham? 🤖 #ai #machinelearning #futuro',
    likes: ['user-1', 'user-2', 'user-4'],
    retweets: ['user-4', 'user-6'],
    comments: [],
    hashtags: ['ai', 'machinelearning', 'futuro'],
    createdAt: hoursAgo(8),
  },
  {
    id: 'post-4',
    authorId: 'user-4',
    content: 'Novo design system pronto! 🎨 Depois de 3 meses de trabalho, finalmente temos um sistema completo com mais de 200 componentes. #design #uiux #figma',
    likes: ['user-1', 'user-2', 'user-3', 'user-5', 'user-6'],
    retweets: ['user-2', 'user-3'],
    comments: [
      { id: 'c-4', authorId: 'user-1', content: 'Que trabalho incrível! 😍', createdAt: hoursAgo(6), likes: ['user-4'] },
      { id: 'c-5', authorId: 'user-2', content: 'Posso usar no meu projeto?', createdAt: hoursAgo(5.5), likes: ['user-4'] },
    ],
    hashtags: ['design', 'uiux', 'figma'],
    createdAt: hoursAgo(10),
  },
  {
    id: 'post-5',
    authorId: 'user-5',
    content: 'Docker + Kubernetes = ❤️ Migrei toda a infraestrutura para containers e o deploy ficou 10x mais rápido! #devops #docker #kubernetes',
    likes: ['user-1', 'user-3'],
    retweets: [],
    comments: [],
    hashtags: ['devops', 'docker', 'kubernetes'],
    createdAt: hoursAgo(12),
  },
  {
    id: 'post-6',
    authorId: 'user-6',
    content: 'Analisando dados do mercado tech brasileiro: salários de devs subiram 25% no último ano! 📊 Thread completa em breve. #dados #tech #carreira',
    likes: ['user-1', 'user-2', 'user-3', 'user-4', 'user-5'],
    retweets: ['user-1', 'user-2', 'user-3'],
    comments: [
      { id: 'c-6', authorId: 'user-1', content: 'Ansioso pela thread! 📈', createdAt: hoursAgo(11), likes: [] },
    ],
    hashtags: ['dados', 'tech', 'carreira'],
    createdAt: daysAgo(1),
  },
  {
    id: 'post-7',
    authorId: 'user-1',
    content: 'Bom dia, devs! ☀️ Qual é a primeira coisa que vocês fazem quando abrem o VS Code? Eu sempre começo revisando os PRs pendentes. #dev #rotina',
    likes: ['user-2', 'user-4'],
    retweets: [],
    comments: [
      { id: 'c-7', authorId: 'user-3', content: 'Café primeiro, código depois! ☕', createdAt: daysAgo(1), likes: ['user-1', 'user-2'] },
    ],
    hashtags: ['dev', 'rotina'],
    createdAt: daysAgo(1),
  },
  {
    id: 'post-8',
    authorId: 'user-2',
    content: 'React Server Components são game changer! A performance melhorou absurdamente depois da migração. #react #nextjs #performance',
    likes: ['user-1', 'user-3', 'user-5'],
    retweets: ['user-5'],
    comments: [],
    hashtags: ['react', 'nextjs', 'performance'],
    createdAt: daysAgo(2),
  },
  {
    id: 'post-9',
    authorId: 'user-3',
    content: 'Publicação científica aceita! 🎓 Nosso paper sobre NLP com transformers foi aceito na conferência internacional. Muito orgulhoso da equipe! #ai #nlp #academia',
    likes: ['user-1', 'user-2', 'user-4', 'user-5', 'user-6'],
    retweets: ['user-1', 'user-6'],
    comments: [
      { id: 'c-8', authorId: 'user-6', content: 'Parabéns! Vamos comemorar! 🥳', createdAt: daysAgo(2), likes: ['user-3'] },
    ],
    hashtags: ['ai', 'nlp', 'academia'],
    createdAt: daysAgo(2),
  },
  {
    id: 'post-10',
    authorId: 'user-4',
    content: 'Protip: Use CSS Grid para layouts complexos e Flexbox para alinhamento de componentes. Cada um tem seu lugar! 💡 #css #webdev #frontend',
    likes: ['user-1', 'user-2'],
    retweets: ['user-1'],
    comments: [],
    hashtags: ['css', 'webdev', 'frontend'],
    createdAt: daysAgo(3),
  },
  {
    id: 'post-11',
    authorId: 'user-1',
    content: 'Aprendendo Rust nos fins de semana. A curva de aprendizado é íngreme, mas o resultado vale a pena! 🦀 #rust #programacao #aprendizado',
    likes: ['user-3', 'user-5'],
    retweets: [],
    comments: [],
    hashtags: ['rust', 'programacao', 'aprendizado'],
    createdAt: daysAgo(3),
  },
  {
    id: 'post-12',
    authorId: 'user-5',
    content: 'CI/CD com GitHub Actions é sensacional. Montei um pipeline completo em menos de 1 hora. Automatização é tudo! ⚡ #cicd #github #devops',
    likes: ['user-1', 'user-2', 'user-3'],
    retweets: ['user-3'],
    comments: [
      { id: 'c-9', authorId: 'user-1', content: 'GitHub Actions é vida! 💯', createdAt: daysAgo(3), likes: [] },
    ],
    hashtags: ['cicd', 'github', 'devops'],
    createdAt: daysAgo(4),
  },
];

export const mockNotifications: Notification[] = [
  { id: 'n-1', type: 'like', fromUserId: 'user-2', toUserId: 'user-1', postId: 'post-1', read: false, createdAt: hoursAgo(1) },
  { id: 'n-2', type: 'retweet', fromUserId: 'user-3', toUserId: 'user-1', postId: 'post-1', read: false, createdAt: hoursAgo(2) },
  { id: 'n-3', type: 'comment', fromUserId: 'user-2', toUserId: 'user-1', postId: 'post-1', read: false, createdAt: hoursAgo(1) },
  { id: 'n-4', type: 'follow', fromUserId: 'user-4', toUserId: 'user-1', read: true, createdAt: hoursAgo(5) },
  { id: 'n-5', type: 'like', fromUserId: 'user-5', toUserId: 'user-1', postId: 'post-7', read: true, createdAt: daysAgo(1) },
  { id: 'n-6', type: 'follow', fromUserId: 'user-6', toUserId: 'user-1', read: true, createdAt: daysAgo(2) },
];

export const trendingHashtags = [
  { tag: 'react', count: 12500 },
  { tag: 'typescript', count: 9800 },
  { tag: 'ai', count: 8200 },
  { tag: 'opensource', count: 6500 },
  { tag: 'devops', count: 5100 },
  { tag: 'design', count: 4800 },
  { tag: 'nextjs', count: 4200 },
  { tag: 'programação', count: 3900 },
  { tag: 'frontend', count: 3400 },
  { tag: 'docker', count: 2800 },
];

const avatarColors = ['3b82f6', 'ef4444', '10b981', 'f59e0b', '8b5cf6', 'ec4899'];

export function getAvatarUrl(user: User): string {
  if (user.avatar) return user.avatar;
  const idx = mockUsers.findIndex(u => u.id === user.id);
  const color = avatarColors[idx % avatarColors.length];
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}&background=${color}&color=fff&size=128&bold=true`;
}

export function getBannerGradient(userId: string): string {
  const gradients = [
    'from-blue-600 to-purple-600',
    'from-pink-500 to-orange-400',
    'from-green-400 to-blue-500',
    'from-yellow-400 to-red-500',
    'from-indigo-500 to-pink-500',
    'from-teal-400 to-blue-500',
  ];
  const idx = mockUsers.findIndex(u => u.id === userId);
  return gradients[idx % gradients.length];
}
