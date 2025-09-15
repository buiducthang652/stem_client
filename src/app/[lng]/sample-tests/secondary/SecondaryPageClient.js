'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SecondaryPageClient({ lng }) {
  const [selectedSubject, setSelectedSubject] = useState(null)

  const subjects = [
    {
      id: 'math',
      name: lng === 'vi' ? 'Toán học' : 'Mathematics',
      icon: '📐',
      color: 'from-blue-500 to-indigo-500',
      description: lng === 'vi'
        ? 'Đại số, hình học, xác suất thống kê'
        : 'Algebra, geometry, probability and statistics',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Giải phương trình: 2x + 5 = 15' : 'Solve the equation: 2x + 5 = 15',
          options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
          correct: 1,
          explanation: lng === 'vi' ? '2x = 15 - 5 = 10, nên x = 5' : '2x = 15 - 5 = 10, so x = 5'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Diện tích hình vuông có cạnh 6cm là:' : 'The area of a square with side 6cm is:',
          options: ['24 cm²', '36 cm²', '48 cm²', '60 cm²'],
          correct: 1,
          explanation: lng === 'vi' ? 'Diện tích = cạnh × cạnh = 6 × 6 = 36 cm²' : 'Area = side × side = 6 × 6 = 36 cm²'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'Xác suất tung đồng xu được mặt ngửa là:' : 'The probability of getting heads when flipping a coin is:',
          options: ['1/4', '1/2', '3/4', '1'],
          correct: 1,
          explanation: lng === 'vi' ? 'Có 2 khả năng: ngửa hoặc sấp, nên xác suất ngửa = 1/2' : 'There are 2 possibilities: heads or tails, so probability of heads = 1/2'
        }
      ]
    },
    {
      id: 'science',
      name: lng === 'vi' ? 'Khoa học' : 'Science',
      icon: '🔬',
      color: 'from-green-500 to-emerald-500',
      description: lng === 'vi'
        ? 'Vật lý, hóa học, sinh học cơ bản'
        : 'Basic physics, chemistry, biology',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Công thức hóa học của nước là:' : 'The chemical formula of water is:',
          options: ['CO₂', 'H₂O', 'NaCl', 'O₂'],
          correct: 1,
          explanation: lng === 'vi' ? 'Nước gồm 2 nguyên tử hidro và 1 nguyên tử oxy: H₂O' : 'Water consists of 2 hydrogen atoms and 1 oxygen atom: H₂O'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Vận tốc ánh sáng trong chân không là:' : 'The speed of light in vacuum is:',
          options: ['300,000 km/s', '30,000 km/s', '3,000 km/s', '300 km/s'],
          correct: 0,
          explanation: lng === 'vi' ? 'Vận tốc ánh sáng trong chân không là 300,000 km/s' : 'The speed of light in vacuum is 300,000 km/s'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'Quá trình quang hợp xảy ra ở đâu trong tế bào thực vật?' : 'Where does photosynthesis occur in plant cells?',
          options: [
            lng === 'vi' ? 'Nhân tế bào' : 'Nucleus',
            lng === 'vi' ? 'Lục lạp' : 'Chloroplast',
            lng === 'vi' ? 'Ti thể' : 'Mitochondria',
            lng === 'vi' ? 'Thành tế bào' : 'Cell wall'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Quang hợp xảy ra trong lục lạp chứa diệp lục' : 'Photosynthesis occurs in chloroplasts containing chlorophyll'
        }
      ]
    },
    {
      id: 'technology',
      name: lng === 'vi' ? 'Công nghệ' : 'Technology',
      icon: '💻',
      color: 'from-purple-500 to-pink-500',
      description: lng === 'vi'
        ? 'Lập trình cơ bản, mạng máy tính, phần mềm'
        : 'Basic programming, computer networks, software',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'HTML là viết tắt của:' : 'HTML stands for:',
          options: [
            'Hyper Text Markup Language',
            'High Tech Modern Language',
            'Home Tool Markup Language',
            'Hyperlink and Text Markup Language'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'HTML là HyperText Markup Language - ngôn ngữ đánh dấu siêu văn bản' : 'HTML is HyperText Markup Language'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Đơn vị đo dung lượng bộ nhớ lớn nhất là:' : 'The largest unit of memory capacity is:',
          options: ['Megabyte (MB)', 'Gigabyte (GB)', 'Terabyte (TB)', 'Kilobyte (KB)'],
          correct: 2,
          explanation: lng === 'vi' ? 'Thứ tự từ nhỏ đến lớn: KB < MB < GB < TB' : 'Order from smallest to largest: KB < MB < GB < TB'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'WWW là viết tắt của:' : 'WWW stands for:',
          options: [
            'World Wide Web',
            'World Wide Window',
            'World Wide Work',
            'World Wide Wire'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'WWW là World Wide Web - mạng lưới toàn cầu' : 'WWW is World Wide Web'
        }
      ]
    },
    {
      id: 'engineering',
      name: lng === 'vi' ? 'Kỹ thuật' : 'Engineering',
      icon: '⚙️',
      color: 'from-orange-500 to-red-500',
      description: lng === 'vi'
        ? 'Cơ học, điện tử, thiết kế kỹ thuật'
        : 'Mechanics, electronics, engineering design',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Đòn bẩy loại 1 có đặc điểm:' : 'A first-class lever has the characteristic:',
          options: [
            lng === 'vi' ? 'Điểm tựa nằm giữa lực tác dụng và trọng tải' : 'Fulcrum between effort and load',
            lng === 'vi' ? 'Trọng tải nằm giữa điểm tựa và lực tác dụng' : 'Load between fulcrum and effort',
            lng === 'vi' ? 'Lực tác dụng nằm giữa điểm tựa và trọng tải' : 'Effort between fulcrum and load',
            lng === 'vi' ? 'Không có điểm tựa' : 'No fulcrum'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'Đòn bẩy loại 1: điểm tựa ở giữa (như cân đòn)' : 'First-class lever: fulcrum in the middle (like a seesaw)'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Điện trở được đo bằng đơn vị:' : 'Resistance is measured in:',
          options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'],
          correct: 2,
          explanation: lng === 'vi' ? 'Điện trở được đo bằng Ohm (Ω)' : 'Resistance is measured in Ohms (Ω)'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'Nguyên lý hoạt động của động cơ điện dựa trên:' : 'The operating principle of electric motors is based on:',
          options: [
            lng === 'vi' ? 'Cảm ứng điện từ' : 'Electromagnetic induction',
            lng === 'vi' ? 'Hiệu ứng nhiệt điện' : 'Thermoelectric effect',
            lng === 'vi' ? 'Áp suất thủy tĩnh' : 'Hydrostatic pressure',
            lng === 'vi' ? 'Năng lượng hạt nhân' : 'Nuclear energy'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'Động cơ điện hoạt động dựa trên nguyên lý cảm ứng điện từ' : 'Electric motors work based on electromagnetic induction'
        }
      ]
    }
  ]

  const QuizComponent = ({ subject }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState({})
    const [showResults, setShowResults] = useState(false)
    const [timeLeft, setTimeLeft] = useState(45 * 60) // 45 minutes in seconds

    const handleAnswer = (questionId, answerIndex) => {
      setAnswers(prev => ({
        ...prev,
        [questionId]: answerIndex
      }))
    }

    const nextQuestion = () => {
      if (currentQuestion < subject.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setShowResults(true)
      }
    }

    const calculateScore = () => {
      let correct = 0
      subject.questions.forEach(q => {
        if (answers[q.id] === q.correct) {
          correct++
        }
      })
      return correct
    }

    const formatTime = (seconds) => {
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = seconds % 60
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
    }

    if (showResults) {
      const score = calculateScore()
      const percentage = Math.round((score / subject.questions.length) * 100)
      
      return (
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">
              {percentage >= 80 ? '🎉' : percentage >= 60 ? '😊' : '📚'}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {lng === 'vi' ? 'Kết quả bài thi' : 'Test Results'}
            </h3>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {score}/{subject.questions.length}
            </div>
            <div className="text-lg text-gray-600">
              {lng === 'vi' ? `Điểm: ${percentage}%` : `Score: ${percentage}%`}
            </div>
            <div className="text-sm text-gray-500 mt-2">
              {lng === 'vi' 
                ? percentage >= 80 ? 'Xuất sắc! Bạn đã nắm vững kiến thức.' 
                  : percentage >= 60 ? 'Tốt! Cần ôn luyện thêm một chút.'
                  : 'Cần cố gắng nhiều hơn. Hãy ôn tập và thử lại!'
                : percentage >= 80 ? 'Excellent! You have mastered the knowledge.'
                  : percentage >= 60 ? 'Good! Need a bit more practice.'
                  : 'Need more effort. Study and try again!'
              }
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {subject.questions.map((question, index) => (
              <div key={question.id} className="p-4 border rounded-lg">
                <p className="font-medium mb-2">{question.question}</p>
                <p className="text-sm text-gray-600 mb-2">
                  {lng === 'vi' ? 'Đáp án của bạn: ' : 'Your answer: '}
                  <span className={answers[question.id] === question.correct ? 'text-green-600' : 'text-red-600'}>
                    {question.options[answers[question.id]] || (lng === 'vi' ? 'Không trả lời' : 'No answer')}
                  </span>
                </p>
                <p className="text-sm text-green-600">
                  {lng === 'vi' ? 'Đáp án đúng: ' : 'Correct answer: '}
                  {question.options[question.correct]}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {question.explanation}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setCurrentQuestion(0)
                setAnswers({})
                setShowResults(false)
                setTimeLeft(45 * 60)
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {lng === 'vi' ? 'Làm lại' : 'Try Again'}
            </button>
            <button
              onClick={() => setSelectedSubject(null)}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              {lng === 'vi' ? 'Chọn môn khác' : 'Choose Another Subject'}
            </button>
          </div>
        </div>
      )
    }

    const question = subject.questions[currentQuestion]

    return (
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">{subject.name}</h3>
            <div className="flex items-center gap-4">
              <div className="text-sm text-orange-600 font-medium">
                ⏰ {formatTime(timeLeft)}
              </div>
              <span className="text-sm text-gray-500">
                {currentQuestion + 1}/{subject.questions.length}
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / subject.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-lg font-medium text-gray-900 mb-6">
            {question.question}
          </h4>
          
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(question.id, index)}
                className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
                  answers[question.id] === index
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="font-medium mr-3">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setSelectedSubject(null)}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            {lng === 'vi' ? 'Quay lại' : 'Back'}
          </button>
          
          <button
            onClick={nextQuestion}
            disabled={answers[question.id] === undefined}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === subject.questions.length - 1 
              ? (lng === 'vi' ? 'Kết thúc' : 'Finish')
              : (lng === 'vi' ? 'Tiếp theo' : 'Next')
            }
          </button>
        </div>
      </div>
    )
  }

  if (selectedSubject) {
    // Redirect to external site instead of showing quiz
    window.open('https://cst.hnue.edu.vn', '_blank');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-24 h-24 border-2 border-white rounded-lg transform rotate-12"></div>
          <div className="absolute bottom-20 right-20 w-20 h-20 border-2 border-white rounded-full"></div>
          <div className="absolute top-32 right-32 w-16 h-16 border-2 border-white transform rotate-45"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-6xl mb-6">🎓</div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {lng === 'vi' ? 'Đề thi minh họa - THCS' : 'Sample Tests - Secondary School'}
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {lng === 'vi'
              ? 'Dành cho học sinh lớp 6-9 với 30 câu hỏi trong 45 phút'
              : 'For grades 6-9 students with 30 questions in 45 minutes'
            }
          </p>
          
          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold mb-1">30</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">45</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Phút' : 'Minutes'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">4</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Lĩnh vực' : 'Subjects'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {lng === 'vi' ? 'Chọn lĩnh vực STEM' : 'Choose STEM Subject'}
            </h2>
            <p className="text-lg text-gray-600">
              {lng === 'vi'
                ? 'Thử thách bản thân với các câu hỏi nâng cao hơn'
                : 'Challenge yourself with more advanced questions'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {subjects.map((subject) => (
              <a
                key={subject.id}
                href="https://cst.hnue.edu.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 p-6 text-center block"
              >
                <div className={`h-2 bg-gradient-to-r ${subject.color} rounded-t-2xl -mx-6 -mt-6 mb-6`}></div>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {subject.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {subject.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {subject.description}
                </p>
                <div className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${subject.color} text-white rounded-full font-semibold text-sm`}>
                  {lng === 'vi' ? 'Xem thêm' : 'Learn More'}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4 text-center">
          <Link
            href={`/${lng}/sample-tests`}
            className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            {lng === 'vi' ? 'Quay lại chọn cấp học' : 'Back to Education Levels'}
          </Link>
        </div>
      </section>
    </div>
  )
}
