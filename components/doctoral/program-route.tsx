import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProgramPage } from '@/components/doctoral/program-page'
import type { Program } from '@/lib/data/program-types'

// The route exports for a programme with one page per specialisation: <basePath>/[specialization]
export function specialisationRoute(program: Program) {
  type Props = { params: Promise<{ specialization: string }> }
  const find = async (params: Props['params']) => {
    const { specialization } = await params
    return program.specs.find((s) => s.slug === specialization)
  }
  return {
    generateStaticParams: () => program.specs.map((s) => ({ specialization: s.slug })),
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const spec = await find(params)
      return spec ? { title: spec.metaTitle, description: spec.tagline } : {}
    },
    Page: async function SpecialisationPage({ params }: Props) {
      const spec = await find(params)
      if (!spec) notFound()
      return <ProgramPage program={program} spec={spec} />
    },
  }
}
