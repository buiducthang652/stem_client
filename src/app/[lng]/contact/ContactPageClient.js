'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function ContactPageClient({ lng }) {
  const pathname = usePathname()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-purple-400/20 rounded-full animate-ping"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-yellow-400 text-black px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wide">
                {lng === 'vi' ? 'Liên hệ' : 'Contact'}
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              📞 {lng === 'vi' ? 'LIÊN HỆ VỚI CHÚNG TÔI' : 'CONTACT US'}
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed mb-8">
              {lng === 'vi'
                ? 'Chúng tôi sẵn sàng hỗ trợ bạn mọi thắc mắc về HNUE Olympic STEM 2025'
                : 'We are ready to help you with any questions about HNUE Olympic STEM 2025'
              }
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {lng === 'vi' ? 'Gửi tin nhắn' : 'Send Message'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {lng === 'vi' ? 'Họ và tên' : 'Full Name'}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={lng === 'vi' ? 'Nhập họ và tên' : 'Enter your full name'}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={lng === 'vi' ? 'Nhập email' : 'Enter your email'}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {lng === 'vi' ? 'Số điện thoại' : 'Phone Number'}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={lng === 'vi' ? 'Nhập số điện thoại' : 'Enter your phone'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {lng === 'vi' ? 'Chủ đề' : 'Subject'}
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">{lng === 'vi' ? 'Chọn chủ đề' : 'Select subject'}</option>
                        <option value="registration">{lng === 'vi' ? 'Đăng ký tham gia' : 'Registration'}</option>
                        <option value="contest-rules">{lng === 'vi' ? 'Thể lệ cuộc thi' : 'Contest Rules'}</option>
                        <option value="technical-support">{lng === 'vi' ? 'Hỗ trợ kỹ thuật' : 'Technical Support'}</option>
                        <option value="other">{lng === 'vi' ? 'Khác' : 'Other'}</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {lng === 'vi' ? 'Tin nhắn' : 'Message'}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={lng === 'vi' ? 'Nhập tin nhắn của bạn...' : 'Enter your message...'}
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                  >
                    {lng === 'vi' ? 'Gửi tin nhắn' : 'Send Message'}
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    {lng === 'vi' ? 'Thông tin liên hệ' : 'Contact Information'}
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {lng === 'vi' ? 'Địa chỉ' : 'Address'}
                        </h3>
                        <p className="text-gray-600">
                          136 Xuân Thủy, Cầu Giấy, Hà Nội
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {lng === 'vi' ? 'Điện thoại' : 'Phone'}
                        </h3>
                        <p className="text-gray-600">024.3756.2201</p>
                        <p className="text-gray-600">0988.123.456</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                        <p className="text-gray-600">stem2025@hnue.edu.vn</p>
                        <p className="text-gray-600">info@hnue.edu.vn</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {lng === 'vi' ? 'Giờ làm việc' : 'Working Hours'}
                        </h3>
                        <p className="text-gray-600">
                          {lng === 'vi' ? 'Thứ 2 - Thứ 6: 8:00 - 17:00' : 'Monday - Friday: 8:00 - 17:00'}
                        </p>
                        <p className="text-gray-600">
                          {lng === 'vi' ? 'Thứ 7: 8:00 - 12:00' : 'Saturday: 8:00 - 12:00'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FAQ */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {lng === 'vi' ? 'Câu hỏi thường gặp' : 'Frequently Asked Questions'}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="border-b border-gray-200 pb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {lng === 'vi' ? 'Làm thế nào để đăng ký tham gia?' : 'How to register for the competition?'}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {lng === 'vi' 
                          ? 'Bạn có thể đăng ký trực tuyến trên website hoặc liên hệ trực tiếp với Ban tổ chức.'
                          : 'You can register online on the website or contact the organizing committee directly.'
                        }
                      </p>
                    </div>
                    
                    <div className="border-b border-gray-200 pb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {lng === 'vi' ? 'Thời hạn đăng ký là khi nào?' : 'What is the registration deadline?'}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {lng === 'vi' 
                          ? 'Thời hạn đăng ký là 24h00 ngày 30/9/2025.'
                          : 'The registration deadline is 24:00 on September 30, 2025.'
                        }
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {lng === 'vi' ? 'Cuộc thi có miễn phí không?' : 'Is the competition free?'}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {lng === 'vi' 
                          ? 'Cuộc thi miễn phí hoàn toàn cho các thí sinh tham gia vòng loại, chỉ nộp kinh phí 2.500.000 VNĐ/đội khi vào vòng bán kết. Kinh phí này đã bao gồm kinh phí vật tư thiết bị tham gia thi vòng bán kết và chung kết.'
                          : 'The competition is completely free for all participants in the qualifying round, only submitting a fee of 2,500,000 VND/team when entering the semi-finals. This fee includes the cost of materials and equipment for participating in the semi-finals and finals.'
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
