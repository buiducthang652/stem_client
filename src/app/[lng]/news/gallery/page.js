import NewsListClient from '@/components/NewsListClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Hình ảnh - HNUE Olympic STEM 2025' : 'Gallery - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Thư viện hình ảnh về cuộc thi HNUE Olympic STEM 2025'
      : 'Image gallery about HNUE Olympic STEM 2025 competition'
  }
}

export default function NewsGalleryPage({ params }) {
  const { lng } = params;
  return <NewsListClient lng={lng} category="gallery" />
}
