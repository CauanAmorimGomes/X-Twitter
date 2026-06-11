export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  bio: string;
  avatar: string;
  banner: string;
  followers: string[];
  following: string[];
  joinedAt: string;
  verified: boolean;
  location?: string;
  website?: string;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  likes: string[];
  retweets: string[];
  comments: Comment[];
  hashtags: string[];
  createdAt: string;
  retweetedBy?: string;
  isRetweet?: boolean;
  originalPostId?: string;
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  likes: string[];
}

export interface Notification {
  id: string;
  type: 'like' | 'retweet' | 'comment' | 'follow';
  fromUserId: string;
  toUserId: string;
  postId?: string;
  read: boolean;
  createdAt: string;
}

export interface Hashtag {
  tag: string;
  count: number;
}
