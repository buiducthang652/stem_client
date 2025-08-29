import MathematicsPageClient from './MathematicsPageClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Đề Thi Toán Học - HNUE Olympic STEM 2025' : 'Mathematics Tests - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Đề thi mẫu môn Toán Olympic STEM với các chủ đề Đại số, Hình học và Giải tích'
      : 'Sample Mathematics tests for STEM Olympic covering Algebra, Geometry, and Calculus'
  }
}

export default function MathematicsPage({ params: { lng } }) {
  return <MathematicsPageClient lng={lng} />
}
