'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { postsService } from '@/services/strapi.service'
import Link from 'next/link'
import Image from 'next/image'

export default function NewsListClient({ lng, category = null }) {
  const pathname = usePathname()
  const [translations, setTranslations] = useState({})
  const [postsData, setPostsData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(12)

  // Add this to your component to share with layout
  useEffect(() => {
    // Dispatch custom event to notify layout about current page
    const event = new CustomEvent('navigationStateChange', {
      detail: { currentPath: pathname }
    })
    window.dispatchEvent(event)
  }, [pathname])

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true)
        setHasError(false)

        // Load translations
        const translationResponse = await import(`@/../../public/locales/${lng}/common.json`)
        setTranslations(translationResponse.default || {})

        // Load Strapi posts data
        console.log('Loading Posts data from Strapi...')
        let strapiData = await postsService.getPostsWithFallback(lng, page, pageSize)
        console.log('Strapi Posts Data:', strapiData)

        // If English page has no data, fallback to Vietnamese
        if (lng === 'en' && (!strapiData || !strapiData.data || strapiData.data.length === 0)) {
          console.log('English posts not found, falling back to Vietnamese...')
          strapiData = await postsService.getPostsWithFallback('vi', page, pageSize)
          console.log('Vietnamese fallback data:', strapiData)
        }

        if (strapiData && strapiData.data) {
          // Filter by category if specified
          let filteredData = strapiData.data
          if (category) {
            filteredData = strapiData.data.filter(post => post.type === category)
          }
          
          setPostsData({
            ...strapiData,
            data: filteredData
          })
        } else {
          setHasError(true)
          setPostsData(null)
        }

      } catch (error) {
        console.error('Error loading data:', error)
        
        // If error and it's English page, try Vietnamese as fallback
        if (lng === 'en') {
          try {
            console.log('Error on English page, trying Vietnamese fallback...')
            const viData = await postsService.getPostsWithFallback('vi', page, pageSize)
            if (viData && viData.data) {
              let filteredData = viData.data
              if (category) {
                filteredData = viData.data.filter(post => post.type === category)
              }
              
              setPostsData({
                ...viData,
                data: filteredData
              })
              setHasError(false)
            } else {
              setHasError(true)
              setPostsData(null)
            }
          } catch (viError) {
            console.error('Vietnamese fallback also failed:', viError)
            setHasError(true)
            setPostsData(null)
          }
        } else {
          setHasError(true)
          setPostsData(null)
        }
        setTranslations({})
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [lng, page, pageSize, category])

  const t = (key) => {
    if (!translations) return key
    const keys = key.split('.')
    let value = translations
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  // Helper function to render rich text content
  const renderRichText = (content) => {
    if (!content || !Array.isArray(content)) return '';
    
    return content.map((block, index) => {
      if (block.type === 'paragraph' && block.children) {
        return block.children.map((child, childIndex) => child.text || '').join('');
      }
      return '';
    }).filter(text => text.trim() !== '').join(' ');
  };

  // Helper function to get excerpt from blocks
  const getExcerpt = (post) => {
    if (post.excerpt) return post.excerpt;
    
    if (post.blocks && Array.isArray(post.blocks)) {
      const richTextBlock = post.blocks.find(block => block.__component === 'shared.rich-text');
      if (richTextBlock && richTextBlock.body) {
        const text = renderRichText(richTextBlock.body);
        return text.length > 150 ? text.substring(0, 150) + '...' : text;
      }
    }
    
    return 'Xem thêm...';
  };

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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-100 h-48 rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  // If there's an error or no data, show error message
  if (hasError || !postsData?.data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-500">
              {lng === 'vi' ? 'Không thể tải dữ liệu tin tức' : 'Unable to load news data'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="py-8 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-8 sm:mb-12">
          <div className="">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {category ? categoryTitles[category] : (lng === 'vi' ? 'TIN TỨC MỚI NHẤT' : 'LATEST NEWS')}
            </h1>
          </div>
        </div>

        {/* News List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {postsData.data.map((item) => (
            <article 
              key={item.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border group hover:-translate-y-1"
            >
              <Link href={`/${lng}/news/detail/${item.documentId}`} className="block">
                {/* Image */}
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image
                    src={buildImageUrl(item.coverImage?.url)}
                    alt={item.title || 'News image'}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    quality={80}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <div className="mb-auto">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                      {item.title || 'Untitled'}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2 leading-relaxed">
                      {getExcerpt(item)}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <time className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                      {new Date(item.publishedAt || item.updatedAt || item.createdAt).toLocaleDateString(lng === 'vi' ? 'vi-VN' : 'en-US', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </time>
                    <div className="text-blue-600 group-hover:text-purple-600 transition-colors duration-300 transform group-hover:translate-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {postsData.data.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {lng === 'vi' ? 'Chưa có tin tức nào' : 'No news available'}
            </p>
          </div>
        )}

        {/* Pagination */}
        {postsData.meta && postsData.meta.pagination && postsData.meta.pagination.pageCount > 1 && (
          <div className="mt-8 sm:mt-12 flex justify-center px-4">
            <div className="bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-2 shadow-lg border border-gray-100 inline-flex flex-wrap justify-center gap-1 sm:gap-2">
              {/* First Page */}
              {page > 1 && (
                <button
                  onClick={() => setPage(1)}
                  className="relative inline-flex items-center px-2 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
              )}
              
              {/* Previous Page */}
              {page > 1 && (
                <button
                  onClick={() => setPage(page - 1)}
                  className="relative inline-flex items-center px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                >
                  {page - 1}
                </button>
              )}
              
              {/* Current Page */}
              <button
                className="relative inline-flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transform scale-105 transition-all duration-300"
              >
                {page}
              </button>
              
              {/* Next Page */}
              {page < postsData.meta.pagination.pageCount && (
                <button
                  onClick={() => setPage(page + 1)}
                  className="relative inline-flex items-center px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                >
                  {page + 1}
                </button>
              )}
              
              {/* Show ellipsis and last few pages */}
              {page < postsData.meta.pagination.pageCount - 2 && (
                <>
                  {page < postsData.meta.pagination.pageCount - 3 && (
                    <span className="px-2 py-2 text-gray-500">...</span>
                  )}
                  <button
                    onClick={() => setPage(postsData.meta.pagination.pageCount)}
                    className="relative inline-flex items-center px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                  >
                    {postsData.meta.pagination.pageCount}
                  </button>
                </>
              )}
              
              {/* Last Page */}
              {page < postsData.meta.pagination.pageCount && (
                <button
                  onClick={() => setPage(postsData.meta.pagination.pageCount)}
                  className="relative inline-flex items-center px-2 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
