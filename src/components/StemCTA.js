'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function StemCTA() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  return (
    <section className="py-16 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-500 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-yellow-400/20 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-pink-400/30 rounded-full animate-ping"></div>
      </div>
      
      <div className="relative container mx-auto px-4 text-center text-white">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          {lng === 'vi' ? 'ĐĂNG KÝ CÁC ĐỘI THI NGAY!' : 'REGISTER YOUR TEAMS NOW!'}
        </h2>
        <p className="text-xl lg:text-2xl text-blue-100 mb-6 max-w-3xl mx-auto">
          {lng === 'vi'
            ? 'Đăng ký các đội thi tham dự Cuộc thi HNUE Olympic STEM 2025 do Trường Đại học Sư phạm Hà Nội tổ chức.'
            : 'Register teams for HNUE Olympic STEM 2025 competition organized by Hanoi National University of Education.'
          }
        </p>
        
        {/* Deadline Alert */}
        <div className="bg-yellow-400/20 border-2 border-yellow-400 rounded-2xl p-4 mb-8 max-w-lg mx-auto">
          <div className="flex items-center justify-center space-x-2 text-yellow-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-bold text-lg">
              {lng === 'vi' 
                ? '⏰ Hạn cuối: 24h00 ngày 30/9/2025'
                : '⏰ Deadline: 24:00 September 30, 2025'
              }
            </span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSd4NFvrbk1MGEHqEYMBuyxs211qV4fT7y51grsR3ytH0w0acA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 bg-white text-purple-600 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
          >
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            {lng === 'vi' ? 'ĐĂNG KÝ NGAY' : 'REGISTER NOW'}
          </a>
          <Link 
            href={`/${lng}/contact`}
            className="inline-flex items-center justify-center px-10 py-5 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300 text-lg"
          >
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {lng === 'vi' ? 'TƯ VẤN HỖ TRỢ' : 'GET SUPPORT'}
          </Link>
        </div>
      </div>
    </section>
  )
}
