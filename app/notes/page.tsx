"use client";

import { useState, useEffect } from "react";
import { NoteForm } from "@/components/NoteForm";
import { Note } from "@/types/note";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setIsLoading(true);
        setFetchError(null);

        const response = await fetch("/api/notes");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch notes");
        }

        setNotes(result.data);
      } catch (err) {
        setFetchError(
          err instanceof Error ? err.message : "Failed to load notes."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const handleNoteCreated = (newNote: Note) => {
    setNotes((prev) => {
      const updated = [newNote, ...prev];
      return updated.sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
    });
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Match Notes
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Create and fetch scouting notes via Next.js API Route Handlers
        </p>
      </header>

      {/* Form Section (POST /api/notes) */}
      <NoteForm onNoteCreated={handleNoteCreated} />

      {/* Feed Section (GET /api/notes) */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Saved Notes</h2>
          <span className="text-xs text-zinc-400">
            {notes.length} {notes.length === 1 ? "note" : "notes"}
          </span>
        </div>

        {isLoading ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center text-sm text-zinc-400">
            Loading notes from /api/notes...
          </div>
        ) : fetchError ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-400">
            {fetchError}
          </div>
        ) : notes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-500">
            No notes yet. Create your first match note above!
          </div>
        ) : (
          <div className="space-y-4">
            {notes.map((note) => (
              <article
                key={note.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-zinc-700"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">
                    {note.title}
                  </h3>
                  {note.isPinned && (
                    <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                      Pinned
                    </span>
                  )}
                </div>

                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                  {note.content}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {note.tags.map((tag, index) => (
                      <span
                        key={`${note.id}-${tag}-${index}`}
                        className="rounded-md bg-zinc-950 px-2 py-0.5 text-xs text-zinc-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <time className="text-xs text-zinc-500">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}