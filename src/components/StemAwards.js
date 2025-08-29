'use client'

import { usePathname } from 'next/navigation'

export default function StemAwards() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const awards = [
    {
      title: lng === 'vi' ? 'GIẢI NHẤT' : 'FIRST PRIZE',
      quantity: lng === 'vi' ? '10% số đội' : '10% of teams',
      prize: lng === 'vi' ? 'Huy chương vàng' : 'Gold Medal',
      benefits: lng === 'vi' 
        ? ['Huy chương vàng', 'Tiền mặt', 'Giấy chứng nhận của Trường ĐH Sư phạm Hà Nội']
        : ['Gold Medal', 'Cash Prize', 'Certificate from Hanoi National University of Education'],
      color: 'from-yellow-400 to-orange-500',
      icon: '🥇',
      bgColor: 'from-yellow-50 to-orange-50',
      textColor: 'text-yellow-700'
    },
    {
      title: lng === 'vi' ? 'GIẢI NHÌ' : 'SECOND PRIZE',
      quantity: lng === 'vi' ? '20% số đội' : '20% of teams',
      prize: lng === 'vi' ? 'Huy chương bạc' : 'Silver Medal',
      benefits: lng === 'vi'
        ? ['Huy chương bạc', 'Tiền mặt', 'Giấy chứng nhận của Trường ĐH Sư phạm Hà Nội']
        : ['Silver Medal', 'Cash Prize', 'Certificate from Hanoi National University of Education'],
      color: 'from-gray-400 to-gray-600',
      icon: '🥈',
      bgColor: 'from-gray-50 to-slate-50',
      textColor: 'text-gray-700'
    },
    {
      title: lng === 'vi' ? 'GIẢI BA' : 'THIRD PRIZE',
      quantity: lng === 'vi' ? '30% số đội' : '30% of teams',
      prize: lng === 'vi' ? 'Huy chương đồng' : 'Bronze Medal',
      benefits: lng === 'vi'
        ? ['Huy chương đồng', 'Tiền mặt', 'Giấy chứng nhận của Trường ĐH Sư phạm Hà Nội']
        : ['Bronze Medal', 'Cash Prize', 'Certificate from Hanoi National University of Education'],
      color: 'from-orange-400 to-red-500',
      icon: '🥉',
      bgColor: 'from-orange-50 to-red-50',
      textColor: 'text-orange-700'
    },
    {
      title: lng === 'vi' ? 'GIẢI KHUYẾN KHÍCH' : 'ENCOURAGEMENT AWARD',
      quantity: lng === 'vi' ? '40% số đội' : '40% of teams',
      prize: lng === 'vi' ? 'Giải khuyến khích' : 'Encouragement Prize',
      benefits: lng === 'vi'
        ? ['Tiền mặt', 'Giấy chứng nhận của Trường ĐH Sư phạm Hà Nội']
        : ['Cash Prize', 'Certificate from Hanoi National University of Education'],
      color: 'from-blue-400 to-indigo-500',
      icon: '🏆',
      bgColor: 'from-blue-50 to-indigo-50',
      textColor: 'text-blue-700'
    },
    {
      title: lng === 'vi' ? 'GIẢI PHỤ' : 'ENCOURAGEMENT AWARD',
      quantity: lng === 'vi' ? '...' : '40% of teams',
      prize: lng === 'vi' ? 'Giải khuyến khích' : 'Encouragement Prize',
      benefits: lng === 'vi'
        ? [ 'Giấy chứng nhận của Trường ĐH Sư phạm Hà Nội']
        : ['Certificate from Hanoi National University of Education'],
      color: 'from-blue-400 to-indigo-500',
      icon: '🏆',
      bgColor: 'from-blue-50 to-indigo-50',
      textColor: 'text-blue-700'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
              {lng === 'vi' ? '🏆 Giải thưởng' : '🏆 Awards'}
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            {lng === 'vi' 
              ? 'CƠ CẤU GIẢI THƯỞNG'
              : 'AWARD STRUCTURE'
            }
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Cơ cấu giải thưởng được phân chia cho từng cấp học: Tiểu học, THCS và THPT, tính trên tổng số đội vào vòng Chung kết'
              : 'Award structure is divided by education level: Primary, Secondary and High School, based on total teams advancing to Final Round'
            }
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {awards.map((award, index) => (
            <div 
              key={index}
              className={`relative bg-gradient-to-br ${award.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white`}
            >
              <div className="text-center">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${award.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                  {award.icon}
                </div>
                
                <h3 className={`font-display font-black text-2xl mb-2 ${award.textColor}`}>
                  {award.title}
                </h3>
                
                <div className="mb-4">
                  <span className="text-sm text-gray-600">
                    {lng === 'vi' ? 'Số lượng:' : 'Quantity:'}
                  </span>
                  <div className={`text-3xl font-black font-display ${award.textColor}`}>
                    {award.quantity} {lng === 'vi' ? '' : 'teams'}
                  </div>
                </div>

                <div className={`bg-white/70 rounded-xl p-4 mb-6`}>
                  <div className="text-sm text-gray-600 mb-1">
                    {lng === 'vi' ? 'Giá trị giải thưởng:' : 'Prize Value:'}
                  </div>
                  <div className={`text-xl font-bold ${award.textColor}`}>
                    {award.prize}
                  </div>
                </div>

                <div className="space-y-2">
                  {award.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start text-sm text-gray-700">
                      <span className="text-green-500 mr-2 mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total Prize Pool */}
        {/* <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-6 lg:p-8 text-white text-center">
          <div className="mb-4">
            <div className="text-4xl lg:text-6xl mb-4">💰</div>
            <h3 className="font-display text-xl lg:text-3xl font-black mb-2">
              {lng === 'vi' ? 'TỔNG GIẢI THƯỞNG' : 'TOTAL PRIZE POOL'}
            </h3>
            <div className="text-2xl lg:text-5xl font-black font-display mb-4 leading-tight">
              500.000.000 VNĐ
            </div>
            <p className="text-purple-100 text-sm lg:text-lg">
              {lng === 'vi' 
                ? 'Cùng nhiều phần quà và học bổng giá trị'
                : 'Plus many valuable gifts and scholarships'
              }
            </p>
          </div>
        </div> */}
      </div>
    </section>
  )
}
