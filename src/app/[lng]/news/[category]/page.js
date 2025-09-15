import NewsListClient from '@/components/NewsListClient'

export function generateStaticParams() {
  return [
    { category: 'article' },
    { category: 'gallery' }
  ]
}

export function generateMetadata({ params: { lng, category } }) {
  const categoryTitles = {
    article: lng === 'vi' ? 'Tin tức' : 'News',
    gallery: lng === 'vi' ? 'Hình ảnh' : 'Images'
  }
  
  return {
    title: `${categoryTitles[category]} - HNUE Olympic STEM 2025`,
    description: lng === 'vi' 
      ? `Xem ${categoryTitles[category].toLowerCase()} về cuộc thi HNUE Olympic STEM 2025`
      : `View ${categoryTitles[category].toLowerCase()} about HNUE Olympic STEM 2025`
  }
}

export default function NewsCategoryPage({ params }) {
  const { lng, category } = params;
  return <NewsListClient lng={lng} category={category} />
}
