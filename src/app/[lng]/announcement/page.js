import AnnouncementPageClient from './AnnouncementPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Thông báo về Đề thi minh họa - HNUE Olympic STEM 2025',
    description: 'Thông báo chính thức về việc công bố đề thi minh họa cho kỳ thi Olympic STEM 2025',
    keywords: 'thông báo, đề thi minh họa, olympic stem, hnue, công bố',
    openGraph: {
      title: 'Thông báo về Đề thi minh họa - HNUE Olympic STEM 2025',
      description: 'Thông báo chính thức về việc công bố đề thi minh họa cho kỳ thi Olympic STEM 2025',
      type: 'website',
    },
  }
}

export default function AnnouncementPage({ params }) {
  return <AnnouncementPageClient lng={params.lng} />
}
