import { useEffect, useRef } from 'react';
import { useChatStore } from '../store/useChatStore';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import type { Message } from '../types/index';

export const useWebSocket = () => {
    const {
        currentUser,
        setConnectedUsers,
        addNotification
    } = useChatStore();

    const stompClientRef = useRef<Client | null>(null);

    useEffect(() => {
        if (!currentUser) return;

        // Connect to WebSocket
        const socket = new SockJS('http://localhost:8080/chat');
        const client = new Client({
            webSocketFactory: () => socket,
            debug: (str) => {
                console.log(str);
            },
            onConnect: () => {
                console.log('Connected to WebSocket');

                client.subscribe('/user/public', (message) => {
                    if (message.body) {
                        // Refresh user list on status change
                        fetchUsers();
                    }
                });

                client.subscribe(`/user/${currentUser.nickName}/queue/messages`, (message) => {
                    if (message.body) {
                        const notification = JSON.parse(message.body);
                        console.log("Notification received:", notification);
                        addNotification(notification);
                    }
                });

                client.publish({
                    destination: '/app/user.addUser',
                    body: JSON.stringify(currentUser)
                });

                fetchUsers();
            },
            onStompError: (frame) => {
                console.error('Broker reported error: ' + frame.headers['message']);
                console.error('Additional details: ' + frame.body);
            },
        });

        client.activate();
        stompClientRef.current = client;

        return () => {
            if (currentUser) {
                client.publish({
                    destination: '/app/user.disconnectUser',
                    body: JSON.stringify(currentUser)
                });
            }
            client.deactivate();
        };
    }, [currentUser]);

    const fetchUsers = async () => {
        try {
            const response = await fetch('/api/users');
            if (response.ok) {
                const users = await response.json();
                setConnectedUsers(users);
            }
        } catch (error) {
            console.error("Failed to fetch users", error);
        }
    };

    const sendMessage = (recipientId: string, content: string) => {
        if (stompClientRef.current && stompClientRef.current.connected && currentUser) {
            const chatMessage: Message = {
                sender: currentUser.nickName,
                recipientId: recipientId,
                content: content,
                chatId: "",
                username: currentUser.fullName
            };

            stompClientRef.current.publish({
                destination: '/app/chat',
                body: JSON.stringify(chatMessage)
            });
        }
    };

    return { sendMessage };
};
