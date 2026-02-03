import { useState, useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import { UserPlus, Check, X } from 'lucide-react';
import type { FriendRequest, User } from '../types';

export const FriendList = () => {
    const { currentUser, connectedUsers, setActiveChat, activeChat } = useChatStore();
    const [activeTab, setActiveTab] = useState<'friends' | 'requests' | 'add'>('friends');
    const [searchQuery, setSearchQuery] = useState('');
    const [requests, setRequests] = useState<FriendRequest[]>([]);
    const [friendList, setFriendList] = useState<User[]>([]);

    useEffect(() => {
        if (currentUser) {
            fetchRequests();
            fetchFriends();
        }
    }, [currentUser, activeTab]);

    const fetchFriends = async () => {
        if (!currentUser) return;
        try {
            const res = await fetch(`/friends/${currentUser.nickName}/list`);
            if (res.ok) {
                const data = await res.json();
                setFriendList(data);
            }
        } catch (err) {
            console.error("Failed to fetch friends", err);
        }
    }

    const fetchRequests = async () => {
        if (!currentUser) return;
        try {
            const res = await fetch(`/friends/requests/${currentUser.nickName}`);
            if (res.ok) {
                const data = await res.json();
                setRequests(data);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const sendRequest = async (receiverId: string) => {
        if (!currentUser) return;
        try {
            const res = await fetch(`/friends/request?senderId=${currentUser.nickName}&receiverId=${receiverId}`, {
                method: 'POST'
            });
            if (res.ok) {
                alert('Request sent!');
                setSearchQuery('');
            } else {
                alert('Failed to send request');
            }
        } catch (err) {
            alert('Error sending request');
        }
    };

    const acceptRequest = async (requestId: string) => {
        try {
            await fetch(`/friends/accept/${requestId}`, { method: 'POST' });
            fetchRequests(); // refresh requests
            fetchFriends();  // refresh friends
        } catch (err) {
            console.error(err);
        }
    };

    const isOnline = (nickName: string) => connectedUsers.some(u => u.nickName === nickName);

    return (
        <div className="flex-1 flex flex-col bg-[#050511]/50 backdrop-blur-xl border-r border-white/5">
            {/* Tabs */}
            <div className="flex border-b border-white/5">
                <button
                    onClick={() => setActiveTab('friends')}
                    className={`flex-1 py-4 text-xs font-medium transition-colors uppercase tracking-wider ${activeTab === 'friends' ? 'text-cyan-400 border-b-2 border-cyan-400 bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    Friends
                </button>
                <button
                    onClick={() => setActiveTab('requests')}
                    className={`flex-1 py-4 text-xs font-medium transition-colors uppercase tracking-wider ${activeTab === 'requests' ? 'text-cyan-400 border-b-2 border-cyan-400 bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    Requests ({requests.length})
                </button>
                <button
                    onClick={() => setActiveTab('add')}
                    className={`flex-1 py-4 text-xs font-medium transition-colors uppercase tracking-wider ${activeTab === 'add' ? 'text-cyan-400 border-b-2 border-cyan-400 bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    Add
                </button>
            </div>

            {/* Content */}
            <div className="p-4 flex-1 overflow-y-auto">
                {activeTab === 'friends' && (
                    <div className="space-y-2">
                        {/* Always show AI Helper */}
                        <button
                            onClick={() => setActiveChat('AI_BOT')}
                            className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all border ${activeChat === 'AI_BOT' ? 'bg-indigo-600/20 border-indigo-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                        >
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
                                🤖
                            </div>
                            <div className="text-left">
                                <p className="text-white font-medium text-sm">AI Assistant</p>
                                <p className="text-[10px] text-indigo-400">Powered by Gemini</p>
                            </div>
                        </button>

                        <p className="text-[10px] text-slate-500 mb-2 mt-4 uppercase tracking-widest font-bold px-1">My Friends</p>
                        {friendList.length === 0 && <p className="text-slate-600 text-xs px-2">No friends yet. Add some!</p>}
                        {friendList.map(user => (
                            <button
                                key={user.nickName}
                                onClick={() => setActiveChat(user.nickName)}
                                className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all border ${activeChat === user.nickName ? 'bg-cyan-600/20 border-cyan-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                            >
                                <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold border border-white/10 relative">
                                    {user.fullName[0]}
                                    {isOnline(user.nickName) && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>}
                                </div>
                                <div className="text-left">
                                    <p className="text-white font-medium text-sm">{user.fullName}</p>
                                    <p className={`text-[10px] ${isOnline(user.nickName) ? 'text-emerald-400' : 'text-slate-500'}`}>
                                        {isOnline(user.nickName) ? 'Online' : 'Offline'}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                {activeTab === 'requests' && (
                    <div className="space-y-3">
                        {requests.length === 0 && <p className="text-slate-600 text-center py-10 text-xs">No pending requests</p>}
                        {requests.map(req => (
                            <div key={req.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-2xl">
                                <div>
                                    <p className="text-white font-medium text-sm">{req.senderId}</p>
                                    <p className="text-[10px] text-slate-400">Wants to connect</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => acceptRequest(req.id)} className="p-2 bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-90 text-white rounded-xl shadow-lg"><Check size={14} /></button>
                                    <button className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl"><X size={14} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'add' && (
                    <div>
                        <div className="relative mb-4">
                            <input
                                type="text"
                                placeholder="Enter Nickname..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-4 pr-10 py-3 bg-black/20 border border-white/10 rounded-2xl text-white outline-none focus:ring-2 focus:ring-cyan-500/50 placeholder:text-slate-600 text-sm"
                            />
                            <button
                                onClick={() => sendRequest(searchQuery)}
                                disabled={!searchQuery}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cyan-600 rounded-xl text-white disabled:opacity-50 hover:bg-cyan-500 transition-colors"
                            >
                                <UserPlus size={16} />
                            </button>
                        </div>
                        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl">
                            <p className="text-xs text-indigo-300/80 leading-relaxed text-center">
                                Tip: Share your ID with friends so they can find you here.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
