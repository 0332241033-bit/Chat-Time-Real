import { create } from 'zustand';
import type { User, Message, FriendRequest, ChatNotification } from '../types';

interface ChatState {
    currentUser: User | null;
    connectedUsers: User[];
    activeChat: string | null; // nickName of the friend we are chatting with
    messages: Record<string, Message[]>; // chatId -> messages
    notifications: ChatNotification[];
    friendRequests: FriendRequest[];

    setCurrentUser: (user: User | null) => void;
    setConnectedUsers: (users: User[]) => void;
    setActiveChat: (nickName: string | null) => void;
    addMessage: (chatId: string, message: Message) => void;
    addNotification: (notification: ChatNotification) => void;
    setFriendRequests: (requests: FriendRequest[]) => void;
    setMessages: (chatId: string, messages: Message[]) => void;
}

export const useChatStore = create<ChatState>((set) => ({
    currentUser: null,
    connectedUsers: [],
    activeChat: null,
    messages: {},
    notifications: [],
    friendRequests: [],

    setCurrentUser: (user) => set({ currentUser: user }),
    setConnectedUsers: (users) => set({ connectedUsers: users }),
    setActiveChat: (nickName) => set({ activeChat: nickName }),

    addMessage: (chatId, message) => set((state) => {
        const currentMessages = state.messages[chatId] || [];
        return {
            messages: {
                ...state.messages,
                [chatId]: [...currentMessages, message]
            }
        };
    }),

    addNotification: (notification) => set((state) => ({
        notifications: [...state.notifications, notification]
    })),

    setFriendRequests: (requests) => set({ friendRequests: requests }),

    setMessages: (chatId, messages) => set((state) => ({
        messages: {
            ...state.messages,
            [chatId]: messages
        }
    }))
}));
