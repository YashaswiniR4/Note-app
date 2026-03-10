import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { getNotes, createNote, updateNote, deleteNote, togglePin, toggleArchive } from '../services/api';
import { Plus, Search, Filter } from 'lucide-react';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editNote, setEditNote] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filterTag, setFilterTag] = useState('');

    const fetchNotes = async () => {
        setLoading(true);
        try {
            const data = await getNotes({ search: searchQuery, page, tag: filterTag });
            setNotes(data.notes);
            setTotalPages(data.totalPages);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to fetch notes');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchNotes();
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [searchQuery, page, filterTag]);

    const handleSaveNote = async (noteData, silent = false) => {
        try {
            if (noteData._id) {
                await updateNote(noteData._id, noteData);
                if (!silent) toast.success('Note updated');
            } else {
                await createNote(noteData);
                if (!silent) toast.success('Note created');
            }
            fetchNotes();
        } catch (error) {
            if (!silent) toast.error('Failed to save note');
        }
    };

    const handleDelete = async () => {
        try {
            await deleteNote(deleteId);
            toast.success('Note deleted');
            fetchNotes();
        } catch (error) {
            toast.error('Failed to delete note');
        }
    };

    const handleTogglePin = async (id) => {
        try {
            await togglePin(id);
            fetchNotes();
        } catch (error) {
            toast.error('Failed to pin/unpin note');
        }
    };

    const handleToggleArchive = async (id) => {
        try {
            await toggleArchive(id);
            toast.success('Note archived');
            fetchNotes();
        } catch (error) {
            toast.error('Failed to archive note');
        }
    };

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <Navbar onSearch={setSearchQuery} />

            <div className="flex flex-1 overflow-hidden">
                <Sidebar selectedTag={filterTag} onSelectTag={setFilterTag} />

                <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50 dark:bg-slate-900/50 relative">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                            <div>
                                <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2 italic tracking-tight">My Notes</h1>
                                <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Capture your thoughts and tasks</p>
                            </div>

                            <button
                                onClick={() => { setEditNote(null); setIsModalOpen(true); }}
                                className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all transform active:scale-95 whitespace-nowrap"
                            >
                                <Plus size={20} />
                                New Note
                            </button>
                        </div>

                        {loading && notes.length === 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="h-48 bg-white dark:bg-slate-800 rounded-2xl animate-pulse border border-slate-100 dark:border-slate-700"></div>
                                ))}
                            </div>
                        ) : notes.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mb-6 transition-all group hover:scale-110">
                                    <Search size={40} className="group-hover:text-primary transition-colors" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-2 italic">No notes found</h2>
                                <p className="text-slate-500 dark:text-slate-400 max-w-sm">
                                    {searchQuery ? `No results for "${searchQuery}". Try searching for something else.` : filterTag ? `No notes with tag "${filterTag}".` : "You haven't created any notes yet. Click the 'New Note' button to get started!"}
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {notes.map(note => (
                                        <NoteCard
                                            key={note._id}
                                            note={note}
                                            onEdit={(n) => { setEditNote(n); setIsModalOpen(true); }}
                                            onDelete={(id) => { setDeleteId(id); setIsConfirmOpen(true); }}
                                            onPin={handleTogglePin}
                                            onArchive={handleToggleArchive}
                                        />
                                    ))}
                                </div>

                                {totalPages > 1 && (
                                    <div className="mt-12 flex items-center justify-center gap-2">
                                        {[...Array(totalPages)].map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setPage(i + 1)}
                                                className={`w-10 h-10 rounded-xl font-bold transition-all ${page === i + 1
                                                    ? 'bg-primary text-white shadow-md'
                                                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                                                    }`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </main>
            </div>

            <NoteModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveNote}
                editNote={editNote}
            />

            <ConfirmationModal
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={handleDelete}
                title="Delete Note"
                message="Are you sure you want to delete this note? This action cannot be undone."
            />
        </div>
    );
};

export default Dashboard;
