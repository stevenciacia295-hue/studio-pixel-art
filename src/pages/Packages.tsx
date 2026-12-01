import PackageCard from '../components/PackageCard'
import PageHeader from '../components/PageHeader'
import { assetPackages } from '../data'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function Packages() {
  useDocumentMeta(
    'Paket Aset — Studio Pixel Art dan Aset Game',
    'Kartu paket aset pixel art dengan tautan pembelian eksternal ke itch.io.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Paket Aset"
        title="Paket Aset"
        description="Paket aset pixel art dengan harga tertera dan tautan ke toko itch.io Apipi Studio."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assetPackages.map((item) => (
          <PackageCard key={item.id} item={item} />
        ))}
      </div>
    </>
  )
}
