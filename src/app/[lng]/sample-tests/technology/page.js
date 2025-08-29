import TechnologyPageClient from './TechnologyPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Đề thi Công nghệ - HNUE Olympic STEM 2025',
    description: 'Đề thi mẫu môn Công nghệ Olympic STEM với các chủ đề lập trình, AI và bảo mật',
    keywords: 'đề thi công nghệ, olympic stem, lập trình, AI, bảo mật, hnue',
    openGraph: {
      title: 'Đề thi Công nghệ - HNUE Olympic STEM 2025',
      description: 'Đề thi mẫu môn Công nghệ Olympic STEM với các chủ đề lập trình, AI và bảo mật',
      type: 'website',
    },
  }
}

export default function TechnologyPage({ params }) {
  return <TechnologyPageClient lng={params.lng} />

}
