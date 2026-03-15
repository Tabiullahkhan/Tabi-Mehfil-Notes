// App.js
import { useState, useEffect } from 'react';
import './App.css'; // ← your updated professional CSS

function App() {
  const [notes, setNotes] = useState(() => {
    // Load from localStorage on mount
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return; // prevent empty notes

    const newNote = {
      id: crypto.randomUUID(), // modern browser-native UUID
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setNotes((prev) => [newNote, ...prev]); // newest first
    setTitle('');
    setContent('');
  };

  const handleDeleteNote = (id) => {
    if (!window.confirm('Delete this note?')) return;
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="app">
      <h1 className="title">Mehfil Notes</h1>

      {/* Form */}
      <form className="form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={80}
          autoFocus
        />
        <textarea
          placeholder="Write your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Add Note</button>
      </form>

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '3rem' }}>
          No notes yet. Start writing!
        </p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div key={note.id} className="note-card">
              <h3>{note.title || 'Untitled'}</h3>
              <p style={{ whiteSpace: 'pre-wrap', margin: '0.8rem 0 1.2rem' }}>
                {note.content}
              </p>
              <div
                style={{
                  fontSize: '0.82rem',
                  color: '#94a3b8',
                  marginTop: 'auto',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{formatDate(note.createdAt)}</span>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  style={{
                    background: 'rgba(239, 68, 68, 0.7)',
                    padding: '0.35rem 0.9rem',
                    fontSize: '0.9rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );


}

export default App;
