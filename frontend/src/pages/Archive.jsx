import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteCard from '../components/NoteCard';
import { getNotes, deleteNote, togglePin, toggleArchive } from '../services/api';
import { Archive, Trash } from 'lucide-react';
import { toast } from 'react-toastify';

const ArchivePage = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchNotes = async () => {
        setLoading(true);
        try {
            const data = await getNotes({ search: searchQuery, isArchived: true });
            setNotes(data.notes);
        } catch (error) {
            toast.error('Failed to fetch archived notes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, [searchQuery]);

    const handleToggleArchive = async (id) => {
        try {
            await toggleArchive(id);
            toast.success('Note restored');
            fetchNotes();
        } catch (error) {
            toast.error('Failed to restore note');
        }
    };

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <Navbar onSearch={setSearchQuery} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-8 bg-slate-50 dark:bg-slate-900">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center gap-3 mb-8">
                            <Archive size={28} className="text-primary font-bold" />
                            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white underline decoration-primary decoration-double underline-offset-8">Archived Notes</h1>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-48 bg-white dark:bg-slate-800 rounded-2xl animate-pulse"></div>
                                ))}
                            </div>
                        ) : notes.length === 0 ? (
                            <div className="text-center py-20 bg-white/50 dark:bg-slate-800/50 rounded-[40px] border border-dashed dark:border-slate-700">
                                <Archive size={48} className="mx-auto text-slate-300 mb-4" />
                                <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-1 italic">Archive is empty</h2>
                                <p className="text-slate-500 dark:text-slate-400">Notes you archive will appear here.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {notes.map(note => (
                                    <NoteCard
                                        key={note._id}
                                        note={note}
                                        onArchive={handleToggleArchive}
                                        onEdit={() => { }} // Could implement, but usually archive is read-only or restore first
                                        onDelete={() => { }}
                                        onPin={() => { }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ArchivePage;
