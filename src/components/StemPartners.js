'use client'

import { usePathname } from 'next/navigation'

export default function StemPartners() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-indigo-100 rounded-full opacity-20 blur-2xl"></div>
      </div>

      <div className="relative container mx-auto px-4">
        {/* Section Header */}
        {/* <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {lng === 'vi' ? 'ĐƯỢC TỔ CHỨC BỞI' : 'ORGANIZED BY'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {lng === 'vi' 
              ? 'Cuộc thi HNUE Olympic STEM 2025 được tổ chức bởi Trường Đại học Sư phạm Hà Nội'
              : 'HNUE Olympic STEM 2025 is organized by Hanoi National University of Education'
            }
          </p>
        </div> */}

        {/* Main Organizer */}
        {/* <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center space-x-8 p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center overflow-hidden shadow-lg border border-blue-100 transition-transform duration-300 hover:scale-105">
                <img
                  src="/images/logo.png"
                  alt="HNUE Logo"
                  className="w-full h-full object-contain p-3"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-lg font-bold text-gray-800">
                  {lng === 'vi' ? 'Trường Đại học Sư phạm Hà Nội' : 'Hanoi National University of Education'}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {lng === 'vi' ? 'Đơn vị tổ chức chính' : 'Main Organizer'}
                </p>
              </div>
            </div>
            
            <div className="text-3xl text-blue-400 font-bold hidden sm:block">×</div>
            
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl bg-gradient-to-br from-teal-50 to-green-50 flex items-center justify-center overflow-hidden shadow-lg border border-teal-100 transition-transform duration-300 hover:scale-105">
                <img
                  src="/vi/images/logo_new4.png"
                  alt="STEM Program Logo"
                  className="w-full h-full object-contain p-3"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-lg font-bold text-gray-800">
                  {lng === 'vi' ? 'Chương trình STEM' : 'STEM Program'}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {lng === 'vi' ? 'Chương trình giáo dục' : 'Education Program'}
                </p>
              </div>
            </div>
          </div>
        </div> */}

        {/* University Highlights */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              {lng === 'vi' ? 'Kinh nghiệm 70+ năm' : '70+ Years Experience'}
            </h4>
            <p className="text-gray-600 text-sm">
              {lng === 'vi' 
                ? 'Trường đại học sư phạm hàng đầu Việt Nam'
                : 'Leading pedagogical university in Vietnam'
              }
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              {lng === 'vi' ? 'Giáo dục STEM tiên phong' : 'STEM Education Pioneer'}
            </h4>
            <p className="text-gray-600 text-sm">
              {lng === 'vi' 
                ? 'Đầu tư mạnh vào giáo dục STEM và đổi mới'
                : 'Strong investment in STEM education'
              }
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              {lng === 'vi' ? 'Mạng lưới toàn quốc' : 'Nationwide Network'}
            </h4>
            <p className="text-gray-600 text-sm">
              {lng === 'vi' 
                ? 'Kết nối với các trường học toàn quốc'
                : 'Connected with schools nationwide'
              }
            </p>
          </div>
        </div> */}
        
        {/* Participating Schools */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            {lng === 'vi' ? 'TRƯỜNG HỌC THAM GIA' : 'PARTICIPATING SCHOOLS'}
          </h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-70">
          {/* School logos placeholder */}
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="flex items-center justify-center h-20 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600">
            {lng === 'vi' 
              ? 'Hơn 500+ trường học trên toàn quốc đã tham gia chương trình STEM'
              : 'Over 500+ schools nationwide have joined our STEM program'
            }
          </p>
        </div>
      </div>
    </section>
  )
}
