import SampleTestsPageClient from './SampleTestsPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Đề thi mẫu - HNUE Olympic STEM 2025',
    description: 'Bộ sưu tập đề thi mẫu cho kỳ thi Olympic STEM 2025 - Trường Đại học Sư phạm Hà Nội',
    keywords: 'đề thi mẫu, olympic stem, hnue, toán học, khoa học, công nghệ, kỹ thuật',
    openGraph: {
      title: 'Đề thi mẫu - HNUE Olympic STEM 2025',
      description: 'Bộ sưu tập đề thi mẫu cho kỳ thi Olympic STEM 2025 - Trường Đại học Sư phạm Hà Nội',
      type: 'website',
    },
  }
}

export default function SampleTestsPage({ params }) {
  return <SampleTestsPageClient lng={params.lng} />
}