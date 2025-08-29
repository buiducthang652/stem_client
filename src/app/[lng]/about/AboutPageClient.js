'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function AboutPageClient({ lng }) {
  const pathname = usePathname()
  const [translations, setTranslations] = useState({})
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
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section với thông tin HNUE OLYMPIC STEM 2025 */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Animated background elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/20 rounded-full animate-ping"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-yellow-400 text-black px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wide">
                {lng === 'vi' ? 'Cuộc thi STEM 2025' : 'STEM Competition 2025'}
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              {lng === 'vi'
                ? 'HNUE OLYMPIC STEM 2025'
                : 'HNUE OLYMPIC STEM 2025'
              }
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed mb-6">
              {lng === 'vi'
                ? 'Đăng ký các đội thi tham dự Cuộc thi HNUE Olympic STEM 2025 do Trường Đại học Sư phạm Hà Nội tổ chức.'
                : 'Register teams for HNUE Olympic STEM 2025 competition organized by Hanoi National University of Education.'
              }
            </p>

            {/* Registration Deadline */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-yellow-400 font-bold text-lg uppercase tracking-wide">
                  {lng === 'vi' ? 'Thời hạn đăng ký' : 'Registration Deadline'}
                </span>
              </div>
              <p className="text-center text-white text-xl font-bold">
                {lng === 'vi'
                  ? 'Đăng ký trước 24h00 ngày 30/9/2025'
                  : 'Register before 24:00 on September 30, 2025'
                }
              </p>
              <p className="text-center text-blue-200 text-sm mt-2">
                {lng === 'vi'
                  ? 'Không nhận đăng ký sau thời hạn này'
                  : 'No registrations accepted after this deadline'
                }
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                {lng === 'vi' ? 'ĐĂNG KÝ ĐỘI THI NGAY' : 'REGISTER TEAM NOW'}
              </button>
              <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-white hover:bg-white hover:text-purple-700 font-bold rounded-full transition-all duration-300">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {lng === 'vi' ? 'TẢI THỂ LỆ CUỘC THI' : 'DOWNLOAD COMPETITION RULES'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About the Competition Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {lng === 'vi' ? 'VỀ CUỘC THI' : 'ABOUT THE COMPETITION'}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                {lng === 'vi'
                  ? 'Khám phá cuộc thi HNUE Olympic STEM HNUE 2025 - nơi các tài năng trẻ Việt Nam thể hiện khả năng sáng tạo trong các lĩnh vực STEM'
                  : 'Discover HNUE Olympic STEM 2025 - where young Vietnamese talents showcase their creativity in STEM fields'
                }
              </p>
            </div>

            {/* Main Description */}
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {lng === 'vi' ? 'Sứ Mệnh' : 'Mission'}
                    </h3>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {lng === 'vi'
                      ? 'Cuộc thi Olympic STEM HNUE là một hoạt động học thuật thường niên do Trường Đại học Sư phạm Hà Nội tổ chức, nhằm phát triển tư duy khoa học, kỹ năng công nghệ, năng lực giải quyết vấn đề và sáng tạo cho học sinh phổ thông. Cuộc thi góp phần thúc đẩy giáo dục STEM thông qua tổ chức cho học sinh tham gia giải quyết các vấn đề gắn với thực tiễn, khơi dậy tinh thần sáng tạo, ý thức bảo vệ môi trường và trách nhiệm công dân toàn cầu ở thế hệ trẻ. '
                      : 'HNUE Olympic STEM is an annual academic competition organized by Hanoi National University of Education, designed to develop scientific thinking, technological skills, problem-solving abilities, and creativity among high school students.'
                    }
                  </p>
                </div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">S</span>
                        </div>
                        <p className="font-semibold text-gray-900">
                          {lng === 'vi' ? 'Khoa học' : 'Science'}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">T</span>
                        </div>
                        <p className="font-semibold text-gray-900">
                          {lng === 'vi' ? 'Công nghệ' : 'Technology'}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">E</span>
                        </div>
                        <p className="font-semibold text-gray-900">
                          {lng === 'vi' ? 'Kỹ thuật' : 'Engineering'}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">M</span>
                        </div>
                        <p className="font-semibold text-gray-900">
                          {lng === 'vi' ? 'Toán học' : 'Mathematics'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Objectives Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {lng === 'vi' ? 'Đối tượng và phạm vi triển khai' : 'Target Audience and Scope'}
                </h4>
                <p className="text-gray-600 leading-relaxed text-justify">
                  -	Đối tượng: Học sinh Tiểu học, Trung học cơ sở, Trung học phổ thông.
                </p>
                <p className="text-gray-600 leading-relaxed text-justify">
                  -	Phạm vi: Toàn quốc.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {lng === 'vi' ? 'Thời gian, địa điểm tổ chức' : 'Time and Venue'}
                </h4>
                <p className="text-gray-600 leading-relaxed text-justify">
                  -	Đăng ký: Từ 20/08/2025 đến 30/09/2025.
                </p>
                <p className="text-gray-600 leading-relaxed text-justify">
                  - Sơ loại (Trực tuyến): 19/10/2025.
                </p>
                <p className="text-gray-600 leading-relaxed text-justify">
                  - Bán kết và Chung kết (Trực tiếp): 06-07/12/2025 tại Trường Đại học Sư phạm Hà Nội.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
