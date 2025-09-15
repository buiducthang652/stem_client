'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function AnnouncementPageClient({ lng }) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(true)

  // Add this to your component to share with layout
  useEffect(() => {
    // Dispatch custom event to notify layout about current page
    const event = new CustomEvent('navigationStateChange', {
      detail: { currentPath: pathname }
    })
    window.dispatchEvent(event)
  }, [pathname])

  useEffect(() => {
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-4 w-80 bg-gray-200 rounded mb-4"></div>
            <div className="h-8 w-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Animated background elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/20 rounded-full animate-ping"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-400/10 rounded-full animate-pulse transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Announcement Badge */}
            <div className="inline-flex items-center mb-8">
              <div className="flex items-center bg-yellow-400 text-black px-6 py-3 rounded-full shadow-lg">
                <svg className="w-5 h-5 mr-2 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
                <span className="font-bold text-sm uppercase tracking-wide">
                  {lng === 'vi' ? 'THÔNG BÁO QUAN TRỌNG' : 'IMPORTANT ANNOUNCEMENT'}
                </span>
              </div>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              {lng === 'vi'
                ? 'Đề Thi Minh Họa STEM 2025'
                : 'STEM Sample Tests 2025'
              }
            </h1>

            <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed mb-8">
              {lng === 'vi'
                ? 'Thông báo chính thức về việc công bố đề thi minh họa cho Cuộc thi HNUE Olympic STEM 2025'
                : 'Official announcement about the release of sample tests for HNUE Olympic STEM 2025 Competition'
              }
            </p>

            {/* Main Announcement Box */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 mb-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-yellow-400 font-bold text-2xl uppercase tracking-wide">
                  {lng === 'vi' ? 'NGÀY CÔNG BỐ' : 'RELEASE DATE'}
                </span>
              </div>
              
              <div className="text-center mb-6">
                <div className="text-5xl lg:text-6xl font-bold text-white mb-4">
                  20/9/2025
                </div>
                <p className="text-xl text-blue-100">
                  {lng === 'vi'
                    ? 'Đề thi minh họa sẽ được công bố chính thức'
                    : 'Sample tests will be officially released'
                  }
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold mb-2">3</div>
                  <div className="text-blue-100 text-sm">
                    {lng === 'vi' ? 'Cấp học' : 'Education Levels'}
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold mb-2">4</div>
                  <div className="text-blue-100 text-sm">
                    {lng === 'vi' ? 'Lĩnh vực STEM' : 'STEM Fields'}
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold mb-2">80</div>
                  <div className="text-blue-100 text-sm">
                    {lng === 'vi' ? 'Câu hỏi mẫu' : 'Sample Questions'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* What to Expect */}
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {lng === 'vi' ? 'Những gì sẽ có trong đề minh họa' : 'What to Expect in Sample Tests'}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {/* Primary Level */}
              <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🌱</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {lng === 'vi' ? 'Tiểu học' : 'Primary School'}
                  </h3>
                  <p className="text-green-600 font-semibold">
                    {lng === 'vi' ? 'Lớp 1-5' : 'Grades 1-5'}
                  </p>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    {lng === 'vi' ? 'Câu hỏi tư duy logic cơ bản' : 'Basic logical thinking questions'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    {lng === 'vi' ? 'Khám phá khoa học đơn giản' : 'Simple scientific exploration'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    {lng === 'vi' ? 'Toán học thực tế' : 'Practical mathematics'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    {lng === 'vi' ? 'Thời gian: 30 phút' : 'Duration: 30 minutes'}
                  </li>
                </ul>
              </div>

              {/* Secondary Level */}
              <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {lng === 'vi' ? 'THCS' : 'Secondary School'}
                  </h3>
                  <p className="text-blue-600 font-semibold">
                    {lng === 'vi' ? 'Lớp 6-9' : 'Grades 6-9'}
                  </p>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {lng === 'vi' ? 'Giải quyết vấn đề phức tạp' : 'Complex problem solving'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {lng === 'vi' ? 'Tư duy khoa học nâng cao' : 'Advanced scientific thinking'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {lng === 'vi' ? 'Ứng dụng công nghệ' : 'Technology applications'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {lng === 'vi' ? 'Thời gian: 45 phút' : 'Duration: 45 minutes'}
                  </li>
                </ul>
              </div>

              {/* High School Level */}
              <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🚀</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {lng === 'vi' ? 'THPT' : 'High School'}
                  </h3>
                  <p className="text-purple-600 font-semibold">
                    {lng === 'vi' ? 'Lớp 10-12' : 'Grades 10-12'}
                  </p>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    {lng === 'vi' ? 'Nghiên cứu khoa học' : 'Scientific research'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    {lng === 'vi' ? 'Ứng dụng STEM thực tế' : 'Real-world STEM applications'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    {lng === 'vi' ? 'Tư duy phản biện' : 'Critical thinking'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    {lng === 'vi' ? 'Thời gian: 60 phút' : 'Duration: 60 minutes'}
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-6">
                {lng === 'vi' ? 'Đón chờ ngày 20/9/2025' : 'Mark Your Calendar - September 20, 2025'}
              </h3>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                {lng === 'vi'
                  ? 'Đề thi minh họa sẽ được công bố chính thức và có thể truy cập miễn phí cho tất cả học sinh'
                  : 'Sample tests will be officially released and freely accessible to all students'
                }
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${lng}/sample-tests`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-700 font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {lng === 'vi' ? 'XEM CHI TIẾT' : 'VIEW DETAILS'}
                </Link>
                
                <Link
                  href={`/${lng}/about`}
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white hover:bg-white hover:text-purple-700 font-bold rounded-full transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {lng === 'vi' ? 'THÔNG TIN CUỘC THI' : 'COMPETITION INFO'}
                </Link>
              </div>

              {/* Countdown Timer Placeholder */}
              <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto">
                <p className="text-blue-100 mb-2">
                  {lng === 'vi' ? 'Còn lại:' : 'Time remaining:'}
                </p>
                <div className="text-2xl font-bold" id="countdown">
                  13 {lng === 'vi' ? 'ngày' : 'days'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
