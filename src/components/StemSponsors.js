'use client'

import { usePathname } from 'next/navigation'

export default function StemSponsors() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const sponsorTiers = [
    {
      tier: lng === 'vi' ? '' : 'STRATEGIC PARTNERS',
      description: lng === 'vi' ? '' : 'Main partners providing comprehensive support',
      sponsors: [
        { name: 'Trung tâm Nghiên cứu và phát triển nghiệp vụ sư phạm', logo: '🏢', contribution: lng === 'vi' ? '' : 'Technology & Equipment' },
        { name: 'Khoa Sư phạm kĩ thuật', logo: '🌟', contribution: lng === 'vi' ? '' : 'Main Sponsor' },
      ],
      bgColor: 'from-purple-100 to-indigo-100',
      textColor: 'text-purple-800'
    },
    // {
    //   tier: lng === 'vi' ? 'ĐỐI TÁC VÀNG' : 'GOLD PARTNERS',
    //   description: lng === 'vi' ? 'Các doanh nghiệp hỗ trợ giải thưởng' : 'Enterprises supporting prizes',
    //   sponsors: [
    //     { name: 'Ngân hàng Vietcombank', logo: '🏦', contribution: lng === 'vi' ? 'Giải thưởng tiền mặt' : 'Cash Prizes' },
    //     { name: 'Samsung Vietnam', logo: '📱', contribution: lng === 'vi' ? 'Thiết bị công nghệ' : 'Technology Devices' },
    //     { name: 'Microsoft Vietnam', logo: '💻', contribution: lng === 'vi' ? 'Phần mềm & Cloud' : 'Software & Cloud' },
    //     { name: 'Intel Vietnam', logo: '🔧', contribution: lng === 'vi' ? 'Vi xử lý & Hardware' : 'Processors & Hardware' }
    //   ],
    //   bgColor: 'from-yellow-100 to-orange-100',
    //   textColor: 'text-yellow-800'
    // },
    // {
    //   tier: lng === 'vi' ? 'ĐỐI TÁC BẠC' : 'SILVER PARTNERS',
    //   description: lng === 'vi' ? 'Các tổ chức hỗ trợ dịch vụ' : 'Organizations supporting services',
    //   sponsors: [
    //     { name: 'Grab Vietnam', logo: '🚗', contribution: lng === 'vi' ? 'Dịch vụ vận chuyển' : 'Transportation Services' },
    //     { name: 'Shopee Vietnam', logo: '🛍️', contribution: lng === 'vi' ? 'Voucher mua sắm' : 'Shopping Vouchers' },
    //     { name: 'Tiki', logo: '📚', contribution: lng === 'vi' ? 'Sách & Tài liệu' : 'Books & Materials' },
    //     { name: 'VNG Corporation', logo: '🎮', contribution: lng === 'vi' ? 'Giải pháp AI' : 'AI Solutions' },
    //     { name: 'Momo', logo: '💳', contribution: lng === 'vi' ? 'Thanh toán điện tử' : 'Electronic Payment' },
    //     { name: 'FPT Education', logo: '🎓', contribution: lng === 'vi' ? 'Học bổng' : 'Scholarships' }
    //   ],
    //   bgColor: 'from-gray-100 to-slate-100',
    //   textColor: 'text-gray-800'
    // }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
              {lng === 'vi' ? '🤝 Đối tác' : '🤝 Partners'}
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            {lng === 'vi' 
              ? 'CÁC ĐƠN VỊ TÀI TRỢ'
              : 'SPONSORING ORGANIZATIONS'
            }
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Những đối tác uy tín hàng đầu đồng hành cùng HNUE Olympic STEM 2025, góp phần tạo nên một cuộc thi ý nghĩa'
              : 'Leading prestigious partners accompanying HNUE Olympic STEM 2025, contributing to a meaningful competition'
            }
          </p>
        </div>

        {/* Sponsor Tiers */}
        <div className="space-y-12">
          {sponsorTiers.map((tier, tierIndex) => (
            <div key={tierIndex} className={`bg-gradient-to-r ${tier.bgColor} rounded-3xl p-8 shadow-lg`}>
              <div className="text-center mb-8">
                <h3 className={`font-display text-2xl lg:text-3xl font-black ${tier.textColor} mb-3`}>
                  {tier.tier}
                </h3>
                <p className="text-gray-700 text-lg">
                  {tier.description}
                </p>
              </div>

              <div className={`grid grid-cols-1 ${tier.sponsors.length <= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
                {tier.sponsors.map((sponsor, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
                        {sponsor.logo}
                      </div>
                      <h4 className="font-display font-bold text-gray-900 mb-2 text-lg">
                        {sponsor.name}
                      </h4>
                      {/* <div className="inline-block bg-gradient-to-r from-blue-100 to-indigo-100 px-3 py-2 rounded-full">
                        <span className="text-blue-700 text-sm font-medium">
                          {sponsor.contribution}
                        </span>
                      </div> */}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action for Sponsors */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="font-display text-3xl font-black mb-4">
              {lng === 'vi' ? 'TRỞ THÀNH ĐỐI TÁC' : 'BECOME A PARTNER'}
            </h3>
            <p className="text-purple-100 text-lg mb-6">
              {lng === 'vi'
                ? 'Cùng chúng tôi xây dựng tương lai giáo dục STEM tại Việt Nam. Liên hệ để tìm hiểu các gói tài trợ.'
                : 'Join us in building the future of STEM education in Vietnam. Contact us to learn about sponsorship packages.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-700 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {lng === 'vi' ? 'Liên hệ tài trợ' : 'Contact for Sponsorship'}
              </a>
              <a 
                href="tel:+8490.422.2386"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-purple-700 transition-all duration-300"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {lng === 'vi' ? 'Hotline: 090.422.2386, 098.928.5716' : 'Hotline: 090.422.2386, 098.928.5716'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
