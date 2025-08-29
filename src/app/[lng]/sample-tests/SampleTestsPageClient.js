'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function SampleTestsPageClient({ lng }) {
  const subjects = [
    {
      id: 'mathematics',
      name: lng === 'vi' ? 'Toán học' : 'Mathematics',
      icon: '🧮',
      color: 'from-purple-500 to-pink-500',
      description: lng === 'vi' 
        ? 'Kiểm tra kiến thức Đại số, Hình học và Giải tích'
        : 'Test your knowledge in Algebra, Geometry, and Calculus',
      route: `/sample-tests/mathematics`
    },
    {
      id: 'science',
      name: lng === 'vi' ? 'Khoa học' : 'Science',
      icon: '🧪',
      color: 'from-green-500 to-teal-500',
      description: lng === 'vi'
        ? 'Khám phá Vật lý, Hóa học và Sinh học'
        : 'Explore Physics, Chemistry, and Biology',
      route: `/sample-tests/science`
    },
    {
      id: 'technology',
      name: lng === 'vi' ? 'Công nghệ' : 'Technology',
      icon: '💻',
      color: 'from-blue-500 to-indigo-500',
      description: lng === 'vi'
        ? 'Lập trình, Thiết kế Web và Trí tuệ nhân tạo'
        : 'Programming, Web Design, and Artificial Intelligence',
      route: `/sample-tests/technology`
    },
    {
      id: 'engineering',
      name: lng === 'vi' ? 'Kỹ thuật' : 'Engineering',
      icon: '⚙️',
      color: 'from-orange-500 to-red-500',
      description: lng === 'vi'
        ? 'Thiết kế cơ khí, Robot và Sản xuất'
        : 'Mechanical Design, Robotics, and Manufacturing',
      route: `/sample-tests/engineering`
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white transform rotate-45"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-32 right-1/3 w-14 h-14 border-2 border-white transform rotate-45"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="flex space-x-4">
              <span className="text-5xl animate-bounce">🧮</span>
              <span className="text-5xl animate-bounce delay-100">🧪</span>
              <span className="text-5xl animate-bounce delay-200">💻</span>
              <span className="text-5xl animate-bounce delay-300">⚙️</span>
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            {lng === 'vi' ? 'Đề Thi Minh Họa STEM' : 'STEM Sample Tests'}
          </h1>
          
          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            {lng === 'vi'
              ? 'Khám phá 4 lĩnh vực STEM với 3 đề thi minh họa'
              : 'Explore 4 STEM fields with 3 sample tests'
            }
          </p>
          
          <div className="flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">4</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Lĩnh vực' : 'Subjects'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">3</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Đề thi' : 'Test Papers'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">83</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
              {/* <div className="text-center">
                <div className="text-3xl font-bold mb-2">∞</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Luyện tập' : 'Practice'}</div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Subject Navigation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {lng === 'vi' ? 'Chọn cấp học' : 'Choose Your Field'}
            </h2>
            {/* <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {lng === 'vi'
                ? 'Mỗi lĩnh vực có 3 đề thi mẫu với độ khó tăng dần'
                : 'Each field has 3 sample tests with progressive difficulty levels'
              }
            </p> */}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/${lng}${subject.route}`}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className={`h-2 bg-gradient-to-r ${subject.color}`}></div>
                <div className="p-8 text-center">
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {subject.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                    {subject.name}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {subject.description}
                  </p>
                  <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${subject.color} text-white rounded-full font-semibold text-sm group-hover:shadow-lg transition-all duration-300`}>
                    {lng === 'vi' ? 'Khám phá ngay' : 'Explore Now'}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      {/* <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {lng === 'vi' ? 'Tính năng nổi bật' : 'Key Features'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {lng === 'vi' ? 'Tính thời gian' : 'Timed Practice'}
              </h3>
              <p className="text-gray-600">
                {lng === 'vi'
                  ? 'Luyện tập với thời gian thực tế như kỳ thi chính thức'
                  : 'Practice with real-time constraints like the actual exam'
                }
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {lng === 'vi' ? 'Chấm điểm tức thì' : 'Instant Grading'}
              </h3>
              <p className="text-gray-600">
                {lng === 'vi'
                  ? 'Nhận kết quả và phản hồi chi tiết ngay lập tức'
                  : 'Get immediate results and detailed feedback'
                }
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {lng === 'vi' ? 'Độ khó linh hoạt' : 'Adaptive Difficulty'}
              </h3>
              <p className="text-gray-600">
                {lng === 'vi'
                  ? 'Ba mức độ khó từ cơ bản đến nâng cao'
                  : 'Three difficulty levels from basic to advanced'
                }
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            {lng === 'vi' ? 'Sẵn sàng bắt đầu?' : 'Ready to Start?'}
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {lng === 'vi'
              ? 'Chọn một lĩnh vực và bắt đầu hành trình chuẩn bị cho Olympic STEM 2025'
              : 'Choose a field and begin your journey to prepare for STEM Olympic 2025'
            }
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/${lng}${subject.route}`}
                className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center"
              >
                <span className="mr-2">{subject.icon}</span>
                {subject.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
