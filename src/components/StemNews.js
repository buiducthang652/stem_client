'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

export default function StemNews() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const newsItems = [
    {
      category: lng === 'vi' ? 'Cuộc thi' : 'Competition',
      title: lng === 'vi' ? 'STEM Challenge 2025 - Cuộc thi sáng tạo công nghệ' : 'STEM Challenge 2025 - Technology Innovation Competition',
      excerpt: lng === 'vi' ? 'Đăng ký tham gia cuộc thi sáng tạo công nghệ dành cho học sinh từ lớp 6-12...' : 'Register for the technology innovation competition for students grades 6-12...',
      date: '2025-08-25',
      image: '/vi/images/new.webp',
      color: 'from-blue-500 to-purple-600'
    },
    {
      category: lng === 'vi' ? 'Khóa học' : 'Course',
      title: lng === 'vi' ? 'Lập trình Python cho người mới bắt đầu' : 'Python Programming for Beginners',
      excerpt: lng === 'vi' ? 'Khóa học cơ bản về lập trình Python với các dự án thực tế thú vị...' : 'Basic Python programming course with interesting real-world projects...',
      date: '2025-08-20',
      image: '/vi/images/logo.jpg',
      color: 'from-green-500 to-teal-600'
    },
    {
      category: lng === 'vi' ? 'Sự kiện' : 'Event',
      title: lng === 'vi' ? 'Ngày hội STEM - Khám phá khoa học' : 'STEM Fair - Discover Science',
      excerpt: lng === 'vi' ? 'Tham gia ngày hội STEM với các hoạt động thí nghiệm và trình diễn...' : 'Join the STEM fair with experiment activities and demonstrations...',
      date: '2025-08-15',
      image: '/vi/images/hero-banner.webp',
      color: 'from-orange-500 to-red-600'
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            {lng === 'vi' ? 'TIN TỨC & CẬP NHẬT' : 'NEWS & UPDATES'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((news, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute top-4 left-4 px-3 py-1 bg-gradient-to-r ${news.color} text-white text-xs font-semibold rounded-full`}>
                  {news.category}
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">{news.date}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {news.excerpt}
                </p>
                <Link 
                  href={`/${lng}/sample-tests`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm group-hover:translate-x-1 transition-transform duration-300"
                >
                  {lng === 'vi' ? 'Đọc thêm' : 'Read more'}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href={`/${lng}/sample-tests`}
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {lng === 'vi' ? 'XEM TẤT CẢ ĐỀ MINH HỌA' : 'VIEW ALL SAMPLE TESTS'}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
