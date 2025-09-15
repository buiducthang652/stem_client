import NewsListClient from '@/components/NewsListClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Tin Tức - HNUE Olympic STEM 2025' : 'News - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Cập nhật tin tức mới nhất về cuộc thi HNUE Olympic STEM 2025'
      : 'Stay updated with the latest news about STEM Olympic 2025'
  }
}

export default function NewsPage({ params }) {
  const { lng } = params;
  return <NewsListClient lng={lng} />
} 