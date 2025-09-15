import HighschoolPageClient from './HighschoolPageClient'

export default function HighschoolPage({ params: { lng } }) {
  return <HighschoolPageClient lng={lng} />
}
