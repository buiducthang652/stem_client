import VideosPageClient from './VideosPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Video - HNUE Olympic STEM 2025',
    description: 'Thư viện video về cuộc thi Olympic STEM 2025 và các hoạt động giáo dục STEM tại HNUE',
    keywords: 'video, olympic stem, hnue, giáo dục, khoa học, công nghệ',
    openGraph: {
      title: 'Video - HNUE Olympic STEM 2025',
      description: 'Thư viện video về cuộc thi Olympic STEM 2025 và các hoạt động giáo dục STEM tại HNUE',
      type: 'website',
    },
  }
}

export default function VideosPage({ params }) {
  return <VideosPageClient lng={params.lng} />
} 