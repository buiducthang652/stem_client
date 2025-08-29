'use client'

import { usePathname } from 'next/navigation'

export default function StemPrograms() {
  const pathname = usePathname()
  const lng = pathname.split('/')[1]

  const programs = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: lng === 'vi' ? 'Sơ loại' : 'Qualifying Round',
      description: lng === 'vi' ? `
      Mỗi thành viên trong đội sẽ làm một bài thi trắc nghiệm cá nhân về kiến thức và tư duy STEM trên nền tảng trực tuyến của BTC.
      ` : 'Explore the natural world through experiments and observation',
      color: 'from-green-400 to-green-600',
      grades: lng === 'vi' ? 'Thời gian làm bài: 30 phút đối với cấp Tiểu học (20 câu hỏi) và 45 phút đối với cấp THCS & THPT (30 câu hỏi)' : 'Grades 1-12',
      subjects: lng === 'vi' ? ['Điểm của đội là điểm bài thi cao nhất của một thành viên trong đội'] : ['Physics', 'Chemistry', 'Biology', 'Earth Science']
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      title: lng === 'vi' ? 'Bán kết' : 'Semi-finals',
      description: lng === 'vi' ? 'Học cách sử dụng và tạo ra công nghệ mới' : 'Learn to use and create new technologies',
      color: 'from-blue-400 to-blue-600',
      grades: lng === 'vi' ? 'Lớp 2-12' : 'Grades 2-12',
      subjects: lng === 'vi' ? ['Lập trình', 'AI & ML', 'Robotics', 'App Development'] : ['Programming', 'AI & ML', 'Robotics', 'App Development']
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: lng === 'vi' ? 'Chung kết' : 'FINAL ROUND',
      description: lng === 'vi' ? 'Thiết kế và xây dựng các giải pháp sáng tạo' : 'Design and build creative solutions',
      color: 'from-orange-400 to-orange-600',
      grades: lng === 'vi' ? 'Lớp 6-12' : 'Grades 6-12',
      subjects: lng === 'vi' ? ['Cơ khí', 'Điện tử', 'Xây dựng', 'Thiết kế 3D'] : ['Mechanical', 'Electronics', 'Civil', '3D Design']
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            {lng === 'vi' ? 'NỘI DUNG CÁC VÒNG THI' : 'HNUE OLYMPIC STEM ROUNDS'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${program.color}`}></div>
              <div className="p-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 text-white`}>
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {program.description}
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                    {program.grades}
                  </span>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">
                    {lng === 'vi' ? 'Cách tính điểm:' : 'Includes:'}
                  </h4>
                  <span className="inline-block bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium mr-2 mb-1">
                    {program.subjects.map((subject, idx) => (
                      <span key={idx} className="inline-block bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium mr-2 mb-1">
                        {subject}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">
                    {lng === 'vi' ? 'Hình thức tổ chức:' : 'Includes:'}
                  </h4>
                  <span className="inline-block bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium mr-2 mb-1">
                    Trực tuyến

                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
