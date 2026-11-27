import Link from 'next/link'
import Image from 'next/image'
import {
  CheckCircle2, Laptop, Clock, UserRound, Briefcase, Target, Globe2, BookOpen,
  ShieldCheck, Wallet, Scale, Users, Wrench, Download, GraduationCap, Languages,
} from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { FAQAccordion } from '@/components/ui/faq-accordion'
import { ReadMoreText } from '@/components/ui/read-more-text'
import { BrochureDownloadButton } from '@/components/forms/brochure-download-button'
import type { Card, IconName, Program, Spec } from '@/lib/data/program-types'

const card = 'rounded-[8px] border border-slate-200 bg-white dark:bg-slate-950 dark:border-slate-800'
// odd/even keeps the two backgrounds alternating when a programme has no data for a section
const band = 'bg-white py-24 odd:bg-[#F8FAFC] dark:bg-slate-950 dark:odd:bg-slate-900/60'
const primaryCta = 'inline-flex items-center justify-center rounded-full bg-[#1E40FF] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#1937dd]'
const outlineCta = 'inline-flex items-center justify-center gap-2 rounded-full border border-[#1E40FF] px-8 py-4 text-sm font-semibold text-[#1E40FF] transition-all hover:bg-[#1E40FF]/5 dark:text-white'
const ghostCta = 'inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/5'
const label = 'text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400'
const creditColors = ['#1E40FF', '#22D3EE', '#D4AF37', '#64748B']
const peopleColumns: Record<number, string> = {
  2: 'mx-auto max-w-3xl sm:grid-cols-2',
  3: 'mx-auto max-w-5xl sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

const icons: Record<IconName, typeof Clock> = {
  clock: Clock, laptop: Laptop, user: UserRound, briefcase: Briefcase, target: Target, book: BookOpen, users: Users,
  globe: Globe2, shield: ShieldCheck, wallet: Wallet, scale: Scale, graduation: GraduationCap, languages: Languages,
}

// "Ed.D." already ends in a full stop
const sentence = (text: string) => (text.endsWith('.') ? text : `${text}.`)

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E40FF]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className={`${card} p-6 sm:p-8`}>
      <h3 className="mb-5 font-semibold text-slate-950 dark:text-white">{title}</h3>
      <CheckList items={items} />
    </div>
  )
}

function Steps({ steps }: { steps: Card[] }) {
  return (
    <ol className={`mt-6 grid gap-4 sm:grid-cols-2 ${steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {steps.map((step, i) => (
        <li key={step.title} className={`${card} p-6`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E40FF] text-sm font-bold text-white">{i + 1}</span>
          <h4 className="mt-4 font-semibold text-slate-950 dark:text-white">{step.title}</h4>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.desc}</p>
        </li>
      ))}
    </ol>
  )
}

export function ProgramPage({ program, spec }: { program: Program; spec: Spec }) {
  const { university, degree, basePath, logo, highlights, people, research, skills, tools, why, faqs } = program
  const brochureProps = { programmeName: spec.leadName, fileUrl: spec.brochure, sourcePage: spec.slug ? `${basePath}/${spec.slug}` : basePath, documentName: program.documentName }
  const hasCourses = spec.curriculum.some((block) => block.courses)
  const [mainFee, ...otherFees] = spec.fee.items

  return (
    <main>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff,#f8fafc_50%,#eef4ff)] dark:bg-[linear-gradient(135deg,#0a1120,#0f172a_50%,#0b1330)] pb-16 pt-36">
        <div className="absolute right-[-10%] top-20 h-80 w-80 rounded-full bg-[#1E40FF]/15 blur-3xl" />
        <div className="container-premium relative">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div>
              {/* a navy logo needs a white plate in dark mode; a white logo needs a navy plate always */}
              <div className={`mb-8 inline-block rounded-[8px] ${program.logoPlate === 'light' ? 'dark:bg-white dark:px-4 dark:py-2' : 'bg-[#0f172a] px-4 py-2'}`}>
                <Image src={logo.src} alt={logo.alt} width={Math.round((72 * logo.width) / logo.height)} height={72} unoptimized />
              </div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#1E40FF]">{university}</p>
              <h1 className="font-display text-4xl leading-tight text-slate-950 sm:text-5xl dark:text-white">{spec.h1}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{spec.tagline}</p>

              {program.specs.length > 1 ? (
                <>
                  <p id="spec-label" className={`mt-8 ${label}`}>{program.choiceLabel ?? 'Choose your specialisation'}</p>
                  <nav aria-labelledby="spec-label" className={`mt-3 grid gap-2 sm:flex sm:flex-wrap ${program.specs.length > 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {program.specs.map((s) => (
                      <Link
                        key={s.slug}
                        href={`${basePath}/${s.slug}`}
                        scroll={false}
                        aria-current={s.slug === spec.slug ? 'page' : undefined}
                        className={`flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-all ${
                          s.slug === spec.slug
                            ? 'bg-[#1E40FF] text-white shadow-[0_4px_16px_rgba(30,64,255,0.25)]'
                            : 'border border-slate-200 bg-white text-slate-600 hover:border-[#1E40FF]/40 hover:text-[#1E40FF] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#1E40FF]/40'
                        }`}
                      >
                        {s.label}
                      </Link>
                    ))}
                  </nav>
                </>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/book-consultation" className={primaryCta}>Check Eligibility</Link>
                <BrochureDownloadButton {...brochureProps} className={outlineCta}>
                  <Download className="h-4 w-4" />
                  {program.downloadLabel}
                </BrochureDownloadButton>
                <Link href="/book-consultation" className={outlineCta}>Book Consultation</Link>
              </div>
            </div>
            <Image {...spec.hero} alt={spec.hero.alt} priority className="mx-auto h-auto w-full max-w-[480px] rounded-[8px]" />
          </div>
          <dl className={`${card} mt-14 grid grid-cols-2 gap-x-4 gap-y-6 p-6 sm:p-8 md:grid-cols-4`}>
            {spec.quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{fact.label}</dt>
                <dd className="mt-1 font-semibold text-slate-950 dark:text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {[...(program.notices ?? []), program.factsNote].filter(Boolean).map((note) => (
            <p key={note} className="mt-4 border-l-4 border-[#D4AF37] pl-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{note}</p>
          ))}
        </div>
      </section>

      {highlights ? (
        <section className={band}>
          <div className="container-premium">
            <SectionHeading eyebrow="Programme advantages" title="Key Highlights" description={highlights.intro} />
            <div className={`mt-14 grid grid-cols-2 gap-4 sm:gap-6 ${highlights.items.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
              {highlights.items.map(({ icon, title, desc }) => {
                const Icon = icons[icon]
                return (
                  <div key={title} className={`${card} p-4 transition-all hover:shadow-lg sm:p-6`}>
                    <Icon className="mb-3 h-6 w-6 text-[#1E40FF] sm:h-9 sm:w-9" />
                    <h3 className="mb-2 text-sm font-semibold text-slate-950 sm:text-base dark:text-white">{title}</h3>
                    <ReadMoreText text={desc} className="text-sm leading-6 text-slate-500 dark:text-slate-400" />
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className={band}>
        <div className="container-premium">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div>
              <SectionHeading eyebrow={`About the ${spec.name} programme`} title={program.aboutTitle} align="left" className="mx-0" />
              {/* keyed so "read more" closes again when the specialisation changes */}
              <div key={spec.slug} className="mt-8 space-y-5 text-slate-600 dark:text-slate-300">
                <ReadMoreText text={spec.overview} />
                <ReadMoreText text={spec.focus} />
              </div>
            </div>
            <Image {...program.aboutImage} alt={program.aboutImage.alt} className="mx-auto hidden h-auto w-full max-w-[320px] rounded-[8px] lg:block" />
          </div>
          <div className={`mt-12 grid gap-6 ${program.whyChoose ? 'lg:grid-cols-2' : ''}`}>
            {program.whyChoose ? <ListCard title={`Why choose ${spec.choiceName}`} items={program.whyChoose} /> : null}
            <ListCard title="Programme learning outcomes" items={program.outcomes} />
          </div>
        </div>
      </section>

      <section className={band}>
        <div className="container-premium">
          <SectionHeading eyebrow="60 credit hours" title={`${spec.name} Curriculum`} description={program.curriculumIntro} />
          <div className={`mt-14 grid gap-4 ${hasCourses ? 'lg:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {spec.curriculum.map((block, i) => (
              <div key={block.title} className={`${card} p-6 sm:p-8`} style={{ borderTopColor: creditColors[i], borderTopWidth: 4 }}>
                <p className="font-display text-4xl text-slate-950 dark:text-white">{block.credits}</p>
                <p className={`mt-1 ${label}`}>Credits</p>
                <h3 className="mt-4 font-semibold text-slate-950 dark:text-white">{block.title}</h3>
                {block.courses ? (
                  <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                    {block.courses.map((course) => (
                      <li key={course.code} className="flex items-start justify-between gap-4 py-3 text-sm leading-6">
                        <div>
                          <p className="text-xs font-semibold text-[#1E40FF]">{course.code}</p>
                          <p className="text-slate-700 dark:text-slate-200">{course.title}</p>
                        </div>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">{course.credits} credits</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
          {research ? (
            <>
              <h3 className="mt-14 font-display text-2xl text-slate-950 dark:text-white">Research & dissertation</h3>
              <Steps steps={research} />
            </>
          ) : null}
          {spec.dissertation ? (
            <div className="mt-6">
              <ListCard title={`Your ${spec.name} dissertation`} items={spec.dissertation} />
            </div>
          ) : null}
        </div>
      </section>

      <section className={band}>
        <div className="container-premium">
          <SectionHeading eyebrow={people.eyebrow} title={people.title} description={people.intro} />
          <div className={`mt-14 grid gap-4 sm:gap-6 ${peopleColumns[people.list.length]}`}>
            {people.list.map((person) => (
              <div key={person.name} className={`${card} overflow-hidden`}>
                <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
                  <Image src={person.photo} alt={person.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-slate-950 dark:text-white">{person.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#1E40FF]">{person.role}</p>
                  {person.bio ? <ReadMoreText text={person.bio} className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300" /> : null}
                </div>
              </div>
            ))}
          </div>
          {people.others ? (
            <div className={`${card} mt-6 p-6 sm:p-8`}>
              <h3 className="mb-5 font-semibold text-slate-950 dark:text-white">{people.others.title}</h3>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-4 dark:text-slate-300">
                {people.others.names.map((name) => <li key={name}>{name}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {spec.careers ? (
        <section className={band}>
          <div className="container-premium">
            <SectionHeading eyebrow="Career pathways" title={`Where The ${spec.degreeName} Can Lead`} description={spec.careers.intro} />
            <div className={`mt-14 grid items-center gap-8 ${program.careersImage ? 'lg:grid-cols-2' : ''}`}>
              {program.careersImage ? <Image {...program.careersImage} alt={program.careersImage.alt} className="mx-auto h-auto w-full max-w-[499px]" /> : null}
              <ListCard title="Roles you can pursue" items={spec.careers.roles} />
            </div>
          </div>
        </section>
      ) : null}

      <section className={band}>
        <div className="container-premium">
          <SectionHeading eyebrow="Admissions" title="Entry Requirements" description={sentence(`What you need to apply for the ${degree}`)} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {program.entry.map(({ title, desc }) => (
              <div key={title} className={`${card} p-6`}>
                <h3 className="mb-2 font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
          <div className={`mt-6 grid gap-6 ${program.directEntry ? 'lg:grid-cols-2' : ''}`}>
            <ListCard title="What to submit" items={program.documents} />
            {program.directEntry ? (
              <div className={`${card} p-6 sm:p-8`}>
                <h3 className="mb-3 font-semibold text-slate-950 dark:text-white">No Master&apos;s degree?</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{program.directEntry}</p>
              </div>
            ) : null}
          </div>
          <h3 className="mt-14 font-display text-2xl text-slate-950 dark:text-white">How to apply</h3>
          <Steps steps={program.applySteps} />
        </div>
      </section>

      <section className={band}>
        <div className="container-premium">
          <SectionHeading eyebrow="Fees" title={`${spec.degreeName} Tuition`} description={spec.fee.note} />
          <div className={`mx-auto mt-14 grid max-w-4xl gap-6 ${spec.fee.support ? 'md:grid-cols-2' : ''}`}>
            <dl className={`${card} p-6 sm:p-8`}>
              <dt className={label}>{mainFee.label}</dt>
              <dd className="mt-2 font-display text-3xl text-slate-950 dark:text-white">{mainFee.value}</dd>
              {otherFees.map((fee) => (
                <div key={fee.label}>
                  <dt className={`mt-6 ${label}`}>{fee.label}</dt>
                  <dd className="mt-2 font-semibold text-slate-950 dark:text-white">{fee.value}</dd>
                </div>
              ))}
            </dl>
            {spec.fee.support ? <ListCard title={spec.fee.support.title} items={spec.fee.support.items} /> : null}
          </div>
        </div>
      </section>

      {skills || tools ? (
        <section className={band}>
          <div className="container-premium">
            <SectionHeading eyebrow="Capabilities" title="Skills & Tools" description="What you build and work with during the programme." />
            <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {skills?.map((skill) => (
                <div key={skill} className={`${card} p-4 text-center sm:p-5`}>
                  <Target className="mx-auto mb-2 h-5 w-5 text-[#1E40FF]" />
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">{skill}</p>
                </div>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {tools?.map((tool) => (
                <li key={tool} className={`${card} flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200`}>
                  <Wrench className="h-4 w-4 text-[#1E40FF]" />
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-slate-950 py-24">
        <div className="container-premium">
          <SectionHeading eyebrow="The university" title={`Why ${university}`} description={why.intro} variant="dark" />
          <div className={`mt-14 grid gap-4 sm:grid-cols-2 sm:gap-6 ${why.cards.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {why.cards.map(({ icon, title, desc }) => {
              const Icon = icons[icon]
              return (
                <div key={title} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-6">
                  <Icon className="mb-3 h-8 w-8 text-[#1E40FF]" />
                  <h3 className="mb-2 font-semibold text-white">{title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {faqs ? (
        <section className="bg-white py-24 dark:bg-slate-950">
          <div className="container-premium">
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" description={sentence(`About the ${university} ${degree}`)} />
            <div className="mt-14">
              <FAQAccordion faqs={faqs} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-[#0f172a] py-20">
        <div className="container-premium text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#22d3ee]">Expert guidance</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Speak with an Academic Adviser</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            {`Check your eligibility and fees for ${spec.choiceName}, at no obligation.`}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/book-consultation" className={primaryCta}>Book a Free Consultation</Link>
            <BrochureDownloadButton {...brochureProps} className={ghostCta}>{spec.brochureLabel}</BrochureDownloadButton>
            <Link href={program.explore.href} className={ghostCta}>{program.explore.label}</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
