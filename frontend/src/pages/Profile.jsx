import { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { User, Shield, Lock, ChevronRight, Save } from 'lucide-react';

const Profile = () => {
    const { user, changePassword } = useAuth();
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            return toast.error('New passwords do not match');
        }
        setLoading(true);
        try {
            await changePassword(oldPassword, newPassword);
            toast.success('Password updated successfully');
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <Navbar onSearch={() => { }} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-8 bg-slate-50 dark:bg-slate-900">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-12 flex flex-col sm:flex-row items-center gap-8 bg-white dark:bg-slate-800 p-10 rounded-[48px] shadow-sm border dark:border-slate-800">
                            <div className="w-40 h-40 bg-primary/10 text-primary rounded-[40px] flex items-center justify-center text-7xl font-extrabold shadow-inner border border-primary/20">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="text-center sm:text-left">
                                <h1 className="text-5xl font-extrabold text-slate-800 dark:text-white mb-2 italic tracking-tight">{user?.name}</h1>
                                <p className="text-xl text-slate-500 font-medium mb-4">{user?.email}</p>
                                <span className="inline-flex items-center px-4 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-full text-sm font-bold border border-green-100 dark:border-green-900/10">
                                    <Shield size={16} className="mr-2" />
                                    Secure Account
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-[40px] shadow-sm border dark:border-slate-800">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white">
                                        <Lock size={20} />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white italic">Change Password</h2>
                                </div>

                                <form onSubmit={handlePasswordChange} className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Current Password</label>
                                        <input
                                            type="password"
                                            value={oldPassword}
                                            onChange={(e) => setOldPassword(e.target.value)}
                                            className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">New Password</label>
                                        <input
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Confirm New Password</label>
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full mt-6 flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-dark transition-all transform active:scale-95 shadow-lg shadow-primary/20 disabled:opacity-50"
                                    >
                                        {loading ? <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div> : <><Save size={18} /> Update Password</>}
                                    </button>
                                </form>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="bg-gradient-to-br from-primary to-indigo-700 p-8 rounded-[40px] text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
                                    <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
                                    <h3 className="text-2xl font-bold mb-2 italic">Pro Tip</h3>
                                    <p className="text-indigo-100 font-medium mb-6">Use keyboard shortcuts to create and manage notes faster than lightning.</p>
                                    <button className="flex items-center gap-2 font-bold text-sm bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 hover:bg-white/30 transition-all">
                                        View Tutorials <ChevronRight size={16} />
                                    </button>
                                </div>
                                <div className="bg-slate-800 p-8 rounded-[40px] text-white flex-1 border border-slate-700">
                                    <h3 className="text-xl font-bold mb-4 italic">Recent Activity</h3>
                                    <div className="space-y-4">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex gap-3">
                                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0"></div>
                                                <p className="text-slate-400 text-sm font-medium">Updated <span className="text-slate-200">"Project Roadmap"</span> 2 hours ago</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Profile;
