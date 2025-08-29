import AboutPageClient from './AboutPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Giới thiệu - HNUE Olympic STEM 2025',
    description: 'Tìm hiểu về kỳ thi Olympic STEM 2025 tại Trường Đại học Sư phạm Hà Nội',
    keywords: 'olympic stem, hnue, giới thiệu, cuộc thi, toán học, khoa học, công nghệ, kỹ thuật',
    openGraph: {
      title: 'Giới thiệu - HNUE Olympic STEM 2025',
      description: 'Tìm hiểu về kỳ thi Olympic STEM 2025 tại Trường Đại học Sư phạm Hà Nội',
      type: 'website',
    },
  }
}

export default function AboutPage({ params }) {
  return <AboutPageClient lng={params.lng} />
}

 