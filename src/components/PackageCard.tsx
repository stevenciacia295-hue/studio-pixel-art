import { isHttpUrl } from '../lib/url'
import type { AssetPackage } from '../types/content'
import PixelPanel from './PixelPanel'

type PackageCardProps = {
  item: AssetPackage
}

export default function PackageCard({ item }: PackageCardProps) {
  const hasExternalLink = isHttpUrl(item.itchIoUrl)

  return (
    <PixelPanel accent className="flex h-full flex-col p-6">
      <p className="pixel-tag">{item.priceLabel}</p>
      <h2 className="mt-3 text-xl font-bold text-white">{item.name}</h2>
      <p className="mt-2 leading-relaxed text-slate-200">{item.description}</p>
      <ul className="mt-5 space-y-2 text-sm text-slate-300">
        {item.includes.map((entry) => (
          <li key={entry}>— {entry}</li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        {hasExternalLink ? (
          <a
            href={item.itchIoUrl}
            target="_blank"
            rel="noreferrer"
            className="pixel-button pixel-button--primary w-full"
          >
            Beli di itch.io
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="pixel-button pixel-button--primary w-full opacity-70"
          >
            Beli di itch.io
          </span>
        )}
        {!hasExternalLink ? (
          <p className="mt-3 text-xs text-slate-300">
            PLACEHOLDER: tautan itch.io belum tersedia.
          </p>
        ) : null}
      </div>
    </PixelPanel>
  )
}
