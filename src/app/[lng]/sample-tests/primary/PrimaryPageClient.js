'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function PrimaryPageClient({ lng }) {
  const [selectedSubject, setSelectedSubject] = useState(null)

  const subjects = [
    {
      id: 'math',
      name: lng === 'vi' ? 'Toán học' : 'Mathematics',
      icon: '🧮',
      color: 'from-blue-500 to-indigo-500',
      description: lng === 'vi'
        ? 'Đếm số, phép tính cơ bản, hình học đơn giản'
        : 'Counting, basic arithmetic, simple geometry',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? '2 + 3 = ?' : '2 + 3 = ?',
          options: ['4', '5', '6', '7'],
          correct: 1,
          explanation: lng === 'vi' ? '2 + 3 = 5' : '2 + 3 = 5'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Hình nào có 3 cạnh?' : 'Which shape has 3 sides?',
          options: [
            lng === 'vi' ? 'Hình vuông' : 'Square',
            lng === 'vi' ? 'Hình tam giác' : 'Triangle', 
            lng === 'vi' ? 'Hình tròn' : 'Circle',
            lng === 'vi' ? 'Hình chữ nhật' : 'Rectangle'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Hình tam giác có 3 cạnh' : 'Triangle has 3 sides'
        }
      ]
    },
    {
      id: 'science',
      name: lng === 'vi' ? 'Khoa học' : 'Science',
      icon: '🧪',
      color: 'from-green-500 to-emerald-500',
      description: lng === 'vi'
        ? 'Tự nhiên xung quanh, động vật, thực vật'
        : 'Nature around us, animals, plants',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Mặt trời mọc ở hướng nào?' : 'Where does the sun rise?',
          options: [
            lng === 'vi' ? 'Hướng Bắc' : 'North',
            lng === 'vi' ? 'Hướng Nam' : 'South',
            lng === 'vi' ? 'Hướng Đông' : 'East',
            lng === 'vi' ? 'Hướng Tây' : 'West'
          ],
          correct: 2,
          explanation: lng === 'vi' ? 'Mặt trời mọc ở hướng Đông' : 'The sun rises in the East'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Cây cần gì để sống?' : 'What do plants need to live?',
          options: [
            lng === 'vi' ? 'Chỉ cần nước' : 'Only water',
            lng === 'vi' ? 'Ánh sáng, nước và không khí' : 'Light, water and air',
            lng === 'vi' ? 'Chỉ cần ánh sáng' : 'Only light',
            lng === 'vi' ? 'Chỉ cần đất' : 'Only soil'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Cây cần ánh sáng, nước và không khí để sống' : 'Plants need light, water and air to live'
        }
      ]
    },
    {
      id: 'technology',
      name: lng === 'vi' ? 'Công nghệ' : 'Technology',
      icon: '💻',
      color: 'from-purple-500 to-pink-500',
      description: lng === 'vi'
        ? 'Máy tính, thiết bị điện tử cơ bản'
        : 'Computers, basic electronic devices',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Thiết bị nào dùng để gọi điện?' : 'Which device is used to make phone calls?',
          options: [
            lng === 'vi' ? 'Máy tính' : 'Computer',
            lng === 'vi' ? 'Điện thoại' : 'Phone',
            lng === 'vi' ? 'Tivi' : 'TV',
            lng === 'vi' ? 'Radio' : 'Radio'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Điện thoại dùng để gọi điện' : 'Phone is used to make phone calls'
        }
      ]
    },
    {
      id: 'engineering',
      name: lng === 'vi' ? 'Kỹ thuật' : 'Engineering',
      icon: '⚙️',
      color: 'from-orange-500 to-red-500',
      description: lng === 'vi'
        ? 'Xây dựng, máy móc đơn giản'
        : 'Building, simple machines',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Máy nào giúp nâng vật nặng?' : 'Which machine helps lift heavy objects?',
          options: [
            lng === 'vi' ? 'Kéo' : 'Scissors',
            lng === 'vi' ? 'Ròng rọc' : 'Pulley',
            lng === 'vi' ? 'Thước kẻ' : 'Ruler',
            lng === 'vi' ? 'Bút chì' : 'Pencil'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Ròng rọc giúp nâng vật nặng dễ dàng hơn' : 'Pulley helps lift heavy objects more easily'
        }
      ]
    }
  ]

  const QuizComponent = ({ subject }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState({})
    const [showResults, setShowResults] = useState(false)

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

    if (showResults) {
      const score = calculateScore()
      const percentage = Math.round((score / subject.questions.length) * 100)
      
      return (
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">
              {percentage >= 80 ? '🎉' : percentage >= 60 ? '😊' : '😅'}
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
            <span className="text-sm text-gray-500">
              {currentQuestion + 1}/{subject.questions.length}
            </span>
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-16 h-16 border-2 border-white transform rotate-45"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-6xl mb-6">🌱</div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {lng === 'vi' ? 'Đề thi minh họa - Tiểu học' : 'Sample Tests - Primary School'}
          </h1>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            {lng === 'vi'
              ? 'Dành cho học sinh lớp 1-5 với 20 câu hỏi trong 30 phút'
              : 'For grades 1-5 students with 20 questions in 30 minutes'
            }
          </p>
          
          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold mb-1">20</div>
                <div className="text-green-100 text-sm">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">30</div>
                <div className="text-green-100 text-sm">{lng === 'vi' ? 'Phút' : 'Minutes'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">4</div>
                <div className="text-green-100 text-sm">{lng === 'vi' ? 'Lĩnh vực' : 'Subjects'}</div>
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
                ? 'Bắt đầu với lĩnh vực bạn muốn thử thách'
                : 'Start with the subject you want to challenge yourself'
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
