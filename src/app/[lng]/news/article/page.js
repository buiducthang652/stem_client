import NewsListClient from '@/components/NewsListClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Tin tức - HNUE Olympic STEM 2025' : 'News Articles - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Các bài viết tin tức về cuộc thi HNUE Olympic STEM 2025'
      : 'News articles about HNUE Olympic STEM 2025 competition'
  }
}

export default function NewsArticlePage({ params }) {
  const { lng } = params;
  return <NewsListClient lng={lng} category="article" />
}
