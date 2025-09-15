'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href) => {
    if (href === `/${lng}`) {
      return pathname === `/${lng}`
    }
    return pathname.startsWith(href) && href !== `/${lng}`
  }

  const menuItems = [
    {
      title: lng === 'vi' ? 'TRANG CHỦ' : 'HOME',
      href: `/${lng}`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      title: lng === 'vi' ? 'GIỚI THIỆU' : 'ABOUT',
      href: `/${lng}/about`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: lng === 'vi' ? 'TIN TỨC' : 'NEWS',
      href: `/${lng}/news`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      ),
      submenu: [
        {
          title: lng === 'vi' ? 'Tất cả tin tức' : 'All News',
          href: `/${lng}/news`,
          description: lng === 'vi' ? 'Xem tất cả tin tức mới nhất' : 'View all latest news'
        },
        {
          title: lng === 'vi' ? 'Bài viết' : 'Articles',
          href: `/${lng}/news/article`,
          description: lng === 'vi' ? 'Các bài viết tin tức' : 'News articles'
        },
        {
          title: lng === 'vi' ? 'Hình ảnh' : 'Gallery',
          href: `/${lng}/news/gallery`,
          description: lng === 'vi' ? 'Thư viện hình ảnh' : 'Image gallery'
        }
      ]
    },
    {
      title: lng === 'vi' ? 'ĐỀ MINH HỌA' : 'SAMPLE TESTS',
      href: `/${lng}/sample-tests`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: lng === 'vi' ? 'LIÊN HỆ' : 'CONTACT',
      href: `/${lng}/contact`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200'
          : 'bg-white/80 backdrop-blur-sm'}
      `}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section - Tối ưu cho mobile */}
          <div className="flex items-center justify-between w-full 2xl:w-auto">
            <Link
              href={`/${lng}`}
              className="flex items-center space-x-2 lg:space-x-3 group"
            >
              {/* Logo HNUE - Ẩn trên mobile nhỏ nhất, hiển thị từ 640px trở lên */}
              <div className="hidden sm:flex w-14 h-14 lg:w-16 lg:h-16 rounded-xl items-center justify-center transition-all duration-300 overflow-hidden">
                <Image
                  src="/vi/images/logoHNUE.png"
                  alt="HNUE Olympic STEM Logo"
                  width={50}
                  height={50}
                  className="w-full h-full object-contain p-1"
                  priority
                />
              </div>
              {/* Text - Ẩn trên mobile nhỏ */}
              <div className="hidden md:block">
                <div className="flex flex-col">
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 font-semibold leading-tight">
                    {lng === 'vi' ? 'Trường Đại học Sư phạm Hà Nội' : 'Ha Noi National University of Education'}
                  </p>
                  <h1 className="text-sm sm:text-base lg:text-lg font-bold bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                    {lng === 'vi' ? 'Cuộc thi HNUE OLYMPIC STEM' : 'HNUE OLYMPIC STEM Competition'}
                  </h1>
                </div>
              </div>
              
              {/* Logo STEM - Hiển thị ở bên trái trên tất cả màn hình */}
              <div className="w-20 h-20 rounded-xl flex items-center justify-center transition-all duration-300 overflow-hidden">
                <Image
                  src="/vi/images/logo_new4.png"
                  alt="HNUE Olympic STEM Logo"
                  width={80}
                  height={80}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Bỏ logo giữa - không cần nữa */}

          {/* Desktop Menu - Chỉ hiển thị khi có đủ không gian */}
          <nav className="hidden 2xl:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <div key={index} className="relative group">
                <Link
                  href={item.href}
                  className={`
                    flex items-center px-4 py-2.5 text-sm font-semibold rounded-full
                    transition-all duration-300 group/item relative overflow-hidden
                    ${isActive(item.href)
                      ? 'bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-blue-50 hover:text-teal-700'}
                  `}
                >
                  <span className={`
                    ${isActive(item.href) ? '' : 'group-hover/item:scale-110'}
                    transition-transform duration-200 mr-1.5
                  `}>
                    {item.icon}
                  </span>
                  <span className="relative z-10 whitespace-nowrap">{item.title}</span>
                  {item.submenu && (
                    <svg
                      className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:rotate-180 duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}

                  {/* Hover effect background */}
                  {!isActive(item.href) && (
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-600 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded-full"></div>
                  )}
                </Link>

                {/* Submenu */}
                {item.submenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top scale-95 group-hover:scale-100 overflow-hidden">
                    <div className="py-3">
                      {item.submenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-blue-50 hover:text-teal-700 transition-all duration-200"
                        >
                          <span className="text-lg mr-3">{subItem.icon}</span>
                          <span className="font-medium">{subItem.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* CTA Button */}
            <a
              href="https://STEM.hnue.edu.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-sm rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap"
            >
              {lng === 'vi' ? 'ĐĂNG KÝ' : 'REGISTER'}
            </a>

            {/* Language Switcher */}
            <div className="ml-1">
              <LanguageSwitcher lng={lng} />
            </div>
          </nav>

          {/* Mobile Menu Button - Hiển thị sớm hơn để tránh vỡ layout */}
          <div className="2xl:hidden flex items-center space-x-2">
            {/* Mobile Language Switcher */}
            <div className="scale-75">
              <LanguageSwitcher lng={lng} />
            </div>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 sm:p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all duration-200"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu - Hiển thị khi không phải desktop lớn */}
        <div className={`
          2xl:hidden fixed inset-0 z-50 bg-white transform transition-transform duration-300
          ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          <div className="container mx-auto px-4 py-6 bg-white">
            {/* Mobile Header */}
            <div className="flex items-center justify-between mb-8">
              <Link
                href={`/${lng}`}
                className="flex items-center space-x-3"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden">
                  <Image
                    src="/vi/images/logo_stemhnue.png"
                    alt="HNUE Olympic STEM Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold leading-tight">
                    {lng === 'vi' ? 'Trường Đại học Sư phạm Hà Nội' : 'Ha Noi National University of Education'}
                  </p>
                  <h1 className="text-base font-bold bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                    HNUE OLYMPIC STEM
                  </h1>
                </div>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              {menuItems.map((item, index) => (
                <div key={index}>
                  <Link
                    href={item.href}
                    className={`
                      flex items-center px-4 py-4 text-base font-semibold rounded-xl transition-all duration-200
                      ${isActive(item.href)
                        ? 'bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-50'}
                    `}
                    onClick={(e) => {
                      if (item.submenu) {
                        e.preventDefault()
                        setOpenSubmenu(openSubmenu === index ? null : index)
                      } else {
                        setIsMobileMenuOpen(false)
                      }
                    }}
                  >
                    <span className="mr-3">{item.icon}</span>
                    <span className="flex-1">{item.title}</span>
                    {item.submenu && (
                      <svg
                        className={`
                          w-5 h-5 transition-transform duration-200
                          ${openSubmenu === index ? 'rotate-180' : ''}
                        `}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* Mobile Submenu */}
                  {item.submenu && (
                    <div className={`
                      ml-4 mt-2 space-y-1 transition-all duration-200 overflow-hidden
                      ${openSubmenu === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                    `}>
                      {item.submenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          className="flex items-center py-3 px-4 text-sm rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span className="text-lg mr-3">{subItem.icon}</span>
                          <span>{subItem.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile CTA */}
              <div className="pt-4">
                <a
                  href="https://STEM.hnue.edu.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {lng === 'vi' ? 'ĐĂNG KÝ NGAY' : 'REGISTER NOW'}
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}