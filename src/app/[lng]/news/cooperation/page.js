import CooperationPageClient from './CooperationPageClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Hợp Tác - HNUE Olympic STEM 2025' : 'Cooperation - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Tin tức về các hoạt động hợp tác trong cuộc thi Olympic STEM 2025'
      : 'News about cooperation activities in STEM Olympic 2025'
  }
}

export default function CooperationPage({ params: { lng } }) {
  return <CooperationPageClient lng={lng} />
}
 