import SecondaryPageClient from './SecondaryPageClient'

export default function SecondaryPage({ params: { lng } }) {
  return <SecondaryPageClient lng={lng} />
}
