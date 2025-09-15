'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HighschoolPageClient({ lng }) {
  const [selectedSubject, setSelectedSubject] = useState(null)

  const subjects = [
    {
      id: 'math',
      name: lng === 'vi' ? 'Toán học' : 'Mathematics',
      icon: '∫',
      color: 'from-blue-500 to-indigo-500',
      description: lng === 'vi'
        ? 'Giải tích, hình học không gian, tổ hợp'
        : 'Calculus, solid geometry, combinatorics',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Đạo hàm của hàm số f(x) = x³ - 3x² + 2x - 1 là:' : 'The derivative of f(x) = x³ - 3x² + 2x - 1 is:',
          options: ['3x² - 6x + 2', '3x² - 3x + 2', 'x² - 6x + 2', '3x² - 6x + 1'],
          correct: 0,
          explanation: lng === 'vi' ? "f'(x) = 3x² - 6x + 2 (áp dụng quy tắc đạo hàm)" : "f'(x) = 3x² - 6x + 2 (applying derivative rules)"
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Tích phân ∫(2x + 3)dx từ 0 đến 2 bằng:' : 'The integral ∫(2x + 3)dx from 0 to 2 equals:',
          options: ['8', '10', '12', '14'],
          correct: 1,
          explanation: lng === 'vi' ? '∫(2x + 3)dx = x² + 3x. Tính từ 0 đến 2: (4 + 6) - (0) = 10' : '∫(2x + 3)dx = x² + 3x. From 0 to 2: (4 + 6) - (0) = 10'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'Số cách chọn 3 người từ 10 người là:' : 'The number of ways to choose 3 people from 10 people is:',
          options: ['120', '720', '30', '1000'],
          correct: 0,
          explanation: lng === 'vi' ? 'C(10,3) = 10!/(3!×7!) = 120' : 'C(10,3) = 10!/(3!×7!) = 120'
        },
        {
          id: 4,
          question: lng === 'vi' ? 'Thể tích hình cầu bán kính R là:' : 'The volume of a sphere with radius R is:',
          options: ['4πR³/3', 'πR³', '2πR³', 'πR²'],
          correct: 0,
          explanation: lng === 'vi' ? 'Công thức thể tích hình cầu: V = 4πR³/3' : 'Formula for sphere volume: V = 4πR³/3'
        }
      ]
    },
    {
      id: 'science',
      name: lng === 'vi' ? 'Khoa học' : 'Science',
      icon: '⚛️',
      color: 'from-green-500 to-emerald-500',
      description: lng === 'vi'
        ? 'Vật lý nâng cao, hóa học hữu cơ, sinh học phân tử'
        : 'Advanced physics, organic chemistry, molecular biology',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Theo thuyết tương đối Einstein, năng lượng toàn phần của vật có khối lượng m là:' : 'According to Einstein\'s relativity theory, the total energy of an object with mass m is:',
          options: ['E = mc', 'E = mc²', 'E = m²c', 'E = m/c²'],
          correct: 1,
          explanation: lng === 'vi' ? 'Công thức nổi tiếng của Einstein: E = mc²' : "Einstein's famous formula: E = mc²"
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Công thức phân tử của glucose là:' : 'The molecular formula of glucose is:',
          options: ['C₆H₁₂O₆', 'C₆H₁₀O₅', 'C₁₂H₂₂O₁₁', 'C₆H₆O₆'],
          correct: 0,
          explanation: lng === 'vi' ? 'Glucose có công thức phân tử C₆H₁₂O₆' : 'Glucose has the molecular formula C₆H₁₂O₆'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'DNA được cấu tạo từ những nucleotide nào?' : 'DNA is composed of which nucleotides?',
          options: [
            'A, T, G, C',
            'A, U, G, C', 
            'A, T, G, U',
            'T, U, G, C'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'DNA gồm 4 loại nucleotide: Adenine (A), Thymine (T), Guanine (G), Cytosine (C)' : 'DNA consists of 4 nucleotides: Adenine (A), Thymine (T), Guanine (G), Cytosine (C)'
        },
        {
          id: 4,
          question: lng === 'vi' ? 'Định luật bảo toàn năng lượng phát biểu:' : 'The law of conservation of energy states:',
          options: [
            lng === 'vi' ? 'Năng lượng luôn tăng' : 'Energy always increases',
            lng === 'vi' ? 'Năng lượng không thể tạo ra hoặc hủy diệt, chỉ chuyển đổi' : 'Energy cannot be created or destroyed, only transformed',
            lng === 'vi' ? 'Năng lượng luôn giảm' : 'Energy always decreases',
            lng === 'vi' ? 'Năng lượng không đổi theo thời gian' : 'Energy is constant over time'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Định luật bảo toàn năng lượng: năng lượng không thể tạo ra hoặc hủy diệt, chỉ có thể chuyển đổi từ dạng này sang dạng khác' : 'Conservation of energy: energy cannot be created or destroyed, only transformed from one form to another'
        }
      ]
    },
    {
      id: 'technology',
      name: lng === 'vi' ? 'Công nghệ' : 'Technology',
      icon: '🔬',
      color: 'from-purple-500 to-pink-500',
      description: lng === 'vi'
        ? 'Lập trình nâng cao, AI, khoa học dữ liệu'
        : 'Advanced programming, AI, data science',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Trong khoa học máy tính, độ phức tạp thời gian O(n²) có nghĩa là:' : 'In computer science, O(n²) time complexity means:',
          options: [
            lng === 'vi' ? 'Thời gian chạy tăng tuyến tính' : 'Runtime increases linearly',
            lng === 'vi' ? 'Thời gian chạy tăng theo bình phương kích thước dữ liệu' : 'Runtime increases quadratically with data size',
            lng === 'vi' ? 'Thời gian chạy không đổi' : 'Runtime is constant',
            lng === 'vi' ? 'Thời gian chạy tăng theo logarit' : 'Runtime increases logarithmically'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'O(n²) nghĩa là thời gian thực hiện tăng theo bình phương của kích thước đầu vào' : 'O(n²) means execution time increases quadratically with input size'
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Machine Learning được phân loại chính thành mấy nhóm?' : 'Machine Learning is mainly classified into how many groups?',
          options: ['2', '3', '4', '5'],
          correct: 1,
          explanation: lng === 'vi' ? '3 nhóm chính: Supervised Learning, Unsupervised Learning, Reinforcement Learning' : '3 main groups: Supervised Learning, Unsupervised Learning, Reinforcement Learning'
        },
        {
          id: 3,
          question: lng === 'vi' ? 'Blockchain sử dụng thuật toán nào để đảm bảo tính toàn vẹn dữ liệu?' : 'Which algorithm does blockchain use to ensure data integrity?',
          options: ['MD5', 'SHA-256', 'AES', 'RSA'],
          correct: 1,
          explanation: lng === 'vi' ? 'Blockchain sử dụng SHA-256 để tạo hash và đảm bảo tính toàn vẹn' : 'Blockchain uses SHA-256 for hashing and ensuring integrity'
        },
        {
          id: 4,
          question: lng === 'vi' ? 'Trong lập trình hướng đối tượng, tính đóng gói (Encapsulation) là:' : 'In object-oriented programming, encapsulation is:',
          options: [
            lng === 'vi' ? 'Khả năng kế thừa từ lớp cha' : 'Ability to inherit from parent class',
            lng === 'vi' ? 'Che giấu chi tiết bên trong và chỉ cung cấp giao diện cần thiết' : 'Hiding internal details and providing only necessary interface',
            lng === 'vi' ? 'Khả năng tạo nhiều đối tượng từ một lớp' : 'Ability to create multiple objects from one class',
            lng === 'vi' ? 'Khả năng thay đổi hành vi của phương thức' : 'Ability to change method behavior'
          ],
          correct: 1,
          explanation: lng === 'vi' ? 'Encapsulation là việc che giấu chi tiết triển khai bên trong và chỉ cung cấp giao diện công khai cần thiết' : 'Encapsulation is hiding internal implementation details and providing only necessary public interface'
        }
      ]
    },
    {
      id: 'engineering',
      name: lng === 'vi' ? 'Kỹ thuật' : 'Engineering',
      icon: '🏗️',
      color: 'from-orange-500 to-red-500',
      description: lng === 'vi'
        ? 'Kỹ thuật điện, cơ khí, xây dựng nâng cao'
        : 'Electrical, mechanical, advanced construction engineering',
      questions: [
        {
          id: 1,
          question: lng === 'vi' ? 'Định luật Ohm phát biểu mối quan hệ giữa:' : 'Ohm\'s law states the relationship between:',
          options: [
            lng === 'vi' ? 'Điện áp, dòng điện và điện trở' : 'Voltage, current and resistance',
            lng === 'vi' ? 'Công suất và năng lượng' : 'Power and energy',
            lng === 'vi' ? 'Tần số và chu kỳ' : 'Frequency and period',
            lng === 'vi' ? 'Từ trường và điện trường' : 'Magnetic and electric fields'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'Định luật Ohm: V = I × R (Điện áp = Dòng điện × Điện trở)' : "Ohm's law: V = I × R (Voltage = Current × Resistance)"
        },
        {
          id: 2,
          question: lng === 'vi' ? 'Trong cơ học vật liệu, modun đàn hồi Young (E) được định nghĩa là:' : 'In material mechanics, Young\'s modulus (E) is defined as:',
          options: [
            lng === 'vi' ? 'Tỷ số giữa ứng suất và biến dạng' : 'Ratio of stress to strain',
            lng === 'vi' ? 'Lực tối đa vật liệu có thể chịu' : 'Maximum force material can withstand',
            lng === 'vi' ? 'Khối lượng riêng của vật liệu' : 'Density of material',
            lng === 'vi' ? 'Độ dẻo của vật liệu' : 'Ductility of material'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'Modun đàn hồi Young E = σ/ε (ứng suất/biến dạng)' : "Young's modulus E = σ/ε (stress/strain)"
        },
        {
          id: 3,
          question: lng === 'vi' ? 'Trong kỹ thuật điều khiển, bộ điều khiển PID bao gồm:' : 'In control engineering, a PID controller includes:',
          options: [
            'Proportional, Integral, Derivative',
            'Power, Input, Display',
            'Pulse, Interval, Duration',
            'Process, Interface, Data'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'PID = Proportional (Tỷ lệ) + Integral (Tích phân) + Derivative (Đạo hàm)' : 'PID = Proportional + Integral + Derivative'
        },
        {
          id: 4,
          question: lng === 'vi' ? 'Hiệu suất của động cơ nhiệt lý tưởng Carnot phụ thuộc vào:' : 'The efficiency of an ideal Carnot heat engine depends on:',
          options: [
            lng === 'vi' ? 'Nhiệt độ nguồn nóng và nguồn lạnh' : 'Hot and cold reservoir temperatures',
            lng === 'vi' ? 'Áp suất làm việc' : 'Working pressure',
            lng === 'vi' ? 'Loại nhiên liệu sử dụng' : 'Type of fuel used',
            lng === 'vi' ? 'Tốc độ quay của động cơ' : 'Engine rotation speed'
          ],
          correct: 0,
          explanation: lng === 'vi' ? 'Hiệu suất Carnot: η = 1 - Tc/Th (Tc: nhiệt độ nguồn lạnh, Th: nhiệt độ nguồn nóng)' : 'Carnot efficiency: η = 1 - Tc/Th (Tc: cold temperature, Th: hot temperature)'
        }
      ]
    }
  ]

  const QuizComponent = ({ subject }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState({})
    const [showResults, setShowResults] = useState(false)
    const [timeLeft, setTimeLeft] = useState(45 * 60) // 45 minutes in seconds

    useEffect(() => {
      if (timeLeft > 0 && !showResults) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
        return () => clearTimeout(timer)
      } else if (timeLeft === 0) {
        setShowResults(true)
      }
    }, [timeLeft, showResults])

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
              {percentage >= 85 ? '🏆' : percentage >= 70 ? '🎉' : percentage >= 50 ? '📚' : '💪'}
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
                ? percentage >= 85 ? 'Xuất sắc! Bạn đã thành thạo kiến thức cấp THPT.' 
                  : percentage >= 70 ? 'Rất tốt! Bạn có nền tảng vững chắc.'
                  : percentage >= 50 ? 'Khá! Cần ôn tập thêm để hoàn thiện.'
                  : 'Cần cố gắng nhiều hơn. Hãy ôn tập kỹ và thử lại!'
                : percentage >= 85 ? 'Excellent! You have mastered high school level knowledge.'
                  : percentage >= 70 ? 'Very good! You have a solid foundation.'
                  : percentage >= 50 ? 'Good! Need more practice to perfect.'
                  : 'Need more effort. Study thoroughly and try again!'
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
              <div className={`text-sm font-medium ${timeLeft < 300 ? 'text-red-600' : 'text-orange-600'}`}>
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-28 h-28 border-2 border-white rounded-lg transform rotate-12"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-white rounded-full"></div>
          <div className="absolute top-32 right-32 w-20 h-20 border-2 border-white transform rotate-45"></div>
          <div className="absolute bottom-32 left-32 w-16 h-16 border-2 border-white transform rotate-12"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="text-6xl mb-6">🚀</div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {lng === 'vi' ? 'Đề thi minh họa - THPT' : 'Sample Tests - High School'}
          </h1>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            {lng === 'vi'
              ? 'Dành cho học sinh lớp 10-12 với 30 câu hỏi trong 45 phút'
              : 'For grades 10-12 students with 30 questions in 45 minutes'
            }
          </p>
          
          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold mb-1">30</div>
                <div className="text-purple-100 text-sm">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">45</div>
                <div className="text-purple-100 text-sm">{lng === 'vi' ? 'Phút' : 'Minutes'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">4</div>
                <div className="text-purple-100 text-sm">{lng === 'vi' ? 'Lĩnh vực' : 'Subjects'}</div>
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
                ? 'Thử thách với các câu hỏi ở trình độ đại học'
                : 'Challenge yourself with university-level questions'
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
