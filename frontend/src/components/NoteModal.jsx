import { useState, useEffect, useRef } from 'react';
import { X, Save, Tag as TagIcon, Plus, Loader2 } from 'lucide-react';

const NoteModal = ({ isOpen, onClose, onSave, editNote }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState('');
    const [isPinned, setIsPinned] = useState(false);
    const [isArchived, setIsArchived] = useState(false);
    const [color, setColor] = useState('white');
    const [isSaving, setIsSaving] = useState(false);
    const initialNoteRef = useRef(null);
    const debounceTimerRef = useRef(null);

    const colors = [
        { name: 'white', bg: 'bg-white', border: 'border-slate-200' },
        { name: 'yellow', bg: 'bg-amber-100', border: 'border-amber-200' },
        { name: 'blue', bg: 'bg-blue-100', border: 'border-blue-200' },
        { name: 'green', bg: 'bg-emerald-100', border: 'border-emerald-200' },
        { name: 'red', bg: 'bg-rose-100', border: 'border-rose-200' },
        { name: 'purple', bg: 'bg-violet-100', border: 'border-violet-200' },
    ];

    useEffect(() => {
        if (editNote) {
            setTitle(editNote.title);
            setContent(editNote.content);
            setTags(editNote.tags || []);
            setIsPinned(editNote.isPinned || false);
            setIsArchived(editNote.isArchived || false);
            setColor(editNote.color || 'white');
            initialNoteRef.current = {
                title: editNote.title,
                content: editNote.content,
                tags: editNote.tags || [],
                isPinned: editNote.isPinned || false,
                isArchived: editNote.isArchived || false,
                color: editNote.color || 'white'
            };
        } else {
            setTitle('');
            setContent('');
            setTags([]);
            setIsPinned(false);
            setIsArchived(false);
            setColor('white');
            initialNoteRef.current = null;
        }
    }, [editNote, isOpen]);

    // Auto Save Logic
    useEffect(() => {
        if (!isOpen || !editNote) return;

        // Check if anything actually changed
        const hasChanged =
            title !== initialNoteRef.current?.title ||
            content !== initialNoteRef.current?.content ||
            isPinned !== initialNoteRef.current?.isPinned ||
            isArchived !== initialNoteRef.current?.isArchived ||
            color !== initialNoteRef.current?.color ||
            JSON.stringify(tags) !== JSON.stringify(initialNoteRef.current?.tags);

        if (!hasChanged) return;

        // Debounce the save
        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

        debounceTimerRef.current = setTimeout(async () => {
            setIsSaving(true);
            try {
                await onSave({ title, content, tags, isPinned, isArchived, color, _id: editNote._id }, true); // true for silent save
                initialNoteRef.current = { title, content, tags, isPinned, isArchived, color };
            } finally {
                setIsSaving(false);
            }
        }, 3000);

        return () => {
            if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        };
    }, [title, content, tags, isPinned, isArchived, color, editNote, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await onSave({ title, content, tags, isPinned, isArchived, color, _id: editNote?._id });
            onClose();
        } finally {
            setIsSaving(false);
        }
    };

    const addTag = () => {
        if (tagInput && !tags.includes(tagInput)) {
            setTags([...tags, tagInput]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
                <div className="px-6 py-4 flex items-center justify-between border-b dark:border-slate-700">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 italic">
                            {editNote ? 'Edit Note' : 'Create New Note'}
                        </h2>
                        {isSaving && (
                            <div className="flex items-center gap-1.5 text-xs font-bold text-primary animate-pulse bg-primary/5 px-3 py-1 rounded-full">
                                <Loader2 size={12} className="animate-spin" />
                                Saving...
                            </div>
                        )}
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400 transition-all">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={`flex-1 flex flex-col p-6 overflow-y-auto transition-colors duration-300 ${colors.find(c => c.name === color)?.bg || 'bg-white'}`}>
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-2xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-slate-800 dark:text-slate-100 mb-4"
                        required
                    />

                    <div className="relative">
                        <textarea
                            placeholder="Start typing your note here..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full min-h-[300px] bg-transparent border-none focus:outline-none focus:ring-0 text-slate-600 dark:text-slate-400 resize-none leading-relaxed text-lg"
                            required
                        />
                        <div className="absolute bottom-2 right-2 text-[10px] font-bold text-slate-300 uppercase tracking-widest bg-slate-50 dark:bg-slate-800/50 px-2 py-1 rounded-md">
                            {content.length} characters
                        </div>
                    </div>


                    <div className="mt-8">
                        <div className="flex items-center gap-2 mb-3">
                            <TagIcon size={16} className="text-slate-400" />
                            <span className="text-sm font-medium text-slate-500 uppercase tracking-widest px-1">Tags</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                            {tags.map((tag, idx) => (
                                <span key={idx} className="group flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-lg transition-all">
                                    {tag}
                                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-500">
                                        <X size={12} />
                                    </button>
                                </span>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Add a tag..."
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                className="flex-1 px-4 py-2 bg-slate-100/50 dark:bg-slate-700/50 rounded-xl focus:outline-none text-sm border border-transparent focus:border-primary/30"
                            />
                            <button
                                type="button"
                                onClick={addTag}
                                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-primary hover:text-white transition-all rounded-xl"
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Color Picker and Checkboxes */}
                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t dark:border-slate-700/50 pt-6">
                        <div className="flex flex-col gap-3">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1 text-center sm:text-left">Note Color</span>
                            <div className="flex items-center gap-2">
                                {colors.map((c) => (
                                    <button
                                        key={c.name}
                                        type="button"
                                        onClick={() => setColor(c.name)}
                                        className={`w-8 h-8 rounded-full border-2 transition-all transform hover:scale-110 ${c.bg} ${c.border} ${color === c.name ? 'ring-2 ring-primary ring-offset-2 dark:ring-offset-slate-800' : ''}`}
                                        title={c.name}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        className="sr-only"
                                        checked={isPinned}
                                        onChange={(e) => setIsPinned(e.target.checked)}
                                    />
                                    <div className={`w-5 h-5 border-2 rounded-md transition-all ${isPinned ? 'bg-primary border-primary' : 'border-slate-300 dark:border-slate-600'}`}>
                                        {isPinned && <Save size={12} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Pin Note</span>
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        className="sr-only"
                                        checked={isArchived}
                                        onChange={(e) => setIsArchived(e.target.checked)}
                                    />
                                    <div className={`w-5 h-5 border-2 rounded-md transition-all ${isArchived ? 'bg-primary border-primary' : 'border-slate-300 dark:border-slate-600'}`}>
                                        {isArchived && <Save size={12} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Archive</span>
                            </label>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t dark:border-slate-700 flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="flex items-center gap-2 px-8 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all transform active:scale-95 disabled:opacity-70"
                        >
                            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                            {editNote ? 'Update' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NoteModal;
