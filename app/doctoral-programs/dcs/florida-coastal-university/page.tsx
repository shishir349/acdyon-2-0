import type { Metadata } from 'next'
import { ProgramPage } from '@/components/doctoral/program-page'
import { fcuDcs } from '@/lib/data/fcu-programs'

export const metadata: Metadata = {
  title: 'Doctor of Computer Science (DCS) | Florida Coastal University',
  description: 'Florida Coastal University DCS — 60-credit, 100% online doctorate with specialisations in Artificial Intelligence, Cybersecurity, Data Science and Internet of Things.',
}

// Opens on the first choice; the switcher links to one page per choice.
export default function FloridaCoastalDCSPage() {
  return <ProgramPage program={fcuDcs} spec={fcuDcs.specs[0]} />
}
