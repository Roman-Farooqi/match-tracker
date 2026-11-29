"use client";

import { useState } from "react";
import { Note } from "@/types/note";

interface NoteFormProps {
  onNoteCreated: (newNote: Note) => void;
}

export function NoteForm({ onNoteCreated }: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [isPinned, setIsPinned] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessages([]);
    setIsSubmitting(true);

    // Convert comma-separated string ("ucl, tactics") -> ["ucl", "tactics"]
    const parsedTags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          tags: parsedTags,
          isPinned,
        }),
      });

      const result = await response.json();

      // Catch 400 validation errors returned by our API
      if (!response.ok) {
        if (Array.isArray(result.errors) && result.errors.length > 0) {
          setErrorMessages(result.errors);
        } else {
          setErrorMessages([result.message || "Failed to save note."]);
        }
        return;
      }

      // Send newly created note to parent state
      onNoteCreated(result.data);

      // Reset form inputs
      setTitle("");
      setContent("");
      setTagsInput("");
      setIsPinned(false);
    } catch {
      setErrorMessages(["Network error while saving note. Please try again."]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-white">Add Match Note</h2>
      <p className="mt-0.5 text-xs text-zinc-400">
        Submits via POST /api/notes
      </p>

      {/* Validation Error Banner */}
      {errorMessages.length > 0 && (
        <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
          <ul className="list-inside list-disc space-y-1">
            {errorMessages.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="note-title"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
          >
            Title
          </label>
          <input
            id="note-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Arsenal set-piece analysis"
            className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="note-content"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
          >
            Scouting Notes
          </label>
          <textarea
            id="note-content"
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write tactical observations, player form, or injury updates..."
            className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
          <div>
            <label
              htmlFor="note-tags"
              className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
            >
              Tags (comma-separated)
            </label>
            <input
              id="note-tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="premier-league, tactics"
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="h-4 w-4 accent-emerald-500"
            />
            Pin note to top
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-white py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save Note"}
        </button>
      </div>
    </form>
  );
}