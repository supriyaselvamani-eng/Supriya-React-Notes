import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('supriya-notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('supriya-notes', JSON.stringify(notes));
  }, [notes]);

  const saveNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId
            ? {
                ...note,
                title,
                content,
                updatedAt: new Date().toLocaleString(),
              }
            : note
        )
      );
      setEditId(null);
    } else {
      setNotes([
        {
          id: Date.now(),
          title,
          content,
          date: new Date().toLocaleString(),
        },
        ...notes,
      ]);
    }

    setTitle('');
    setContent('');
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div className="brand">📝 Supriya Notes</div>
        <p>Your thoughts, organized beautifully.</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editId ? 'Edit Note' : 'Create a New Note'}</h2>

          <form onSubmit={saveNote}>
            <input
              type="text"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows="5"
            />

            <div className="form-buttons">
              <button type="submit" className="save-btn">
                {editId ? 'Update Note' : 'Add Note'}
              </button>

              {editId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditId(null);
                    setTitle('');
                    setContent('');
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="notes-section">
          <div className="notes-heading">
            <h2>My Notes ({notes.length})</h2>
            <input
              className="search"
              type="search"
              placeholder="🔍 Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="notes-grid">
            {filteredNotes.length === 0 ? (
              <p className="empty">
                {search
                  ? 'No matching notes found.'
                  : 'No notes yet. Create your first note!'}
              </p>
            ) : (
              filteredNotes.map((note) => (
                <article className="note-card" key={note.id}>
                  <h3>{note.title}</h3>
                  <p className="note-content">{note.content}</p>
                  <small>{note.updatedAt || note.date}</small>

                  <div className="note-actions">
                    <button onClick={() => editNote(note)}>✏️ Edit</button>
                    <button onClick={() => deleteNote(note.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </main>

      <footer>© 2026 Supriya Notes Management App</footer>
    </div>
  );
}

export default App;
