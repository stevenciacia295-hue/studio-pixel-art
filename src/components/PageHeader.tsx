type PageHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
}

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="mb-10 space-y-3">
      {eyebrow ? <p className="pixel-tag">{eyebrow}</p> : null}
      <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
      {description ? (
        <p className="max-w-2xl leading-relaxed text-slate-200">{description}</p>
      ) : null}
    </header>
  )
}
