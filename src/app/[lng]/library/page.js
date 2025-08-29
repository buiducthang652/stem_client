import LibraryPageClient from './LibraryPageClient'

export function generateMetadata({ params: { lng } }) {
  return {
    title: lng === 'vi' ? 'Thư Viện - HNUE Olympic STEM 2025' : 'Library - HNUE Olympic STEM 2025',
    description: lng === 'vi' 
      ? 'Thư viện tài liệu và hình ảnh về cuộc thi HNUE Olympic STEM 2025'
      : 'Document and photo library for STEM Olympic 2025'
  }
}

export default function LibraryPage({ params: { lng } }) {
  return <LibraryPageClient lng={lng} />
}
 