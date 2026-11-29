import { NextResponse } from "next/server";
import { Note } from "@/types/note";

// Server-side in-memory store (persists while your dev server runs)
let notes: Note[] = [
  {
    id: "n1",
    title: "Champions League Quarter-Final Preview",
    content: "Watch Real Madrid's counter-attacks down the left flank.",
    tags: ["ucl", "tactics"],
    isPinned: true,
    createdAt: new Date().toISOString(),
  },
];

// GET /api/notes
export async function GET() {
  const sortedNotes = [...notes].sort(
    (a, b) => Number(b.isPinned) - Number(a.isPinned)
  );

  return NextResponse.json(
    { success: true, count: sortedNotes.length, data: sortedNotes },
    { status: 200 }
  );
}

// POST /api/notes
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content, tags, isPinned } = body;

    // Server-side validation
    const errors: string[] = [];
    if (!title || typeof title !== "string" || title.trim().length < 3) {
      errors.push("Title must be at least 3 characters.");
    }
    if (!content || typeof content !== "string" || content.trim().length === 0) {
      errors.push("Content is required.");
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, message: "Validation failed", errors },
        { status: 400 }
      );
    }

    const newNote: Note = {
      id: `n-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      tags: Array.isArray(tags) ? tags : [],
      isPinned: Boolean(isPinned),
      createdAt: new Date().toISOString(),
    };

    notes = [newNote, ...notes];

    return NextResponse.json(
      { success: true, data: newNote },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON request body" },
      { status: 400 }
    );
  }
}