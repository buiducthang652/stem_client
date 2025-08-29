import { languages } from '@/i18n/settings'

export function generateStaticParams() {
  return languages.map((lng) => ({ lng }))
}

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'HNUE Olympic STEM 2025 - Cuộc thi HNUE Olympic STEM' : 'HNUE Olympic STEM 2025 - STEM Olympic Competition',
    description: lng === 'vi' 
      ? 'Cuộc thi HNUE Olympic STEM 2025 dành cho học sinh THPT trên toàn quốc, tổ chức bởi Trường Đại học Sư phạm Hà Nội'
      : 'HNUE Olympic STEM 2025 competition for high school students nationwide, organized by Hanoi National University of Education'
  }
} 