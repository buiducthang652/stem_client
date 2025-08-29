'use client';

export default function EngineeringPageClient({ lng }) {
  const tests = [
    {
      name: lng === 'vi' ? 'Đề thi Thiết kế cơ khí' : 'Mechanical Design Test',
      duration: '150 phút',
      questions: 25,
      difficulty: lng === 'vi' ? 'Khó' : 'Hard',
      topics: lng === 'vi' ? ['CAD', 'Vật liệu', 'Chế tạo'] : ['CAD', 'Materials', 'Manufacturing']
    },
    {
      name: lng === 'vi' ? 'Đề thi Robotics cơ bản' : 'Basic Robotics Test',
      duration: '120 phút',
      questions: 30,
      difficulty: lng === 'vi' ? 'Trung bình' : 'Medium',
      topics: lng === 'vi' ? ['Cảm biến', 'Điều khiển', 'Lập trình'] : ['Sensors', 'Control', 'Programming']
    },
    {
      name: lng === 'vi' ? 'Đề thi Điện tử ứng dụng' : 'Applied Electronics Test',
      duration: '90 phút',
      questions: 35,
      difficulty: lng === 'vi' ? 'Trung bình' : 'Medium',
      topics: lng === 'vi' ? ['Mạch số', 'Vi xử lý', 'IoT'] : ['Digital Circuits', 'Microprocessors', 'IoT']
    }
  ];

  const getDifficultyColor = (difficulty) => {
    if (difficulty === 'Khó' || difficulty === 'Hard') return 'text-red-600 bg-red-100';
    if (difficulty === 'Trung bình' || difficulty === 'Medium') return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">⚙️</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {lng === 'vi' ? 'Đề Thi Kỹ Thuật' : 'Engineering Tests'}
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto">
            {lng === 'vi' 
              ? 'Thiết kế, Chế tạo và Công nghệ Robotics' 
              : 'Design, Manufacturing and Robotics Technology'
            }
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Subject Info */}
        <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-8 mb-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-orange-800 mb-4">
              {lng === 'vi' ? 'Kỹ Thuật' : 'Engineering'}
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              {lng === 'vi' 
                ? 'Ứng dụng khoa học để giải quyết các vấn đề thực tế'
                : 'Apply science to solve real-world problems'
              }
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-orange-600">3</div>
                <div className="text-gray-600">{lng === 'vi' ? 'Chuyên ngành' : 'Specializations'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-orange-600">90-150</div>
                <div className="text-gray-600">{lng === 'vi' ? 'Phút làm bài' : 'Minutes'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-orange-600">25-35</div>
                <div className="text-gray-600">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tests Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tests.map((test, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-t-2xl">
                <h3 className="text-xl font-bold mb-2">{test.name}</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {test.duration}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {test.questions} {lng === 'vi' ? 'câu' : 'questions'}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(test.difficulty)}`}>
                    {lng === 'vi' ? 'Độ khó: ' : 'Difficulty: '}{test.difficulty}
                  </span>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {lng === 'vi' ? 'Chủ đề:' : 'Topics:'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {test.topics.map((topic, topicIndex) => (
                      <span
                        key={topicIndex}
                        className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded-xl font-semibold transition-colors duration-300">
                    {lng === 'vi' ? 'Làm bài thi' : 'Take Test'}
                  </button>
                  <button className="w-full border-2 border-orange-300 hover:border-orange-400 text-orange-700 py-3 px-4 rounded-xl font-semibold transition-colors duration-300">
                    {lng === 'vi' ? 'Xem đáp án' : 'View Answers'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <svg className="w-8 h-8 text-orange-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            {lng === 'vi' ? 'Mẹo làm bài Kỹ thuật' : 'Engineering Test Tips'}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <ul className="space-y-3">
              {lng === 'vi' ? (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Nắm vững các nguyên lý kỹ thuật cơ bản
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Thực hành với các phần mềm thiết kế
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Hiểu rõ tính chất vật liệu và ứng dụng
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Master basic engineering principles
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Practice with design software
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Understand material properties and applications
                  </li>
                </>
              )}
            </ul>
            <ul className="space-y-3">
              {lng === 'vi' ? (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Phân tích bài toán một cách hệ thống
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Tính toán chính xác và kiểm tra kết quả
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Áp dụng tiêu chuẩn kỹ thuật quốc tế
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Analyze problems systematically
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Calculate accurately and verify results
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Apply international engineering standards
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
