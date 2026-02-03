export const getChatId = (user1: string, user2: string): string => {
    return [user1, user2].sort().join('_');
};

export const formatTime = (date?: Date | string): string => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};
