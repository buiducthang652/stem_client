import TrainingPageClient from './TrainingPageClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Chương Trình Đào Tạo - HNUE Olympic STEM 2025' : 'Training Programs - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Tin tức về các chương trình đào tạo STEM Olympic 2025'
      : 'News about STEM Olympic 2025 training programs'
  }
}

export default function TrainingPage({ params: { lng } }) {
  return <TrainingPageClient lng={lng} />
}
 