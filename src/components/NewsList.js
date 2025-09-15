'use client'

import { useEffect, useState } from 'react'
import { useNews } from '@/hooks/useNews'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { buildImageUrl, NEWS_MENU_CONFIG } from '../config/constants'

export default function NewsList({ category = null }) {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]
  const [translations, setTranslations] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const { news, pagination, loading } = useNews({
    locale: lng,
    pageSize: 12,
    page,
    ...(category && { category })
  })

  useEffect(() => {
    async function loadTranslations() {
      try {
        setIsLoading(true)
        const response = await import(`@/../../public/locales/${lng}/common.json`)
        setTranslations(response.default || {})
      } catch (error) {
        console.error('Error loading translations:', error)
        setTranslations({})
      } finally {
        setIsLoading(false)
      }
    }
    loadTranslations()
  }, [lng])

  const t = (key) => {
    if (!translations) return key
    const keys = key.split('.')
    let value = translations
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  const categoryTitles = {
    news: lng === 'vi' ? 'Tin tức' : 'News',
    images: lng === 'vi' ? 'Hình ảnh' : 'Images'
  }

  // Lọc các menu items - đơn giản hóa thành 2 category
  const filteredCategories = Object.entries(categoryTitles)

  if (loading || isLoading) {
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

  return (
    <section className="py-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
              📰 {lng === 'vi' ? 'Tin tức' : 'News'}
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {category ? categoryTitles[category] : (lng === 'vi' ? 'TIN TỨC MỚI NHẤT' : 'LATEST NEWS')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Cập nhật thông tin mới nhất về cuộc thi HNUE Olympic STEM 2025 và các hoạt động liên quan'
              : 'Stay updated with the latest information about HNUE Olympic STEM 2025 competition and related activities'
            }
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100 inline-flex gap-2 flex-wrap">
            <Link 
              href={`/${lng}/news`}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                !category 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transform scale-105' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              {lng === 'vi' ? 'Tất cả' : 'All'}
            </Link>
            {filteredCategories.map(([key, value]) => (
              <Link
                key={key}
                href={`/${lng}/news/${key}`}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  category === key 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transform scale-105' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {value}
              </Link>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {news.map((item) => (
            <article 
              key={item.id}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 overflow-hidden hover:-translate-y-2"
            >
              <Link href={`/${lng}/news/${item.documentId}`}>
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={buildImageUrl(item.thumbnail?.url)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    priority={item.id <= 4}
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    loading={item.id <= 4 ? "eager" : "lazy"}
                    quality={75}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
                      </svg>
                      {categoryTitles[item.category] || (lng === 'vi' ? 'Tin tức' : 'News')}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
                    {item.excerpt || item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <time className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                      {new Date(Math.max(new Date(item.ngay_dang || 0), new Date(item.updatedAt || 0), new Date(item.publishedAt || 0))).toLocaleDateString(lng === 'vi' ? 'vi-VN' : 'en-US', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </time>
                    <div className="text-blue-600 group-hover:text-purple-600 transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>        {/* Empty State */}
        {!loading && !isLoading && news.length === 0 && (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto bg-white rounded-3xl p-12 shadow-lg border border-gray-100">
              <div className="mb-8">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {lng === 'vi' ? 'Chưa có tin tức nào' : 'No news available'}
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {lng === 'vi' 
                  ? 'Tin tức về cuộc thi HNUE Olympic STEM 2025 sẽ được cập nhật sớm. Vui lòng theo dõi thường xuyên để không bỏ lỡ thông tin quan trọng.'
                  : 'News about HNUE Olympic STEM 2025 competition will be updated soon. Please check back regularly for important updates.'
                }
              </p>
              <div className="space-y-4">
                <Link 
                  href={`/${lng}`}
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  {lng === 'vi' ? 'Về trang chủ' : 'Back to home'}
                </Link>
                <div className="text-sm text-gray-500">
                  {lng === 'vi' ? 'Hoặc theo dõi tại:' : 'Or follow us at:'}
                  <br />
                  <a href="https://STEM.hnue.edu.vn" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-purple-600 hover:underline font-semibold">
                    STEM.hnue.edu.vn
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.pageCount > 1 && (
          <div className="mt-16 flex justify-center">
            <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100 inline-flex">
              {Array.from({ length: pagination.pageCount }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={`relative inline-flex items-center px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
                    page === i + 1
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transform scale-105'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
} 