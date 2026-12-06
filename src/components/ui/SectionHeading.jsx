import Reveal from './Reveal'

export default function SectionHeading({ index, label, title, intro, tone = 'dark', align = 'left', className = '', aside }) {
  const light = tone === 'light'
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <Reveal className={align === 'center' ? 'lg:col-span-12 text-center' : 'lg:col-span-8'}>
        <p className={`eyebrow ${light ? 'text-charcoal/70' : 'text-steel'}`}>
          {index && <span className={light ? 'text-charcoal' : 'text-amber'}>{index}</span>}
          {label}
        </p>
        <h2
          className={`display mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.6rem] ${light ? 'text-charcoal' : 'text-bone'}`}
        >
          {title}
        </h2>
      </Reveal>
      {(intro || aside) && (
        <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
          {intro && (
            <p className={`max-w-md text-[1.02rem] leading-relaxed ${light ? 'text-charcoal/70' : 'text-steel'}`}>{intro}</p>
          )}
          {aside}
        </Reveal>
      )}
    </div>
  )
}
