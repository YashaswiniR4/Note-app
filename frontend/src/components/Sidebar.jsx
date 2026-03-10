import { NavLink } from 'react-router-dom';
import { Home, Archive, Tag, User, Hash } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { useState, useEffect } from 'react';
import { getTags } from '../services/api';

const Sidebar = ({ selectedTag, onSelectTag }) => {
    const [tags, setTags] = useState([]);

    useEffect(() => {
        const fetchTags = async () => {
            try {
                const data = await getTags();
                setTags(data);
            } catch (error) {
                console.error('Failed to fetch tags');
            }
        };
        fetchTags();
    }, []);

    const links = [
        { name: 'Dashboard', path: '/', icon: Home },
        { name: 'Archive', path: '/archive', icon: Archive },
        { name: 'Profile', path: '/profile', icon: User },
    ];

    return (
        <aside className="w-64 border-r dark:border-slate-800 h-[calc(100vh-73px)] p-4 flex flex-col hidden lg:flex">
            <div className="space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            twMerge(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800",
                                isActive && "bg-primary/10 text-primary dark:text-primary dark:bg-primary/20 shadow-sm"
                            )
                        }
                    >
                        <link.icon size={20} />
                        {link.name}
                    </NavLink>
                ))}
            </div>

            <div className="mt-8 flex-1 overflow-y-auto">
                <h3 className="px-4 text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 italic">
                    Tags
                </h3>
                <div className="space-y-1">
                    <button
                        onClick={() => onSelectTag('')}
                        className={twMerge(
                            "w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-500 hover:text-primary transition-all rounded-lg",
                            selectedTag === '' && "text-primary font-bold bg-primary/5"
                        )}
                    >
                        <Hash size={16} />
                        All Notes
                    </button>
                    {tags.map((tag) => (
                        <button
                            key={tag}
                            onClick={() => onSelectTag(tag)}
                            className={twMerge(
                                "w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-500 hover:text-primary transition-all rounded-lg",
                                selectedTag === tag && "text-primary font-bold bg-primary/5"
                            )}
                        >
                            <Tag size={16} />
                            {tag}
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

