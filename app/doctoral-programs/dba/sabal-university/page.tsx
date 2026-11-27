import type { Metadata } from 'next'
import { ProgramPage } from '@/components/doctoral/program-page'
import { sabalDba } from '@/lib/data/sabal-programs'

export const metadata: Metadata = {
  title: 'Doctor of Business Administration (DBA) | Sabal University',
  description: 'Sabal University DBA — 60-credit online doctorate in English or Spanish, with concentrations in Strategic Leadership and Technological Innovation for Project Management.',
}

// Opens on the first choice; the switcher links to one page per choice.
export default function SabalDBAPage() {
  return <ProgramPage program={sabalDba} spec={sabalDba.specs[0]} />
}
