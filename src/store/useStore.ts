import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { User, Post, Notification, Comment } from '../types';
import { mockUsers, mockPosts, mockNotifications } from '../data/mockData';

interface AppState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;

  // Data
  users: User[];
  posts: Post[];
  notifications: Notification[];

  // Theme
  darkMode: boolean;

  // Auth actions
  login: (email: string, password: string) => boolean;
  register: (username: string, displayName: string, email: string, password: string) => boolean;
  logout: () => void;

  // Theme actions
  toggleTheme: () => void;

  // Post actions
  createPost: (content: string, image?: string) => void;
  deletePost: (postId: string) => void;
  likePost: (postId: string) => void;
  retweetPost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  likeComment: (postId: string, commentId: string) => void;

  // User actions
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  updateProfile: (data: Partial<User>) => void;

  // Notification actions
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;

  // Helpers
  getUserById: (userId: string) => User | undefined;
  getPostsByUser: (userId: string) => Post[];
  getUnreadNotificationCount: () => number;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      users: mockUsers,
      posts: mockPosts,
      notifications: mockNotifications,
      darkMode: true,

      login: (email: string, _password: string) => {
        const user = get().users.find(u => u.email === email);
        if (user) {
          set({ currentUser: user, isAuthenticated: true });
          return true;
        }
        // Demo login: any email works, default to first user
        const demoUser = get().users[0];
        set({ currentUser: demoUser, isAuthenticated: true });
        return true;
      },

      register: (username: string, displayName: string, email: string, _password: string) => {
        const exists = get().users.find(u => u.email === email || u.username === username);
        if (exists) return false;

        const newUser: User = {
          id: `user-${uuidv4().slice(0, 8)}`,
          username,
          displayName,
          email,
          bio: '',
          avatar: '',
          banner: '',
          followers: [],
          following: [],
          joinedAt: new Date().toISOString(),
          verified: false,
        };

        set(state => ({
          users: [...state.users, newUser],
          currentUser: newUser,
          isAuthenticated: true,
        }));
        return true;
      },

      logout: () => {
        set({ currentUser: null, isAuthenticated: false });
      },

      toggleTheme: () => {
        set(state => ({ darkMode: !state.darkMode }));
      },

      createPost: (content: string, image?: string) => {
        const user = get().currentUser;
        if (!user) return;

        const hashtags = content.match(/#(\w+)/g)?.map(h => h.slice(1).toLowerCase()) || [];

        const newPost: Post = {
          id: `post-${uuidv4().slice(0, 8)}`,
          authorId: user.id,
          content,
          image,
          likes: [],
          retweets: [],
          comments: [],
          hashtags,
          createdAt: new Date().toISOString(),
        };

        set(state => ({ posts: [newPost, ...state.posts] }));
      },

      deletePost: (postId: string) => {
        set(state => ({ posts: state.posts.filter(p => p.id !== postId) }));
      },

      likePost: (postId: string) => {
        const user = get().currentUser;
        if (!user) return;

        set(state => ({
          posts: state.posts.map(post => {
            if (post.id !== postId) return post;
            const alreadyLiked = post.likes.includes(user.id);
            return {
              ...post,
              likes: alreadyLiked
                ? post.likes.filter(id => id !== user.id)
                : [...post.likes, user.id],
            };
          }),
          notifications: (() => {
            const post = state.posts.find(p => p.id === postId);
            if (!post || post.likes.includes(user.id) || post.authorId === user.id) return state.notifications;
            const notif: Notification = {
              id: `n-${uuidv4().slice(0, 8)}`,
              type: 'like',
              fromUserId: user.id,
              toUserId: post.authorId,
              postId,
              read: false,
              createdAt: new Date().toISOString(),
            };
            return [notif, ...state.notifications];
          })(),
        }));
      },

      retweetPost: (postId: string) => {
        const user = get().currentUser;
        if (!user) return;

        set(state => ({
          posts: state.posts.map(post => {
            if (post.id !== postId) return post;
            const alreadyRetweeted = post.retweets.includes(user.id);
            return {
              ...post,
              retweets: alreadyRetweeted
                ? post.retweets.filter(id => id !== user.id)
                : [...post.retweets, user.id],
            };
          }),
          notifications: (() => {
            const post = state.posts.find(p => p.id === postId);
            if (!post || post.retweets.includes(user.id) || post.authorId === user.id) return state.notifications;
            const notif: Notification = {
              id: `n-${uuidv4().slice(0, 8)}`,
              type: 'retweet',
              fromUserId: user.id,
              toUserId: post.authorId,
              postId,
              read: false,
              createdAt: new Date().toISOString(),
            };
            return [notif, ...state.notifications];
          })(),
        }));
      },

      addComment: (postId: string, content: string) => {
        const user = get().currentUser;
        if (!user) return;

        const comment: Comment = {
          id: `c-${uuidv4().slice(0, 8)}`,
          authorId: user.id,
          content,
          createdAt: new Date().toISOString(),
          likes: [],
        };

        set(state => ({
          posts: state.posts.map(post =>
            post.id === postId
              ? { ...post, comments: [...post.comments, comment] }
              : post
          ),
          notifications: (() => {
            const post = state.posts.find(p => p.id === postId);
            if (!post || post.authorId === user.id) return state.notifications;
            const notif: Notification = {
              id: `n-${uuidv4().slice(0, 8)}`,
              type: 'comment',
              fromUserId: user.id,
              toUserId: post.authorId,
              postId,
              read: false,
              createdAt: new Date().toISOString(),
            };
            return [notif, ...state.notifications];
          })(),
        }));
      },

      likeComment: (postId: string, commentId: string) => {
        const user = get().currentUser;
        if (!user) return;

        set(state => ({
          posts: state.posts.map(post => {
            if (post.id !== postId) return post;
            return {
              ...post,
              comments: post.comments.map(c => {
                if (c.id !== commentId) return c;
                const liked = c.likes.includes(user.id);
                return {
                  ...c,
                  likes: liked ? c.likes.filter(id => id !== user.id) : [...c.likes, user.id],
                };
              }),
            };
          }),
        }));
      },

      followUser: (userId: string) => {
        const user = get().currentUser;
        if (!user || userId === user.id) return;

        set(state => ({
          users: state.users.map(u => {
            if (u.id === user.id) return { ...u, following: [...u.following, userId] };
            if (u.id === userId) return { ...u, followers: [...u.followers, user.id] };
            return u;
          }),
          currentUser: state.currentUser
            ? { ...state.currentUser, following: [...state.currentUser.following, userId] }
            : null,
          notifications: [
            {
              id: `n-${uuidv4().slice(0, 8)}`,
              type: 'follow' as const,
              fromUserId: user.id,
              toUserId: userId,
              read: false,
              createdAt: new Date().toISOString(),
            },
            ...state.notifications,
          ],
        }));
      },

      unfollowUser: (userId: string) => {
        const user = get().currentUser;
        if (!user || userId === user.id) return;

        set(state => ({
          users: state.users.map(u => {
            if (u.id === user.id) return { ...u, following: u.following.filter(id => id !== userId) };
            if (u.id === userId) return { ...u, followers: u.followers.filter(id => id !== user.id) };
            return u;
          }),
          currentUser: state.currentUser
            ? { ...state.currentUser, following: state.currentUser.following.filter(id => id !== userId) }
            : null,
        }));
      },

      updateProfile: (data: Partial<User>) => {
        const user = get().currentUser;
        if (!user) return;

        set(state => ({
          currentUser: state.currentUser ? { ...state.currentUser, ...data } : null,
          users: state.users.map(u => (u.id === user.id ? { ...u, ...data } : u)),
        }));
      },

      markNotificationRead: (notificationId: string) => {
        set(state => ({
          notifications: state.notifications.map(n =>
            n.id === notificationId ? { ...n, read: true } : n
          ),
        }));
      },

      markAllNotificationsRead: () => {
        const user = get().currentUser;
        if (!user) return;
        set(state => ({
          notifications: state.notifications.map(n =>
            n.toUserId === user.id ? { ...n, read: true } : n
          ),
        }));
      },

      getUserById: (userId: string) => {
        return get().users.find(u => u.id === userId);
      },

      getPostsByUser: (userId: string) => {
        return get().posts.filter(p => p.authorId === userId);
      },

      getUnreadNotificationCount: () => {
        const user = get().currentUser;
        if (!user) return 0;
        return get().notifications.filter(n => n.toUserId === user.id && !n.read).length;
      },
    }),
    {
      name: 'x-clone-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        users: state.users,
        posts: state.posts,
        notifications: state.notifications,
        darkMode: state.darkMode,
      }),
    }
  )
);
