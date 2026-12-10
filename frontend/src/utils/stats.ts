import type { Note } from '../types'

export function countByTag(notes: Note[]): Record<string, number> {
  const counts = new Map<string, number>()

  for (const note of notes) {
    counts.set(note.tag, (counts.get(note.tag) ?? 0) + 1)
  }

  return Object.fromEntries(counts)
}
