'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { postsService } from '@/services/strapi.service'
import Image from 'next/image'
import Link from 'next/link'
import Head from 'next/head'

export default function NewsDetailClient({ lng, documentId }) {
  const router = useRouter()
  const [translations, setTranslations] = useState({})
  const [postData, setPostData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [lightboxImage, setLightboxImage] = useState(null)
  const [showLightbox, setShowLightbox] = useState(false)

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true)
        setHasError(false)

        // Load translations
        const translationResponse = await import(`@/../../public/locales/${lng}/common.json`)
        setTranslations(translationResponse.default || {})

        // Load post data
        console.log('Loading post data from Strapi...')
        let strapiData = await postsService.getPostByIdWithFallback(documentId, lng)
        console.log('Strapi Post Data:', strapiData)

        // If English page has no data, fallback to Vietnamese
        if (lng === 'en' && (!strapiData || !strapiData.data)) {
          console.log('English post not found, falling back to Vietnamese...')
          strapiData = await postsService.getPostByIdWithFallback(documentId, 'vi')
          console.log('Vietnamese fallback data:', strapiData)
        }

        if (strapiData && strapiData.data) {
          setPostData(strapiData.data)
        } else {
          setHasError(true)
          setPostData(null)
        }

      } catch (error) {
        console.error('Error loading post:', error)
        
        // If error and it's English page, try Vietnamese as fallback
        if (lng === 'en') {
          try {
            console.log('Error on English page, trying Vietnamese fallback...')
            const viData = await postsService.getPostByIdWithFallback(documentId, 'vi')
            if (viData && viData.data) {
              setPostData(viData.data)
              setHasError(false)
            } else {
              setHasError(true)
              setPostData(null)
            }
          } catch (viError) {
            console.error('Vietnamese fallback also failed:', viError)
            setHasError(true)
            setPostData(null)
          }
        } else {
          setHasError(true)
          setPostData(null)
        }
        setTranslations({})
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [lng, documentId])

  const t = (key) => {
    if (!translations) return key
    const keys = key.split('.')
    let value = translations
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  // Lightbox functions
  const openLightbox = (imageData) => {
    setLightboxImage(imageData)
    setShowLightbox(true)
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setShowLightbox(false)
    setLightboxImage(null)
    // Restore body scroll
    document.body.style.overflow = 'unset'
  }

  // Close lightbox on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeLightbox()
      }
    }
    
    if (showLightbox) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [showLightbox])

  // Helper function to render rich text content
  const renderRichText = (content) => {
    if (!content || !Array.isArray(content)) return null;
    
    return content.map((block, index) => {
      if (block.type === 'paragraph' && block.children) {
        return (
          <p key={index} className="mb-3 sm:mb-4 text-gray-700 leading-relaxed text-sm sm:text-base">
            {block.children.map((child, childIndex) => {
              if (child.bold) {
                return <strong key={childIndex}>{child.text}</strong>
              }
              if (child.italic) {
                return <em key={childIndex}>{child.text}</em>
              }
              return child.text || ''
            })}
          </p>
        )
      }
      if (block.type === 'heading' && block.children) {
        const level = block.level || 2;
        const Tag = `h${level}`;
        const className = level === 1 ? 'text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-900' 
                       : level === 2 ? 'text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-gray-900'
                       : 'text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 text-gray-900';
        
        return (
          <Tag key={index} className={className}>
            {block.children.map((child, childIndex) => child.text || '').join('')}
          </Tag>
        )
      }
      if (block.type === 'list' && block.children) {
        const Tag = block.format === 'ordered' ? 'ol' : 'ul';
        return (
          <Tag key={index} className="mb-3 sm:mb-4 ml-4 sm:ml-6 space-y-1 sm:space-y-2">
            {block.children.map((listItem, listIndex) => (
              <li key={listIndex} className="text-gray-700 text-sm sm:text-base">
                {listItem.children?.map((child, childIndex) => child.text || '').join('')}
              </li>
            ))}
          </Tag>
        )
      }
      return null
    })
  }

  // Helper function to render content blocks
  const renderContentBlocks = (blocks) => {
    if (!blocks || !Array.isArray(blocks)) return null;

    return blocks.map((block, index) => {
      switch (block.__component) {
        case 'shared.rich-text':
          return (
            <div key={index} className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl max-w-none mb-6 sm:mb-8">
              {renderRichText(block.body)}
            </div>
          )
        
        case 'shared.media':
          if (block.file) {
            return (
              <div key={index} className="my-6 sm:my-8">
                <div 
                  className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg cursor-pointer group transition-transform hover:scale-[1.02]"
                  onClick={() => openLightbox({
                    src: buildImageUrl(block.file.url),
                    alt: block.file.alternativeText || postData.title,
                    caption: block.file.caption,
                    width: block.file.width,
                    height: block.file.height
                  })}
                >
                  <Image
                    src={buildImageUrl(block.file.url)}
                    alt={block.file.alternativeText || postData.title}
                    width={block.file.width || 800}
                    height={block.file.height || 600}
                    className="w-full h-auto transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                      <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
                {block.file.caption && (
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 text-center italic px-2">
                    {block.file.caption}
                  </p>
                )}
              </div>
            )
          }
          return null

        case 'shared.image':
          if (block.image) {
            return (
              <div key={index} className="my-6 sm:my-8">
                <div 
                  className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg cursor-pointer group transition-transform hover:scale-[1.02]"
                  onClick={() => openLightbox({
                    src: buildImageUrl(block.image.url),
                    alt: block.alt || block.image.alternativeText || postData.title,
                    caption: block.caption,
                    width: block.image.width,
                    height: block.image.height
                  })}
                >
                  <Image
                    src={buildImageUrl(block.image.url)}
                    alt={block.alt || block.image.alternativeText || postData.title}
                    width={block.image.width || 800}
                    height={block.image.height || 600}
                    className="w-full h-auto transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                      <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
                {block.caption && (
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 text-center italic px-2">
                    {block.caption}
                  </p>
                )}
              </div>
            )
          }
          return null

        case 'shared.gallery':
          if (block.images && block.images.length > 0) {
            return (
              <div key={index} className="my-6 sm:my-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {block.images.map((image, imgIndex) => (
                    <div 
                      key={imgIndex} 
                      className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-lg aspect-video cursor-pointer group"
                      onClick={() => openLightbox({
                        src: buildImageUrl(image.url),
                        alt: image.alternativeText || `Gallery image ${imgIndex + 1}`,
                        caption: image.caption,
                        width: image.width,
                        height: image.height
                      })}
                    >
                      <Image
                        src={buildImageUrl(image.url)}
                        alt={image.alternativeText || `Gallery image ${imgIndex + 1}`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-2">
                          <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                          </svg>
                        </div>
                      </div>
                      {image.caption && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white text-xs sm:text-sm p-2 sm:p-3 pointer-events-none">
                          {image.caption}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {block.caption && (
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 text-center italic px-2">
                    {block.caption}
                  </p>
                )}
              </div>
            )
          }
          return null
        
        case 'shared.quote':
          return (
            <blockquote key={index} className="my-6 sm:my-8 p-4 sm:p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl sm:rounded-r-2xl">
              <p className="text-base sm:text-lg md:text-xl italic text-gray-800 mb-2 leading-relaxed">{block.body}</p>
              {block.author && (
                <cite className="text-sm sm:text-base text-gray-600 font-semibold">— {block.author}</cite>
              )}
            </blockquote>
          )
        
        default:
          return null
      }
    })
  }

  // Helper function to build image URL
  const buildImageUrl = (url) => {
    if (!url) return '/images/placeholder.jpg';
    if (url.startsWith('http')) return url;
    return `https://stem.hnue.edu.vn/v2${url}`;
  };

  const categoryTitles = {
    article: lng === 'vi' ? 'Tin tức' : 'News',
    gallery: lng === 'vi' ? 'Hình ảnh' : 'Images'
  }

  // Generate structured data for SEO
  const generateStructuredData = () => {
    if (!postData) return null
    
    const baseUrl = 'https://stem.hnue.edu.vn'
    const imageUrl = postData.coverImage ? buildImageUrl(postData.coverImage.url) : null
    
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: postData.title,
      description: postData.excerpt || postData.title,
      image: imageUrl ? [imageUrl] : [],
      datePublished: postData.publishedAt || postData.createdAt,
      dateModified: postData.updatedAt,
      author: {
        '@type': 'Organization',
        name: 'HNUE Olympic STEM 2025',
        url: baseUrl
      },
      publisher: {
        '@type': 'Organization',
        name: 'HNUE Olympic STEM 2025',
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/images/logo.png`
        }
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${baseUrl}/${lng}/news/detail/${documentId}`
      },
      articleSection: categoryTitles[postData.type] || (lng === 'vi' ? 'Tin tức' : 'News'),
      inLanguage: lng,
      url: `${baseUrl}/${lng}/news/detail/${documentId}`
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="animate-pulse space-y-6 sm:space-y-8">
            <div className="bg-gray-200 h-6 sm:h-8 w-3/4 rounded"></div>
            <div className="bg-gray-200 h-48 sm:h-64 lg:h-80 rounded-lg"></div>
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-gray-200 h-3 sm:h-4 rounded"></div>
              <div className="bg-gray-200 h-3 sm:h-4 rounded"></div>
              <div className="bg-gray-200 h-3 sm:h-4 w-2/3 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (hasError || !postData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-12 shadow-lg">
          <div className="mb-6 sm:mb-8">
            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 sm:w-16 sm:h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
            {lng === 'vi' ? 'Không tìm thấy bài viết' : 'Post not found'}
          </h1>
          <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
            {lng === 'vi' 
              ? 'Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.'
              : 'The post you are looking for does not exist or has been removed.'
            }
          </p>
          <Link 
            href={`/${lng}/news`}
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-sm sm:text-base"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {lng === 'vi' ? 'Quay lại tin tức' : 'Back to news'}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Enhanced Head Section with Structured Data */}
      {postData && (
        <Head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(generateStructuredData()) }}
          />
          <meta name="article:published_time" content={postData.publishedAt || postData.createdAt} />
          <meta name="article:modified_time" content={postData.updatedAt} />
          <meta name="article:section" content={categoryTitles[postData.type] || (lng === 'vi' ? 'Tin tức' : 'News')} />
          <meta name="article:author" content="HNUE Olympic STEM 2025" />
          {postData.coverImage && (
            <>
              <meta property="og:image" content={buildImageUrl(postData.coverImage.url)} />
              <meta property="og:image:width" content={postData.coverImage.width || '1200'} />
              <meta property="og:image:height" content={postData.coverImage.height || '630'} />
              <meta property="og:image:alt" content={postData.coverImage.alternativeText || postData.title} />
            </>
          )}
        </Head>
      )}
      
      <article className="min-h-screen bg-gray-50">
      {/* Header Image */}
      {postData.coverImage && (
        <div 
          className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] overflow-hidden cursor-pointer group"
          onClick={() => openLightbox({
            src: buildImageUrl(postData.coverImage.url),
            alt: postData.coverImage.alternativeText || postData.title || 'News cover',
            caption: postData.coverImage.caption,
            width: postData.coverImage.width,
            height: postData.coverImage.height
          })}
        >
          <Image
            src={buildImageUrl(postData.coverImage.url)}
            alt={postData.title || 'News cover'}
            fill
            sizes="100vw"
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/60 group-hover:via-black/20 transition-colors duration-300"></div>
          
          {/* Zoom icon overlay */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 rounded-full p-2 shadow-lg">
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </div>
          </div>
          
          {/* Breadcrumb and Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Breadcrumb */}
              <nav className="mb-3 sm:mb-4 md:mb-6">
                <ol className="flex items-center space-x-1 sm:space-x-2 text-white/80 text-xs sm:text-sm">
                  <li>
                    <Link href={`/${lng}`} className="hover:text-white transition-colors truncate">
                      {lng === 'vi' ? 'Trang chủ' : 'Home'}
                    </Link>
                  </li>
                  <li>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </li>
                  <li>
                    <Link href={`/${lng}/news`} className="hover:text-white transition-colors truncate">
                      {lng === 'vi' ? 'Tin tức' : 'News'}
                    </Link>
                  </li>
                  <li className="hidden sm:block">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </li>
                  <li className="text-white font-semibold truncate hidden sm:block max-w-xs lg:max-w-md xl:max-w-lg">
                    {postData.title}
                  </li>
                </ol>
              </nav>
              
              {/* Category Badge */}
              <div className="mb-2 sm:mb-3 md:mb-4">
                <span className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs sm:text-sm font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
                  </svg>
                  {categoryTitles[postData.type] || (lng === 'vi' ? 'Tin tức' : 'News')}
                </span>
              </div>
              
              {/* Title */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 sm:mb-3 md:mb-4 leading-tight">
                {postData.title}
              </h1>
              
              {/* Meta Info */}
              <div className="flex items-center text-white/80 text-xs sm:text-sm">
                <time className="flex items-center">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(postData.publishedAt || postData.updatedAt || postData.createdAt).toLocaleDateString(lng === 'vi' ? 'vi-VN' : 'en-US', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </time>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
        <div className="max-w-7xl mx-auto">
          {/* Title Section */}
          <div className="mb-6 sm:mb-8 text-center">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs sm:text-sm font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg mb-4">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
              </svg>
              {categoryTitles[postData.type] || (lng === 'vi' ? 'Tin tức' : 'News')}
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
              {postData.title}
            </h1>
            <div className="flex items-center justify-center text-gray-600 text-sm sm:text-base">
              <time className="flex items-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(postData.publishedAt || postData.updatedAt || postData.createdAt).toLocaleDateString(lng === 'vi' ? 'vi-VN' : 'en-US', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </time>
            </div>
          </div>

          {/* Excerpt Section */}
          {postData.excerpt && (
            <div className="mb-6 sm:mb-8 md:mb-10">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-blue-100 shadow-sm">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-2">
                      {lng === 'vi' ? 'Tóm tắt nội dung' : 'Summary'}
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                      {postData.excerpt}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-4 sm:p-6 md:p-8 lg:p-12">
              {postData.blocks ? (
                renderContentBlocks(postData.blocks)
              ) : (
                <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {lng === 'vi' 
                      ? 'Nội dung bài viết đang được cập nhật.'
                      : 'Article content is being updated.'
                    }
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 sm:mt-12 flex justify-center px-4">
            <Link 
              href={`/${lng}/news`}
              className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              {lng === 'vi' ? 'Quay lại tin tức' : 'Back to news'}
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {showLightbox && lightboxImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-w-7xl max-h-full">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
              aria-label={lng === 'vi' ? 'Đóng' : 'Close'}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Image */}
            <div 
              className="relative max-w-full max-h-[90vh] bg-white rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                width={lightboxImage.width || 1200}
                height={lightboxImage.height || 800}
                className="w-auto h-auto max-w-full max-h-[90vh] object-contain"
                quality={100}
                priority
              />
              
              {/* Caption */}
              {lightboxImage.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white p-4">
                  <p className="text-sm sm:text-base font-medium">{lightboxImage.caption}</p>
                </div>
              )}
            </div>
            
            {/* Navigation hint */}
            <div className="absolute -bottom-12 left-0 right-0 text-center">
              <p className="text-white/70 text-sm">
                {lng === 'vi' ? 'Nhấn ESC hoặc click bên ngoài để đóng' : 'Press ESC or click outside to close'}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
    </>
  )
}
