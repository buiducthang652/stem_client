import PublicationsPageClient from './PublicationsPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Xuất bản - HNUE Olympic STEM 2025',
    description: 'Tài liệu và xuất bản liên quan đến cuộc thi Olympic STEM 2025 tại Trường Đại học Sư phạm Hà Nội',
    keywords: 'xuất bản, tài liệu, olympic stem, hnue, khoa học, công nghệ',
    openGraph: {
      title: 'Xuất bản - HNUE Olympic STEM 2025',
      description: 'Tài liệu và xuất bản liên quan đến cuộc thi Olympic STEM 2025 tại Trường Đại học Sư phạm Hà Nội',
      type: 'website',
    },
  }
}

export default function PublicationsPage({ params }) {
  return <PublicationsPageClient lng={params.lng} />
} 