'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { aboutService } from '@/services/strapi.service'

export default function AboutPageClient({ lng }) {
  const pathname = usePathname()
  const [translations, setTranslations] = useState({})
  const [aboutData, setAboutData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Add this to your component to share with layout
  useEffect(() => {
    // Dispatch custom event to notify layout about current page
    const event = new CustomEvent('navigationStateChange', {
      detail: { currentPath: pathname }
    })
    window.dispatchEvent(event)
  }, [pathname])

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true)
        setHasError(false)

        // Load translations
        const translationResponse = await import(`@/../../public/locales/${lng}/common.json`)
        setTranslations(translationResponse.default || {})

        // Load Strapi about data
        console.log('Loading About data from Strapi...')
        let strapiData = await aboutService.getAboutData(lng)
        console.log('Strapi About Data:', strapiData)

        // If English page has no data, fallback to Vietnamese
        if (lng === 'en' && (!strapiData || !strapiData.data)) {
          console.log('English data not found, falling back to Vietnamese...')
          strapiData = await aboutService.getAboutData('vi')
          console.log('Vietnamese fallback data:', strapiData)
        }

        if (strapiData && strapiData.data) {
          setAboutData(strapiData)
        } else {
          setHasError(true)
          setAboutData(null)
        }

      } catch (error) {
        console.error('Error loading data:', error)
        
        // If error and it's English page, try Vietnamese as fallback
        if (lng === 'en') {
          try {
            console.log('Error on English page, trying Vietnamese fallback...')
            const viData = await aboutService.getAboutData('vi')
            if (viData && viData.data) {
              setAboutData(viData)
              setHasError(false)
            } else {
              setHasError(true)
              setAboutData(null)
            }
          } catch (viError) {
            console.error('Vietnamese fallback also failed:', viError)
            setHasError(true)
            setAboutData(null)
          }
        } else {
          setHasError(true)
          setAboutData(null)
        }
        setTranslations({})
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [lng])

  const t = (key) => {
    if (!translations) return key
    const keys = key.split('.')
    let value = translations
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  // Helper function to render rich text content
  const renderRichText = (content) => {
    if (!content || !Array.isArray(content)) return '';

    return content.map((block, index) => {
      if (block.type === 'paragraph' && block.children) {
        return block.children.map((child, childIndex) => child.text || '').join('');
      }
      return '';
    }).filter(text => text.trim() !== '');
  };

  // Helper function to render rich text as JSX with line breaks
  const renderRichTextAsJSX = (content) => {
    if (!content || !Array.isArray(content)) return null;

    return content.map((block, index) => {
      if (block.type === 'paragraph' && block.children) {
        const text = block.children.map((child, childIndex) => child.text || '').join('');
        if (text.trim() === '') return null;
        return (
          <p key={index} className="mb-2">
            {text}
          </p>
        );
      }
      return null;
    }).filter(element => element !== null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-4 w-80 bg-gray-200 rounded mb-4"></div>
            <div className="h-8 w-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  // If there's an error or no data, don't render anything
  if (hasError || !aboutData?.data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-500">
              {lng === 'vi' ? 'Không thể tải dữ liệu' : 'Unable to load data'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section với thông tin HNUE OLYMPIC STEM 2025 */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Animated background elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/20 rounded-full animate-ping"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-yellow-400 text-black px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wide">
                {lng === 'vi' ? 'Cuộc thi STEM 2025' : 'STEM Competition 2025'}
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              {aboutData.data.contestAnnouncement?.mainTitle || 'HNUE OLYMPIC STEM 2025'}
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed mb-6">
              {aboutData.data.contestAnnouncement?.description ?
                renderRichText(aboutData.data.contestAnnouncement.description) :
                'Đăng ký các đội thi tham dự Cuộc thi HNUE Olympic STEM 2025 do Trường Đại học Sư phạm Hà Nội tổ chức.'
              }
            </p>

            {/* Registration Deadline */}
            {(aboutData.data.contestAnnouncement?.isVisibleDeadline !== true) && (
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-yellow-400 font-bold text-lg uppercase tracking-wide">
                    {aboutData.data.contestAnnouncement?.deadlineTitle || 'Thời hạn đăng ký'}
                  </span>
                </div>
                <p className="text-center text-white text-xl font-bold">
                  {aboutData.data.contestAnnouncement?.deadlineDate || 'Đăng ký trước 24h00 ngày 30/9/2025'}
                </p>
                <p className="text-center text-blue-200 text-sm mt-2">
                  {aboutData.data.contestAnnouncement?.note || 'Không nhận đăng ký sau thời hạn này'}
                </p>
              </div>
            )}
            {(aboutData.data.contestAnnouncement?.isVisible !== true) && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={aboutData.data.contestAnnouncement?.registerButtonLink || "https://docs.google.com/forms/d/e/1FAIpQLSd4NFvrbk1MGEHqEYMBuyxs211qV4fT7y51grsR3ytH0w0acA/viewform"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  {aboutData.data.contestAnnouncement?.registerButtonText || 'ĐĂNG KÝ ĐỘI THI NGAY'}
                </a>
                <a
                  href={aboutData.data.contestAnnouncement?.downloadButtonLink || "https://docs.google.com/document/d/1tpUIRN01WsYE9ss37bETw02xaaurbBim/edit"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white hover:bg-white hover:text-purple-700 font-bold rounded-full transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {aboutData.data.contestAnnouncement?.downloadButtonText || 'TẢI MẪU ĐĂNG KÝ'}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About the Competition Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {aboutData.data.aboutContest?.aboutContestTitle || 'VỀ CUỘC THI'}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                {aboutData.data.aboutContest?.aboutContestIntro ?
                  renderRichText(aboutData.data.aboutContest.aboutContestIntro) :
                  'Khám phá cuộc thi HNUE Olympic STEM 2025 - nơi các tài năng trẻ Việt Nam thể hiện khả năng sáng tạo trong các lĩnh vực STEM'
                }
              </p>
            </div>

            {/* Main Description */}
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {aboutData.data.aboutContest?.missionTitle || 'Sứ Mệnh'}
                    </h3>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {aboutData.data.aboutContest?.missionContent ?
                      renderRichText(aboutData.data.aboutContest.missionContent) :
                      'Cuộc thi Olympic STEM HNUE là một hoạt động học thuật thường niên do Trường Đại học Sư phạm Hà Nội tổ chức, nhằm phát triển tư duy khoa học, kỹ năng công nghệ, năng lực giải quyết vấn đề và sáng tạo cho học sinh phổ thông.'
                    }
                  </p>
                </div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">S</span>
                        </div>
                        <p className="font-semibold text-gray-900">Khoa học</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">T</span>
                        </div>
                        <p className="font-semibold text-gray-900">Công nghệ</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">E</span>
                        </div>
                        <p className="font-semibold text-gray-900">Kỹ thuật</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white text-xl font-bold">M</span>
                        </div>
                        <p className="font-semibold text-gray-900">Toán học</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Objectives Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {aboutData.data.aboutContest?.audScopeTitle || 'Đối tượng và phạm vi triển khai'}
                </h4>
                <div className="text-gray-600 leading-relaxed text-justify">
                  {aboutData.data.aboutContest?.audienceScope ?
                    renderRichTextAsJSX(aboutData.data.aboutContest.audienceScope) :
                    (
                      <>
                        <p className="mb-2">- Đối tượng: Học sinh Tiểu học, Trung học cơ sở, Trung học phổ thông.</p>
                        <p className="mb-2">- Phạm vi: Toàn quốc.</p>
                      </>
                    )
                  }
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {aboutData.data.aboutContest?.timelineTitle || 'Thời gian, địa điểm tổ chức'}
                </h4>
                <div className="text-gray-600 leading-relaxed text-justify">
                  {aboutData.data.aboutContest?.registration ?
                    renderRichTextAsJSX(aboutData.data.aboutContest.registration) :
                    (
                      <>
                        <p className="mb-2">- Đăng ký: Từ 20/08/2025 đến 30/09/2025.</p>
                        <p className="mb-2">- Sơ loại (Trực tuyến): 19/10/2025.</p>
                        <p className="mb-2">- Bán kết và Chung kết (Trực tiếp): 06-07/12/2025 tại Trường Đại học Sư phạm Hà Nội.</p>
                      </>
                    )
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
