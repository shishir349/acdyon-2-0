import type { Metadata } from 'next'
import { ProgramPage } from '@/components/doctoral/program-page'
import { fcuDba } from '@/lib/data/fcu-programs'

export const metadata: Metadata = {
  title: 'Doctor of Business Administration (DBA) | Florida Coastal University',
  description: 'Florida Coastal University DBA — 60-credit, 100% online doctorate with specialisations in Finance, Information Technology, Management and Marketing.',
}

// Opens on the first choice; the switcher links to one page per choice.
export default function FloridaCoastalDBAPage() {
  return <ProgramPage program={fcuDba} spec={fcuDba.specs[0]} />
}
