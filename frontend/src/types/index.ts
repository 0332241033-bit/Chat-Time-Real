export interface User {
    nickName: string;
    fullName: string;
    email?: string;
    password?: string;
    status: 'ONLINE' | 'OFFLINE';
}

export interface Message {
    id?: string;
    sender: string;
    recipientId: string;
    content: string;
    chatId: string;
    username?: string;
    timestamp?: string; // ISO string
}

export interface FriendRequest {
    id: string;
    senderId: string;
    receiverId: string;
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
    createdAt: string;
}

export interface ChatNotification {
    id: string;
    senderId: string;
    senderName: string;
}
