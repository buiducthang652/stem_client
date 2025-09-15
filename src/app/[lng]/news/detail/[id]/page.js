import NewsDetailClient from '@/components/NewsDetailClient'
import { postsService } from '@/services/strapi.service'
import { languages } from '@/i18n/settings'

// Generate static params for all available news posts
export async function generateStaticParams() {
  try {
    const params = []
    
    // Generate params for each language
    for (const lng of languages) {
      try {
        // Get all posts for this language (we'll need to implement this in the service)
        // For now, we'll return empty array since we don't have this endpoint yet
        // const posts = await postsService.getAllPosts(lng)
        // if (posts && posts.data) {
        //   posts.data.forEach(post => {
        //     params.push({ lng, id: post.documentId })
        //   })
        // }
      } catch (error) {
        console.error(`Error generating static params for language ${lng}:`, error)
      }
    }
    
    return params
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

export async function generateMetadata({ params: { lng, id } }) {
  try {
    let postData = await postsService.getPostByIdWithFallback(id, lng)
    
    // If no data found and language is English, try Vietnamese fallback
    if ((!postData || !postData.data) && lng === 'en') {
      console.log('English metadata not found, trying Vietnamese fallback...')
      postData = await postsService.getPostByIdWithFallback(id, 'vi')
    }
    
    if (postData && postData.data) {
      const post = postData.data
      const categoryTitles = {
        article: lng === 'vi' ? 'Tin tức' : 'News',
        gallery: lng === 'vi' ? 'Hình ảnh' : 'Gallery'
      }
      
      const category = categoryTitles[post.type] || (lng === 'vi' ? 'Tin tức' : 'News')
      
      return {
        title: `${post.title} | ${category} - HNUE Olympic STEM 2025`,
        description: post.excerpt || (lng === 'vi' 
          ? `Đọc bài viết "${post.title}" trong chuyên mục ${category} của HNUE Olympic STEM 2025`
          : `Read "${post.title}" in ${category} section of HNUE Olympic STEM 2025`),
        keywords: lng === 'vi' 
          ? `HNUE, Olympic STEM, 2025, ${category.toLowerCase()}, ${post.title}, giáo dục, khoa học`
          : `HNUE, Olympic STEM, 2025, ${category.toLowerCase()}, ${post.title}, education, science`,
        openGraph: {
          title: `${post.title} | ${category} - HNUE Olympic STEM 2025`,
          description: post.excerpt || (lng === 'vi' 
            ? `Đọc bài viết "${post.title}" trong chuyên mục ${category} của HNUE Olympic STEM 2025`
            : `Read "${post.title}" in ${category} section of HNUE Olympic STEM 2025`),
          type: 'article',
          publishedTime: post.publishedAt || post.createdAt,
          modifiedTime: post.updatedAt,
          section: category,
          ...(post.coverImage && {
            images: [{
              url: post.coverImage.url.startsWith('http') ? post.coverImage.url : `https://stem.hnue.edu.vn/v2${post.coverImage.url}`,
              width: post.coverImage.width || 1200,
              height: post.coverImage.height || 630,
              alt: post.coverImage.alternativeText || post.title
            }]
          })
        },
        twitter: {
          card: 'summary_large_image',
          title: `${post.title} | ${category}`,
          description: post.excerpt || (lng === 'vi' 
            ? `Đọc bài viết "${post.title}" trong chuyên mục ${category} của HNUE Olympic STEM 2025`
            : `Read "${post.title}" in ${category} section of HNUE Olympic STEM 2025`),
          ...(post.coverImage && {
            images: [post.coverImage.url.startsWith('http') ? post.coverImage.url : `https://stem.hnue.edu.vn/v2${post.coverImage.url}`]
          })
        },
        alternates: {
          canonical: `/${lng}/news/detail/${id}`,
          languages: {
            'vi': `/vi/news/detail/${id}`,
            'en': `/en/news/detail/${id}`
          }
        }
      }
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
  }
  
  // Fallback metadata
  const fallbackCategory = lng === 'vi' ? 'Tin tức' : 'News'
  return {
    title: `${fallbackCategory} - HNUE Olympic STEM 2025`,
    description: lng === 'vi' 
      ? 'Cập nhật tin tức mới nhất về HNUE Olympic STEM 2025 - cuộc thi khoa học, công nghệ, kỹ thuật và toán học dành cho học sinh'
      : 'Latest news updates about HNUE Olympic STEM 2025 - science, technology, engineering and mathematics competition for students',
    keywords: lng === 'vi' 
      ? 'HNUE, Olympic STEM, 2025, tin tức, giáo dục, khoa học, công nghệ'
      : 'HNUE, Olympic STEM, 2025, news, education, science, technology'
  }
}

export default function NewsDetailPage({ params }) {
  const { lng, id } = params;
  return <NewsDetailClient lng={lng} documentId={id} />
}
