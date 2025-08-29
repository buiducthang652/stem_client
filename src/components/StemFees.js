'use client'

import { usePathname } from 'next/navigation'

export default function StemFees() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const feeStructure = [
    {
      category: lng === 'vi' ? 'VÒNG SƠ LOẠI' : 'PRELIMINARY ROUND',
      amount: lng === 'vi' ? 'MIỄN PHÍ' : 'FREE',
      per: lng === 'vi' ? 'cho tất cả đội' : 'for all teams',
      description: lng === 'vi' 
        ? 'Thi trực tuyến - không mất phí'
        : 'Online examination - no charge',
      includes: lng === 'vi'
        ? ['Thi trực tuyến', 'Nền tảng thi online', 'Kết quả tự động']
        : ['Online exam', 'Online testing platform', 'Automatic results'],
      color: 'from-green-500 to-emerald-500',
      icon: '�'
    },
    {
      category: lng === 'vi' ? 'VÒNG BÁN KẾT & CHUNG KẾT' : 'SEMI-FINAL & FINAL ROUNDS',
      amount: lng === 'vi' ? '2.500.000 VNĐ' : '2,500,000 VND',
      per: lng === 'vi' ? 'mỗi đội' : 'per team',
      description: lng === 'vi' 
        ? 'Thi trực tiếp tại Trường ĐH Sư phạm Hà Nội'
        : 'Direct examination at Hanoi National University of Education',
      includes: lng === 'vi'
        ? ['Vật liệu thí nghiệm', 'Giấy chứng nhận & giải thưởng']
        : [ 'Experimental materials', 'Certificates & awards'],
      color: 'from-blue-500 to-cyan-500',
      icon: '🏆'
    }
  ]

  const paymentMethods = [
    {
      method: lng === 'vi' ? 'Chuyển khoản ngân hàng' : 'Bank Transfer',
      details: lng === 'vi' 
        ? 'Sau khi có xác nhận vào vòng Bán kết'
        : 'After confirmation of advancing to Semi-final',
      icon: '🏦'
    },
    {
      method: lng === 'vi' ? 'Thông tin liên hệ' : 'Contact Information',
      details: lng === 'vi' 
        ? 'Email: STEM@hnue.edu.vn'
        : 'Email: STEM@hnue.edu.vn',
      icon: '📧'
    },
    {
      method: lng === 'vi' ? 'Website chính thức' : 'Official Website',
      details: lng === 'vi' 
        ? 'https://STEM.hnue.edu.vn'
        : 'https://STEM.hnue.edu.vn',
      icon: '🌐'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-100">
      <div className="container mx-auto px-6">
{/* Total Cost Summary */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 text-white mb-16">
          <div className="text-center">
            <h3 className="font-display text-2xl font-bold mb-4">
              {lng === 'vi' ? 'LỊCH THI' : 'SCHEDULE'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-black font-display text-green-400 mb-2">
                  19/10/2025
                </div>
                <div className="text-gray-300">
                  {lng === 'vi' ? 'Vòng Sơ loại - MIỄN PHÍ' : 'Preliminary Round - FREE'}
                </div>
              </div>
              <div>
                <div className="text-3xl font-black font-display text-blue-400 mb-2">
                  06-07/12/2025
                </div>
                <div className="text-gray-300">
                  {lng === 'vi' ? 'Bán kết & Chung kết - 2.5M VNĐ' : 'Semi-final & Final - 2.5M VND'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
              {lng === 'vi' ? '💰 Chi phí' : '💰 Fees'}
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            {lng === 'vi' 
              ? 'LỆ PHÍ THAM GIA'
              : 'PARTICIPATION FEES'
            }
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Chi phí tham gia cuộc thi minh bạch và hợp lý, bao gồm đầy đủ dịch vụ hỗ trợ cho các đội thi'
              : 'Transparent and reasonable competition fees, including full support services for teams'
            }
          </p>
        </div>

        {/* Fee Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {feeStructure.map((fee, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${fee.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg`}>
                  {fee.icon}
                </div>
                {fee.optional && (
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    {lng === 'vi' ? 'Tùy chọn' : 'Optional'}
                  </span>
                )}
              </div>
              
              <h3 className="font-display font-black text-xl text-gray-900 mb-3">
                {fee.category}
              </h3>
              
              <div className="mb-4">
                <div className={`text-4xl font-black font-display bg-gradient-to-r ${fee.color} bg-clip-text text-transparent`}>
                  {fee.amount}
                </div>
                <div className="text-gray-600 text-sm">
                  {fee.per}
                </div>
              </div>

              <p className="text-gray-600 mb-6">
                {fee.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-bold text-gray-900 mb-3">
                  {lng === 'vi' ? 'Bao gồm:' : 'Includes:'}
                </h4>
                {fee.includes.map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <span className="text-green-500 mr-3 mt-0.5">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        

        {/* Payment Methods */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h3 className="font-display text-2xl font-black text-gray-900 mb-8 text-center">
            {lng === 'vi' ? 'PHƯƠNG THỨC THANH TOÁN' : 'PAYMENT METHODS'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paymentMethods.map((method, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-4">{method.icon}</div>
                <h4 className="font-display font-bold text-gray-900 mb-3">
                  {method.method}
                </h4>
                <p className="text-gray-600 text-sm">
                  {method.details}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded inline-block">
              <p className="text-yellow-800 font-medium">
                {lng === 'vi' 
                  ? '⚠️ Hạn đăng ký: 30/09/2025 | Vòng sơ loại: 19/10/2025 | Bán kết & Chung kết: 06-07/12/2025'
                  : '⚠️ Registration deadline: 30/09/2025 | Preliminary: 19/10/2025 | Semi-final & Final: 06-07/12/2025'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
