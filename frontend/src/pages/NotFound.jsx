import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-8">
            <div className="text-center max-w-lg">
                <div className="relative mb-8">
                    <h1 className="text-[180px] font-black text-slate-200 dark:text-slate-800 leading-none">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-primary px-6 py-2 rounded-2xl text-white font-bold text-2xl shadow-xl shadow-primary/40 -rotate-3">
                            Page Not Found
                        </div>
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4 italic">Oops! Lost in the digital void?</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg font-medium">
                    The page you're looking for doesn't exist or has been moved to a secret folder you can't access.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-[24px] font-extrabold shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all transform active:scale-95 group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
