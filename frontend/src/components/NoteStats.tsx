import type { Note } from '../types'
import { countByTag } from '../utils/stats'

interface NoteStatsProps {
  notes: Note[]
}

function NoteStats({ notes }: NoteStatsProps) {
  const countsByTag = countByTag(notes)
  const tags = Object.keys(countsByTag).sort((a, b) => a.localeCompare(b))

  return (
    <aside aria-label="Notes per etiqueta">
      {tags.length === 0 ? (
        <p>Encara no hi ha etiquetes</p>
      ) : (
        <ul>
          {tags.map((tag) => (
            <li key={tag}>
              {tag}: {countsByTag[tag]}
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default NoteStats
