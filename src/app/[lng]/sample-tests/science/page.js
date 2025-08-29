import SciencePageClient from './SciencePageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Đề thi Khoa học - HNUE Olympic STEM 2025',
    description: 'Đề thi mẫu môn Khoa học Olympic STEM với các chủ đề Vật lý, Hóa học và Sinh học',
    keywords: 'đề thi khoa học, olympic stem, vật lý, hóa học, sinh học, hnue',
    openGraph: {
      title: 'Đề thi Khoa học - HNUE Olympic STEM 2025',
      description: 'Đề thi mẫu môn Khoa học Olympic STEM với các chủ đề Vật lý, Hóa học và Sinh học',
      type: 'website',
    },
  }
}

export default function SciencePage({ params }) {
  return <SciencePageClient lng={params.lng} />
}


