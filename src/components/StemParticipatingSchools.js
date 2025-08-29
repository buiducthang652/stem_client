'use client'

import { usePathname } from 'next/navigation'

export default function StemParticipatingSchools() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const schools = [
    {
      name: "THPT Chuyên Hà Nội - Amsterdam",
      students: 45,
      province: "Hà Nội",
      logo: "�"
    },
    {
      name: "THPT Chuyên Lê Hồng Phong",
      students: 38,
      province: "TP. Hồ Chí Minh",
      logo: "🎓"
    },
    {
      name: "THPT Chuyên Lam Sơn",
      students: 32,
      province: "Thanh Hóa",
      logo: "🏛️"
    },
    {
      name: "THPT Chuyên Nguyễn Huệ",
      students: 29,
      province: "Hà Nội",
      logo: "📚"
    },
    {
      name: "THPT Chuyên Trần Phú",
      students: 35,
      province: "Hải Phòng",
      logo: "🎯"
    },
    {
      name: "THPT Chuyên Phan Bội Châu",
      students: 27,
      province: "Nghệ An",
      logo: "⭐"
    },
    {
      name: "THPT Chuyên Đại học Vinh",
      students: 33,
      province: "Nghệ An",
      logo: "🌟"
    },
    {
      name: "THPT Chuyên Hạ Long",
      students: 24,
      province: "Quảng Ninh",
      logo: "🏆"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
              {lng === 'vi' ? 'Trường tham gia' : 'Participating Schools'}
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            {lng === 'vi' 
              ? 'HỌC SINH CÁC TRƯỜNG ĐÃ THAM GIA KỲ THI'
              : 'STUDENTS FROM PARTICIPATING SCHOOLS'
            }
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Những trường THPT hàng đầu cả nước đã gửi học sinh xuất sắc tham gia cuộc thi HNUE Olympic STEM 2025'
              : 'Top high schools nationwide have sent outstanding students to participate in HNUE Olympic STEM 2025'
            }
          </p>
        </div>

        {/* Schools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {schools.map((school, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl group-hover:rotate-6 transition-transform duration-300">
                  {school.logo}
                </div>
                <h3 className="font-display font-bold text-gray-900 mb-2 text-lg leading-tight">
                  {school.name}
                </h3>
                <p className="text-gray-600 mb-3 text-sm">
                  📍 {school.province}
                </p>
                <div className="inline-flex items-center bg-gradient-to-r from-green-100 to-emerald-100 px-4 py-2 rounded-full">
                  <span className="text-green-700 font-bold text-lg">
                    {school.students}
                  </span>
                  <span className="text-green-600 ml-2 text-sm">
                    {lng === 'vi' ? 'học sinh' : 'students'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Summary */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-black font-display mb-2">263</div>
              <div className="text-indigo-200 font-medium">
                {lng === 'vi' ? 'Tổng số học sinh' : 'Total Students'}
              </div>
            </div>
            <div>
              <div className="text-4xl font-black font-display mb-2">8</div>
              <div className="text-indigo-200 font-medium">
                {lng === 'vi' ? 'Trường tham gia' : 'Participating Schools'}
              </div>
            </div>
            <div>
              <div className="text-4xl font-black font-display mb-2">15</div>
              <div className="text-indigo-200 font-medium">
                {lng === 'vi' ? 'Tỉnh thành' : 'Provinces/Cities'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
