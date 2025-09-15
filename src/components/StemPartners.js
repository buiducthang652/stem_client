'use client'

import { usePathname } from 'next/navigation'
import { useHome } from '@/hooks/useHome'

const buildImageUrl = (url) => {
  if (!url) return '/images/placeholder.jpg'
  if (url.startsWith('http')) return url
  return `https://stem.hnue.edu.vn/v2${url}`
}

export default function StemPartners() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]
  const { homeData, isLoading, error } = useHome(lng)

  // Convert API data to our format
  const participatingSchools = homeData?.data?.schools
    ?.filter(school => school.title && school.logo) // Filter out schools without title or logo
    ?.map(school => ({
      id: school.id,
      name: school.title,
      logo: buildImageUrl(school.logo.url),
      type: lng === 'vi' ? 'Trường học tham gia' : 'Participating School'
    })) || [
    // {
    //   id: 'thcs_thpt_ntt',
    //   name: lng === 'vi' ? 'THCS THPT NTT' : 'NTT Secondary & High School',
    //   logo: '/vi/images/thcs_thpt_ntt.png',
    //   type: lng === 'vi' ? 'THCS & THPT' : 'Secondary & High School'
    // },
    // {
    //   id: 'thpt_chuyen',
    //   name: lng === 'vi' ? 'THPT Chuyên' : 'Specialized High School',
    //   logo: '/vi/images/thpt_chuyen.png',
    //   type: lng === 'vi' ? 'THPT Chuyên' : 'Specialized High School'
    // },
    // {
    //   id: 'chi_thanh',
    //   name: lng === 'vi' ? 'Trung tâm Đào tạo – Giáo dục Chí Thành' : 'Chi Thanh Training & Education Center',
    //   logo: '/vi/images/chi_thanh.png',
    //   type: lng === 'vi' ? 'Trung tâm đào tạo' : 'Training Center'
    // },
    // {
    //   id: 'chuyenndc',
    //   name: lng === 'vi' ? 'Trường THPT Chuyên Ngoại Ngữ' : 'Specialized High School of Foreign Languages',
    //   logo: '/vi/images/chuyenndc.png',
    //   type: lng === 'vi' ? 'THPT Chuyên' : 'Specialized High School'
    // },
    // Dễ dàng thêm trường mới ở đây:
    // {
    //   id: 'truong_moi',
    //   name: lng === 'vi' ? 'Tên trường mới' : 'New School Name',
    //   logo: '/vi/images/truong_moi.png',
    //   type: lng === 'vi' ? 'Loại trường' : 'School Type'
    // }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-indigo-100 rounded-full opacity-20 blur-2xl"></div>
      </div>

      <div className="relative container mx-auto px-4">
        {/* Participating Schools */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {lng === 'vi' ? 'TRƯỜNG HỌC THAM GIA' : 'PARTICIPATING SCHOOLS'}
          </h3>
          <p className="text-sm text-gray-500 italic">
            {lng === 'vi' ? '(Thường xuyên cập nhật)' : '(Regularly updated)'}
          </p>
        </div>
        
        {/* Schools Grid - Responsive và scalable */}
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8">
            {/* Hiển thị các trường thật */}
            {participatingSchools.map((school) => (
              <div 
                key={school.id}
                className="group flex flex-col items-center p-3 sm:p-4 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105 w-32 sm:w-36 md:w-40 lg:w-44"
              >
                {/* Logo Container */}
                  <div className="w-16 h-14 sm:w-20 sm:h-16 md:w-24 md:h-20 mb-2 sm:mb-3 flex items-center justify-center overflow-hidden">
                  <img 
                    src={school.logo}
                    alt={school.name}
                    className="w-full h-full object-contain"
                  />
                  </div>                {/* School Info */}
                <div className="text-center">
                  <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1 leading-tight">
                    {school.name}
                  </h4>
                  {/* <p className="text-xs text-gray-500">
                    {school.type}
                  </p> */}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-8">
        </div>
      </div>
    </section>
  )
}
