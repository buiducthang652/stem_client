'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function StemHero() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  return (
    <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/20 rounded-full animate-ping"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-400/10 rounded-full animate-spin"></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-6 py-10 lg:py-20">
        <div className="text-center max-w-5xl mx-auto">
          {/* University Logo Section */}
          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-xl bg-white/90 flex items-center justify-center overflow-hidden shadow-lg">
                <img
                  src="/vi/images/logo_new4.png"
                  alt="STEM Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-xl bg-white/90 flex items-center justify-center overflow-hidden shadow-lg">
                <img
                  src="/vi/images/logoHNUE.png"
                  alt="HNUE Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>
          </div>

          {/* Competition Badge */}
          <div className="mb-8 mx-1">
            <span className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wide shadow-lg">
              🏆 HNUE OLYMPIC STEM 2025
            </span>
          </div>

          {/* Theme */}
          <div className="mb-6 mx-1">
            <span className="bg-green-500 text-white px-6 py-2 rounded-full font-semibold text-base shadow-lg">
              {lng === 'vi' 
                ? 'Shaping a Green Future - Kiến tạo tương lai xanh'
                : 'Shaping a Green Future'
              }
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            {lng === 'vi' 
              ? 'CUỘC THI HNUE OLYMPIC STEM'
              : 'STEM OLYMPIC COMPETITION'
            }
          </h1>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Cuộc thi HNUE Olympic STEM 2025 dành cho học sinh Tiểu học, THCS, THPT trên toàn quốc, tổ chức bởi Trường Đại học Sư phạm Hà Nội'
              : 'HNUE Olympic STEM 2025 competition for primary, secondary and high school students nationwide, organized by Hanoi National University of Education'
            }
          </p>
          
          {/* Registration Deadline */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8 inline-block">
            <div className="flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-yellow-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-white font-semibold text-lg">
                {lng === 'vi' ? 'Hạn chót đăng ký' : 'Registration Deadline'}
              </span>
            </div>
            <p className="text-yellow-300 text-xl font-bold">
              {lng === 'vi' 
                ? '24:00 ngày 30/9/2025'
                : '24:00 on September 30, 2025'
              }
            </p>
          </div>

          {/* Action Button */}
          <div className="mb-12">
            <a 
              href="https://STEM.hnue.edu.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-bold text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 hover:bg-yellow-50"
            >
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              {lng === 'vi' ? 'ĐĂNG KÝ NGAY' : 'REGISTER NOW'}
            </a>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Cấp học' : 'Education Levels'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Vòng thi' : 'Rounds'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">Free</div>
              <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Vòng sơ loại' : 'Preliminary Round'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">34</div>
              <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Tỉnh/TP' : 'Provinces'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
