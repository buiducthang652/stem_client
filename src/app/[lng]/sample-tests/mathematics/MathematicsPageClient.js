'use client';

export default function MathematicsPageClient({ lng }) {
  const tests = [
    {
      name: lng === 'vi' ? 'Đề thi Toán - Mẫu 1' : 'Math Test - Sample 1',
      duration: '120 phút',
      questions: 50,
      difficulty: lng === 'vi' ? 'Khó' : 'Hard',
      topics: lng === 'vi' ? ['Đại số', 'Hình học', 'Xác suất'] : ['Algebra', 'Geometry', 'Probability']
    },
    {
      name: lng === 'vi' ? 'Đề thi Toán - Mẫu 2' : 'Math Test - Sample 2',
      duration: '120 phút',
      questions: 45,
      difficulty: lng === 'vi' ? 'Trung bình' : 'Medium',
      topics: lng === 'vi' ? ['Giải tích', 'Số học', 'Logic'] : ['Calculus', 'Arithmetic', 'Logic']
    },
    {
      name: lng === 'vi' ? 'Đề thi Toán - Mẫu 3' : 'Math Test - Sample 3',
      duration: '90 phút',
      questions: 40,
      difficulty: lng === 'vi' ? 'Dễ' : 'Easy',
      topics: lng === 'vi' ? ['Cơ bản', 'Ứng dụng', 'Thực hành'] : ['Fundamentals', 'Applications', 'Practice']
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
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">📐</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {lng === 'vi' ? 'Đề Thi Toán Học' : 'Mathematics Tests'}
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto">
            {lng === 'vi' 
              ? 'Kiểm tra kiến thức Đại số, Hình học và Giải tích' 
              : 'Test your knowledge in Algebra, Geometry and Calculus'
            }
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Subject Info */}
        <div className="bg-purple-50 border-2 border-purple-200 rounded-3xl p-8 mb-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">
              {lng === 'vi' ? 'Toán Học' : 'Mathematics'}
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              {lng === 'vi' 
                ? 'Môn học cơ bản phát triển tư duy logic và khả năng giải quyết vấn đề'
                : 'Fundamental subject developing logical thinking and problem-solving skills'
              }
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-purple-600">3</div>
                <div className="text-gray-600">{lng === 'vi' ? 'Đề thi mẫu' : 'Sample Tests'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-purple-600">90-120</div>
                <div className="text-gray-600">{lng === 'vi' ? 'Phút làm bài' : 'Minutes'}</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-purple-600">40-50</div>
                <div className="text-gray-600">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tests Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tests.map((test, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-t-2xl">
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
                        className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-xl font-semibold transition-colors duration-300">
                    {lng === 'vi' ? 'Làm bài thi' : 'Take Test'}
                  </button>
                  <button className="w-full border-2 border-purple-300 hover:border-purple-400 text-purple-700 py-3 px-4 rounded-xl font-semibold transition-colors duration-300">
                    {lng === 'vi' ? 'Xem đáp án' : 'View Answers'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 border border-purple-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <svg className="w-8 h-8 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            {lng === 'vi' ? 'Mẹo làm bài Toán' : 'Math Test Tips'}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <ul className="space-y-3">
              {lng === 'vi' ? (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Đọc kỹ đề bài và xác định dạng toán cần giải
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Vẽ hình minh họa cho các bài hình học
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Kiểm tra lại kết quả bằng cách thế ngược
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Read problems carefully and identify the type
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Draw diagrams for geometry problems
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Verify answers by substitution
                  </li>
                </>
              )}
            </ul>
            <ul className="space-y-3">
              {lng === 'vi' ? (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Ghi nhớ các công thức cơ bản
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Làm từ dễ đến khó để tiết kiệm thời gian
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Trình bày bài giải rõ ràng, logic
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Memorize basic formulas
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Start with easier problems first
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Show your work clearly and logically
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
