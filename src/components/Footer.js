'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Footer() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]
  const [translations, setTranslations] = useState({})
  const [isLoading, setIsLoading] = useState(true)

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
      <footer className="bg-[#082045]">
        <div className="animate-pulse h-48"></div>
      </footer>
    )
  }

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
      {/* Modern geometric background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-white/90 border border-gray-200 shadow-lg overflow-hidden">
                <Image
                  src="/vi/images/logo_new4.png"
                  alt="HNUE Olympic STEM Logo"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-base text-gray-300 font-semibold leading-tight">
                  {lng === 'vi' ? 'Trường Đại học Sư phạm Hà Nội' : 'Ha Noi National University of Education'}
                </p>
                <h3 className="text-lg font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent leading-tight">
                  Cuộc thi HNUE OLYMPIC STEM
                </h3>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-md">
              {lng === 'vi'
                ? 'Đăng ký các đội thi tham dự Cuộc thi HNUE Olympic STEM 2025 do Trường Đại học Sư phạm Hà Nội tổ chức. Thời hạn: Đăng ký trước 24h00 ngày 30/9/2025.'
                : 'Register teams for HNUE Olympic STEM 2025 competition organized by Hanoi National University of Education. Deadline: Register before 24:00 on September 30, 2025.'
              }
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {[
                { href: "https://facebook.com/hnuestem2025", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { href: "https://youtube.com/hnuestem2025", icon: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
              ].map((social, index) => (
                <a key={index} href={social.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm">
                  <svg className="w-5 h-5 text-gray-300 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
              <a href="mailto:STEM@hnue.edu.vn"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm">
                <svg className="w-5 h-5 text-gray-300 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              {lng === 'vi' ? 'Menu' : 'Menu'}
            </h4>
            <ul className="space-y-3">
              {[
                { href: `/${lng}/about`, label: lng === 'vi' ? 'Giới thiệu' : 'About' },
                { href: `/${lng}/sample-tests`, label: lng === 'vi' ? 'Đề minh họa' : 'Sample Tests' },
                { href: `/${lng}/contact`, label: lng === 'vi' ? 'Liên hệ' : 'Contact' },
              ].map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group">
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-200"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              {lng === 'vi' ? 'Liên hệ' : 'Contact'}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                  <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    136 Xuân Thủy, Cầu Giấy<br />
                    Hà Nội, Việt Nam
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-300">
                  {lng === 'vi'
                    ? 'Phạm Thanh Thủy: 090.422.2386'
                    : 'Pham Thanh Thuy: 090.422.2386'
                  }
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                  <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-300">
                  {lng === 'vi'
                    ? 'Vương Tô Thùy Linh: 098.928.5716'
                    : 'Vuong To Thuy Linh: 098.928.5716'
                  }
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-300">STEM@hnue.edu.vn</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                  <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                  </svg>
                </div>
                <a href="https://zalo.me/g/enqnfn671" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Zalo
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Partners Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <h4 className="text-lg font-semibold mb-6 text-white text-center">
            {lng === 'vi' ? 'Được tổ chức bởi' : 'Organized by'}
          </h4>
          <div className="flex justify-center items-center space-x-8">
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-xl bg-white/90 flex items-center justify-center overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-110">
                <img
                  src="/vi/images/logoHNUE.png"
                  alt="HNUE Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <span className="text-xs text-gray-300 mt-2 text-center leading-tight">
                {lng === 'vi' ? 'Trường ĐH Sư phạm Hà Nội' : 'Hanoi National University of Education'}
              </span>
            </div>

          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <p className="text-gray-400 text-sm">
                © 2025 HNUE OLYMPIC STEM. {lng === 'vi' ? 'Tất cả quyền được bảo lưu.' : 'All rights reserved.'}
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <Link href={`/${lng === 'vi' ? 'en' : 'vi'}`}
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span>{lng === 'vi' ? 'English' : 'Tiếng Việt'}</span>
              </Link>
              <div className="text-gray-500 text-sm">
                <a href="https://itc.hnue.edu.vn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
                  {lng === 'vi' ? 'Được phát triển với' : 'Built with'} {lng === 'vi' ? 'bởi TT.CNTT' : 'by TT.CNTT'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
