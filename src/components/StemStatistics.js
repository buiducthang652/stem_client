'use client'

import { usePathname } from 'next/navigation'

export default function StemStatistics() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 sm:mb-8">
            {lng === 'vi' ? 'CÁC VÒNG THI HNUE OLYMPIC STEM' : 'HNUE OLYMPIC STEM ROUNDS'}
          </h2>
          <div className="w-20 sm:w-24 lg:w-32 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-6 sm:mb-8"></div>
          <p className="text-base sm:text-xl lg:text-2xl text-gray-600 max-w-5xl mx-auto leading-relaxed px-4 sm:px-0">
            {lng === 'vi'
              ? 'HNUE OLYMPIC STEM 2025 đã thu hút sự quan tâm từ hàng ngàn học sinh trên toàn quốc, tạo sân chơi bổ ích cho các tài năng trẻ trong lĩnh vực STEM.'
              : 'HNUE OLYMPIC STEM 2025 has attracted attention from thousands of students nationwide, creating a beneficial playground for young talents in STEM fields.'
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          <div className="text-center group transform hover:scale-105 transition-all duration-300">
            <div className="mx-auto mb-6 sm:mb-8">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center group-hover:shadow-2xl transition-all duration-300 shadow-xl mx-auto">
                <svg className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-600 mb-2 sm:mb-3">5,000+</h3>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium px-2 sm:px-0">
              {lng === 'vi' ? 'Thí sinh đăng ký' : 'Registered participants'}
            </p>
          </div>
          
          <div className="text-center group transform hover:scale-105 transition-all duration-300">
            <div className="mx-auto mb-6 sm:mb-8">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center group-hover:shadow-2xl transition-all duration-300 shadow-xl mx-auto">
                <svg className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mb-2 sm:mb-3">34</h3>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium px-2 sm:px-0">
              {lng === 'vi' ? 'Tỉnh thành tham gia' : 'Participating provinces'}
            </p>
          </div>
          
          <div className="text-center group transform hover:scale-105 transition-all duration-300">
            <div className="mx-auto mb-6 sm:mb-8">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center group-hover:shadow-2xl transition-all duration-300 shadow-xl mx-auto">
                <svg className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-600 mb-2 sm:mb-3">4</h3>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium px-2 sm:px-0">
              {lng === 'vi' ? 'Môn thi STEM' : 'STEM subjects'}
            </p>
          </div>
          
          <div className="text-center group">
            <div className="relative mx-auto mb-4 sm:mb-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center group-hover:shadow-2xl transition-all duration-300 shadow-xl mx-auto">
                <svg className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-600 mb-2 sm:mb-3">200</h3>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium px-2 sm:px-0">
              {lng === 'vi' ? 'Giải thưởng' : 'Prizes awarded'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
