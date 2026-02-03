import { useChatStore } from '../store/useChatStore';
import { LogOut } from 'lucide-react';
import { FriendList } from './FriendList';

export const Sidebar = () => {
    const { currentUser, setCurrentUser } = useChatStore();

    const handleLogout = () => {
        setCurrentUser(null);
        window.location.reload();
    };

    return (
        <div className="w-80 border-r border-white/5 bg-[#0a0a16] backdrop-blur-xl flex flex-col h-full">
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-tr from-teal-500 to-emerald-400 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        {currentUser?.fullName[0]}
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">{currentUser?.fullName}</h3>
                        <p className="text-[10px] text-teal-400">● Online</p>
                    </div>
                </div>
                <button onClick={handleLogout} className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-red-400">
                    <LogOut className="w-4 h-4" />
                </button>
            </div>

            {/* Friend List Component */}
            <FriendList />
        </div>
    );
};
