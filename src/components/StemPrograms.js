'use client'

import { usePathname } from 'next/navigation'

export default function StemPrograms() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const competitionRounds = [
    {
      roundNumber: "",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: lng === 'vi' ? 'Vòng Sơ loại' : 'Qualifying Round',
      format: lng === 'vi' ? 'Trực tuyến' : 'Online',
      description: lng === 'vi' 
        ? 'Mỗi thành viên trong đội sẽ làm một bài thi trắc nghiệm cá nhân về kiến thức và tư duy STEM trên nền tảng trực tuyến của BTC.'
        : 'Each team member will take an individual multiple-choice test on STEM knowledge and thinking on the organizers\' online platform.',
      timeLimit: lng === 'vi' 
        ? 'Thời gian làm bài: 30 phút đối với cấp Tiểu học (20 câu hỏi) và 45 phút đối với cấp THCS & THPT (30 câu hỏi)'
        : 'Test duration: 30 minutes for Primary level (20 questions) and 45 minutes for Secondary & High School levels (30 questions)',
      scoring: lng === 'vi'
        ? 'Điểm của đội là điểm bài thi cao nhất của một thành viên trong đội'
        : 'Team score is the highest individual test score from any team member',
      color: 'from-green-400 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      roundNumber: "",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: lng === 'vi' ? 'Vòng Bán kết' : 'Semi-final Round',
      format: lng === 'vi' ? 'Trực tiếp tại Trường Đại học Sư phạm Hà Nội' : 'In-person at Hanoi National University of Education',
      description: lng === 'vi'
        ? 'Các đội thi vượt qua Vòng Sơ loại sẽ hoàn thiện sản phẩm STEM tại nhà theo đề xuất đã đăng ký, đảm bảo bám sát chủ đề cuộc thi. Mỗi đội sẽ mang sản phẩm đến trưng bày, thực hiện thuyết trình và trả lời phản biện trực tiếp trước Ban Giám khảo.'
        : 'Teams that pass the Qualifying Round will complete their STEM products at home according to their registered proposals, ensuring adherence to the competition theme. Each team will bring their product for display, presentation, and direct Q&A with the Judging Panel.',
      requirements: lng === 'vi'
        ? 'Sản phẩm được chuẩn bị trước tại nhà, với chi phí không vượt quá 1.000.000 đồng; Khuyến khích sử dụng vật liệu tái chế, áp dụng giải pháp tiết kiệm năng lượng, đảm bảo thân thiện với môi trường và hiệu quả sử dụng cao; Sản phẩm cần thể hiện được khả năng giải quyết vấn đề thực tiễn và phù hợp với chủ đề cuộc thi.'
        : 'Products must be prepared at home with costs not exceeding 1,000,000 VND; Use of recycled materials, energy-saving solutions, environmental friendliness and high efficiency are encouraged; Products must demonstrate practical problem-solving capabilities and align with the competition theme.',
      scoring: lng === 'vi'
        ? 'Dựa trên các tiêu chí: tính sáng tạo, tính ứng dụng, tính hiệu quả và tiết kiệm, chất lượng trình bày và khả năng phản biện của đội thi theo thang điểm của BTC.'
        : 'Based on criteria: creativity, applicability, efficiency and cost-effectiveness, presentation quality, and team\'s ability to defend their work according to the organizers\' scoring rubric.',
      color: 'from-blue-400 to-indigo-600',
      bgColor: 'from-blue-50 to-indigo-50'
    },
    {
      roundNumber: "",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3l14 9-14 9V3z" />
        </svg>
      ),
      title: lng === 'vi' ? 'Vòng Chung kết' : 'Final Round',
      format: lng === 'vi' ? 'Thi đấu trực tiếp tại Trường Đại học Sư phạm Hà Nội' : 'Live competition at Hanoi National University of Education',
      description: lng === 'vi'
        ? 'Các đội xuất sắc nhất từ Vòng Bán kết sẽ tham gia một thử thách sáng tạo nhanh. BTC sẽ đưa ra một đề bài mở gắn với tình huống thực tiễn và cung cấp bộ nguyên vật liệu cơ bản. Các đội có thời gian giới hạn (dự kiến 60 phút) để chế tạo sản phẩm/mô hình và chuẩn bị bài trình bày.'
        : 'The most outstanding teams from the Semi-final will participate in a rapid creativity challenge. The organizers will present an open-ended problem related to real-world situations and provide basic materials. Teams have limited time (expected 60 minutes) to create products/models and prepare presentations.',
      specialRule: lng === 'vi'
        ? 'Mỗi đội có tổng cộng 10 phút để sử dụng "Quyền hỗ trợ từ Huấn luyện viên" (tham vấn giáo viên hướng dẫn), được giám sát bởi Giám thị và có thể chia làm nhiều lần trong quá trình thi.'
        : 'Each team has a total of 10 minutes to use "Coach Support Rights" (consulting with supervising teacher), monitored by proctors and can be divided into multiple sessions during the competition.',
      scoring: lng === 'vi'
        ? 'Dựa trên tính sáng tạo, khả năng ứng phó với tình huống, chất lượng mô hình và kỹ năng trình bày – phản biện của đội thi.'
        : 'Based on creativity, situational responsiveness, model quality, and presentation-defense skills of the competing teams.',
      color: 'from-purple-400 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
              {lng === 'vi' ? '🏆 Cấu trúc cuộc thi' : '🏆 Competition Structure'}
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {lng === 'vi' ? 'CÁC VÒNG THI' : 'COMPETITION ROUNDS'}
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Cuộc thi được tổ chức qua 03 vòng thi với nội dung được quy định như sau:'
              : 'The competition is organized through 3 rounds with content specified as follows:'
            }
          </p>
        </div>

        {/* Competition Rounds */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {competitionRounds.map((round, index) => (
            <div key={index} className={`bg-gradient-to-br ${round.bgColor} rounded-3xl shadow-xl overflow-hidden h-full`}>
              <div className="p-6 lg:p-8 h-full flex flex-col">
                {/* Round Header */}
                <div className="mb-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${round.color} rounded-xl flex items-center justify-center text-white mr-3 shadow-lg`}>
                      {round.icon}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 mb-1">
                        {round.roundNumber}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {round.title}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <svg className="w-4 h-4 text-gray-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-semibold text-gray-700 text-sm">
                        {lng === 'vi' ? 'Hình thức:' : 'Format:'}
                      </span>
                    </div>
                    <p className="text-gray-600 font-medium text-sm">
                      {round.format}
                    </p>
                  </div>
                </div>

                {/* Round Details */}
                <div className="space-y-4 flex-grow">
                  {/* Description */}
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm">
                      <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {lng === 'vi' ? 'Nội dung:' : 'Content:'}
                    </h4>
                    <p className="text-gray-700 leading-relaxed text-sm">
                      {round.description}
                    </p>
                  </div>

                  {/* Time Limit (only for qualifying round) */}
                  {round.timeLimit && (
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm">
                        <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {lng === 'vi' ? 'Thời gian:' : 'Duration:'}
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {round.timeLimit}
                      </p>
                    </div>
                  )}

                  {/* Requirements (for semi-final) */}
                  {round.requirements && (
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm">
                        <svg className="w-4 h-4 mr-2 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {lng === 'vi' ? 'Yêu cầu:' : 'Requirements:'}
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {round.requirements}
                      </p>
                    </div>
                  )}

                  {/* Special Rule (for final) */}
                  {round.specialRule && (
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm">
                        <svg className="w-4 h-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        {lng === 'vi' ? 'Quy định đặc biệt:' : 'Special Rules:'}
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {round.specialRule}
                      </p>
                    </div>
                  )}

                  {/* Scoring */}
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm">
                      <svg className="w-4 h-4 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      {lng === 'vi' ? 'Cách tính điểm:' : 'Scoring:'}
                    </h4>
                    <p className="text-gray-700 leading-relaxed text-sm">
                      {round.scoring}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-3xl font-bold mb-4">
              {lng === 'vi' ? 'SẴN SÀNG THAM GIA?' : 'READY TO PARTICIPATE?'}
            </h3>
            <p className="text-purple-100 text-lg mb-6">
              {lng === 'vi'
                ? 'Đăng ký ngay để tham gia HNUE Olympic STEM 2025 và thử thách bản thân qua 3 vòng thi đầy hấp dẫn!'
                : 'Register now to join HNUE Olympic STEM 2025 and challenge yourself through 3 exciting competition rounds!'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSd4NFvrbk1MGEHqEYMBuyxs211qV4fT7y51grsR3ytH0w0acA/viewform"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-700 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                target='_blank'
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                {lng === 'vi' ? 'Đăng ký ngay' : 'Register Now'}
              </a>
              <a 
                href="/sample-tests"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-purple-700 transition-all duration-300"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {lng === 'vi' ? 'Xem đề minh họa' : 'View Sample Tests'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
