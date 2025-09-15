import PrimaryPageClient from './PrimaryPageClient'

export default function PrimaryPage({ params }) {
  return <PrimaryPageClient lng={params.lng} />
}
