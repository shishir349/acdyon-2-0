import type { Metadata } from 'next'
import { ProgramPage } from '@/components/doctoral/program-page'
import { fcuEdd } from '@/lib/data/fcu-programs'

export const metadata: Metadata = {
  title: fcuEdd.specs[0].metaTitle,
  description: fcuEdd.specs[0].tagline,
}

export default function FloridaCoastalEdDPage() {
  return <ProgramPage program={fcuEdd} spec={fcuEdd.specs[0]} />
}
