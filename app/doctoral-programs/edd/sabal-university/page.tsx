import type { Metadata } from 'next'
import { ProgramPage } from '@/components/doctoral/program-page'
import { sabalEdd } from '@/lib/data/sabal-programs'

export const metadata: Metadata = {
  title: sabalEdd.specs[0].metaTitle,
  description: sabalEdd.specs[0].tagline,
}

export default function SabalEdDPage() {
  return <ProgramPage program={sabalEdd} spec={sabalEdd.specs[0]} />
}
