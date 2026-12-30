import { Reveal } from './motion'

const INDEX = {
  about: '01',
  skills: '02',
  experience: '03',
  projects: '04',
  education: '05',
  contact: '06',
}

export default function Section({ id, eyebrow, title, description, children, decorated = true }) {
  const headingId = `${id}-title`

  return (
    <section id={id} aria-labelledby={headingId} className="relative scroll-mt-28 py-20 sm:py-24 lg:py-28">
      <div className="container-content relative">
        {decorated ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-accent/[0.07] blur-3xl"
          />
        ) : null}

        <Reveal>
          <div className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="max-w-2xl">
              <p className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-text">
                <span className="text-accent">{INDEX[id] ?? '—'}</span>
                <span aria-hidden="true" className="h-px w-6 bg-border" />
                {eyebrow}
              </p>
              <h2
                id={headingId}
                className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.01em] sm:text-5xl lg:text-[3.4rem]"
              >
                {title}
              </h2>
            </div>

            {description ? (
              <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
