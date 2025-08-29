'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function SciencePageClient({ lng }) {
  const [activeTab, setActiveTab] = useState('overview')

  const tests = [
    {
      id: 1,
      title: lng === 'vi' ? 'Đề thi Khoa học #1 - Cơ bản' : 'Science Test #1 - Basic',
      difficulty: lng === 'vi' ? 'Cơ bản' : 'Basic',
      duration: '90 phút',
      questions: 30,
      topics: lng === 'vi' ? ['Vật lý cơ bản', 'Hóa học đại cương', 'Sinh học tế bào'] : ['Basic Physics', 'General Chemistry', 'Cell Biology'],
      color: 'from-green-400 to-emerald-500'
    },
    {
      id: 2,
      title: lng === 'vi' ? 'Đề thi Khoa học #2 - Trung bình' : 'Science Test #2 - Intermediate',
      difficulty: lng === 'vi' ? 'Trung bình' : 'Intermediate',
      duration: '120 phút',
      questions: 40,
      topics: lng === 'vi' ? ['Cơ học', 'Hóa hữu cơ', 'Di truyền học'] : ['Mechanics', 'Organic Chemistry', 'Genetics'],
      color: 'from-emerald-400 to-teal-500'
    },
    {
      id: 3,
      title: lng === 'vi' ? 'Đề thi Khoa học #3 - Nâng cao' : 'Science Test #3 - Advanced',
      difficulty: lng === 'vi' ? 'Nâng cao' : 'Advanced',
      duration: '150 phút',
      questions: 50,
      topics: lng === 'vi' ? ['Vật lý lượng tử', 'Hóa phân tích', 'Sinh học phân tử'] : ['Quantum Physics', 'Analytical Chemistry', 'Molecular Biology'],
      color: 'from-teal-400 to-cyan-500'
    }
  ]

  const subjects = [
    {
      name: lng === 'vi' ? 'Vật lý' : 'Physics',
      icon: '⚛️',
      description: lng === 'vi' ? 'Nghiên cứu về vật chất và năng lượng' : 'Study of matter and energy',
      topics: lng === 'vi' ? ['Cơ học', 'Nhiệt học', 'Điện từ', 'Quang học'] : ['Mechanics', 'Thermodynamics', 'Electromagnetism', 'Optics']
    },
    {
      name: lng === 'vi' ? 'Hóa học' : 'Chemistry',
      icon: '🧪',
      description: lng === 'vi' ? 'Khám phá thế giới phân tử và phản ứng' : 'Explore molecular world and reactions',
      topics: lng === 'vi' ? ['Hóa đại cương', 'Hóa hữu cơ', 'Hóa vô cơ', 'Hóa phân tích'] : ['General Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Analytical Chemistry']
    },
    {
      name: lng === 'vi' ? 'Sinh học' : 'Biology',
      icon: '🧬',
      description: lng === 'vi' ? 'Tìm hiểu về sự sống và sinh vật' : 'Understanding life and living organisms',
      topics: lng === 'vi' ? ['Tế bào học', 'Di truyền', 'Sinh thái', 'Tiến hóa'] : ['Cell Biology', 'Genetics', 'Ecology', 'Evolution']
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-500 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/20 rounded-full animate-ping"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-yellow-400 text-black px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wide">
                {lng === 'vi' ? 'Khoa học' : 'Science'}
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              🔬 {lng === 'vi' ? 'ĐỀ THI KHOA HỌC' : 'SCIENCE TESTS'}
            </h1>
            <p className="text-xl lg:text-2xl text-green-100 leading-relaxed mb-8">
              {lng === 'vi'
                ? 'Khám phá thế giới khoa học qua các đề thi Vật lý, Hóa học và Sinh học'
                : 'Discover the world of science through Physics, Chemistry, and Biology tests'
              }
            </p>
            
            {/* Navigation */}
            <div className="flex justify-center space-x-1 bg-white/10 backdrop-blur-sm rounded-full p-1 max-w-md mx-auto">
              {[
                { id: 'overview', label: lng === 'vi' ? 'Tổng quan' : 'Overview' },
                { id: 'tests', label: lng === 'vi' ? 'Đề thi' : 'Tests' },
                { id: 'subjects', label: lng === 'vi' ? 'Môn học' : 'Subjects' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-white text-green-700 font-semibold'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {activeTab === 'overview' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {lng === 'vi' ? 'Về Khoa Học STEM' : 'About STEM Science'}
                </h2>
                <p className="text-lg text-gray-600">
                  {lng === 'vi'
                    ? 'Khoa học là nền tảng của tất cả các phát minh và khám phá'
                    : 'Science is the foundation of all inventions and discoveries'
                  }
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {subjects.map((subject, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:-translate-y-2 transition-all duration-300">
                    <div className="text-6xl mb-4">{subject.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{subject.name}</h3>
                    <p className="text-gray-600 mb-6">{subject.description}</p>
                    <div className="space-y-2">
                      {subject.topics.map((topic, idx) => (
                        <span key={idx} className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {lng === 'vi' ? 'Tại sao chọn Khoa học?' : 'Why Choose Science?'}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {lng === 'vi' ? 'Hiểu biết về thế giới tự nhiên' : 'Understanding the natural world'}
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {lng === 'vi' ? 'Phát triển tư duy logic' : 'Developing logical thinking'}
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {lng === 'vi' ? 'Kỹ năng thí nghiệm và quan sát' : 'Experimental and observation skills'}
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {lng === 'vi' ? 'Cơ hội nghề nghiệp rộng mở' : 'Wide career opportunities'}
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {lng === 'vi' ? 'Góp phần vào tiến bộ xã hội' : 'Contributing to social progress'}
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {lng === 'vi' ? 'Giải quyết vấn đề thực tế' : 'Solving real-world problems'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {lng === 'vi' ? 'Danh sách đề thi' : 'Available Tests'}
                </h2>
                <p className="text-lg text-gray-600">
                  {lng === 'vi'
                    ? 'Chọn đề thi phù hợp với trình độ của bạn'
                    : 'Choose a test suitable for your level'
                  }
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {tests.map((test) => (
                  <div key={test.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
                    <div className={`h-2 bg-gradient-to-r ${test.color}`}></div>
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className={`px-3 py-1 bg-gradient-to-r ${test.color} text-white rounded-full text-sm font-semibold`}>
                          {test.difficulty}
                        </span>
                        <span className="text-sm text-gray-500">
                          {test.questions} {lng === 'vi' ? 'câu hỏi' : 'questions'}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{test.title}</h3>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-gray-600">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {test.duration}
                        </div>
                        <div className="flex items-start text-gray-600">
                          <svg className="w-4 h-4 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                          </svg>
                          <div>
                            {test.topics.map((topic, idx) => (
                              <span key={idx} className="block text-sm">{topic}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <button className={`w-full py-3 bg-gradient-to-r ${test.color} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300`}>
                        {lng === 'vi' ? 'Bắt đầu thi' : 'Start Test'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'subjects' && (
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {lng === 'vi' ? 'Chi tiết các môn học' : 'Subject Details'}
                </h2>
              </div>

              <div className="space-y-8">
                {subjects.map((subject, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-center mb-6">
                      <div className="text-5xl mr-6">{subject.icon}</div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{subject.name}</h3>
                        <p className="text-gray-600">{subject.description}</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {subject.topics.map((topic, idx) => (
                        <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                          <span className="text-green-800 font-medium">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Back to Sample Tests */}
      <section className="py-12 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Link
            href={`/${lng}/sample-tests`}
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            {lng === 'vi' ? 'Quay lại Đề thi mẫu' : 'Back to Sample Tests'}
          </Link>
        </div>
      </section>
    </div>
  )
}
