import EngineeringPageClient from './EngineeringPageClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Đề Thi Kỹ Thuật - HNUE Olympic STEM 2025' : 'Engineering Tests - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Đề thi mẫu môn Kỹ thuật Olympic STEM với các chủ đề Thiết kế cơ khí, Robot và Sản xuất'
      : 'Sample Engineering tests for STEM Olympic covering Mechanical Design, Robotics, and Manufacturing'
  }
}

export default function EngineeringPage({ params: { lng } }) {
  return <EngineeringPageClient lng={lng} />
}

