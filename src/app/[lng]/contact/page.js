import ContactPageClient from './ContactPageClient'

export async function generateMetadata({ params }) {
  const { lng } = params
  
  return {
    title: 'Liên hệ - HNUE Olympic STEM 2025',
    description: 'Thông tin liên hệ cho kỳ thi HNUE Olympic STEM 2025 tại Trường Đại học Sư phạm Hà Nội',
    keywords: 'liên hệ, olympic stem, hnue, hỗ trợ, tư vấn',
    openGraph: {
      title: 'Liên hệ - HNUE Olympic STEM 2025',
      description: 'Thông tin liên hệ cho kỳ thi HNUE Olympic STEM 2025 tại Trường Đại học Sư phạm Hà Nội',
      type: 'website',
    },
  }
}

export default function ContactPage({ params }) {
  return <ContactPageClient lng={params.lng} />
}
