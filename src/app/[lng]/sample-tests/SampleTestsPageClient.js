'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useMockExam from '@/hooks/useMockExam'

function SampleTestsPageClient({ lng }) {
  // Use mock exam hook to get real data
  const { mockExamData, loading, error } = useMockExam(lng);
  
  // Helper function to render rich text content
  const renderRichText = (content) => {
    if (!content || !Array.isArray(content)) return '';
    
    return content.map((block, index) => {
      if (block.type === 'paragraph' && block.children) {
        return block.children.map((child, childIndex) => child.text || '').join('');
      }
      return '';
    }).filter(text => text.trim() !== '').join(' ');
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-pulse">
            <div className="h-12 bg-white/20 rounded w-3/4 mx-auto mb-6"></div>
            <div className="h-6 bg-white/20 rounded w-1/2 mx-auto mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              {[1, 2, 3].map((item) => (
                <div key={item} className="text-center">
                  <div className="h-8 bg-white/20 rounded w-16 mx-auto mb-2"></div>
                  <div className="h-4 bg-white/20 rounded w-24 mx-auto"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-2xl shadow-lg p-8">
                <div className="h-16 w-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-32 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
                <div className="h-10 bg-gray-200 rounded w-24 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Error component
  const ErrorDisplay = () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {lng === 'vi' ? 'Không thể tải dữ liệu' : 'Unable to load data'}
        </h2>
        <p className="text-gray-600">
          {lng === 'vi' ? 'Vui lòng thử lại sau' : 'Please try again later'}
        </p>
      </div>
    </div>
  );

  // Show loading state
  if (loading) return <LoadingSkeleton />;
  
  // Show error state
  if (error) return <ErrorDisplay />;

  // Get data from API response
  const mockExam = mockExamData?.data?.mockExam;

  // Map API data to education levels
  const educationLevels = mockExam?.levels?.map((level, index) => {
    const icons = ['🌱', '🎯', '🚀'];
    const colors = [
      'from-green-500 to-emerald-500',
      'from-blue-500 to-indigo-500', 
      'from-purple-500 to-pink-500'
    ];
    
    return {
      id: level.title.toLowerCase().replace(/\s+/g, ''),
      name: level.title,
      icon: icons[index] || '📚',
      color: colors[index] || 'from-gray-500 to-gray-600',
      description: renderRichText(level.description),
      route: level.link?.url || level.link?.slug || '/announcement',
      grades: level.gradeRange,
      testDuration: level.durationMinutes,
      questionCount: level.questionCount,
      ctaLabel: level.ctaLabel,
      linkType: level.link?.type || 'internal',
      openInNewTab: level.link?.openInNewTab,
      ariaLabel: level.link?.ariaLabel
    };
  }) || [
    // Fallback data if API fails
    {
      id: 'primary',
      name: lng === 'vi' ? 'Tiểu học' : 'Primary School',
      icon: '🌱',
      color: 'from-green-500 to-emerald-500',
      description: lng === 'vi'
        ? 'Dành cho học sinh lớp 1-5, tập trung vào tư duy logic cơ bản và khám phá khoa học'
        : 'For grades 1-5, focusing on basic logical thinking and scientific exploration',
      route: '/announcement',
      grades: lng === 'vi' ? 'Lớp 1-5' : 'Grades 1-5',
      testDuration: lng === 'vi' ? '30 phút' : '30 minutes',
      questionCount: '20 câu hỏi',
      ctaLabel: lng === 'vi' ? 'Xem thêm' : 'View more',
      linkType: 'internal',
      openInNewTab: false
    },
    {
      id: 'secondary',
      name: lng === 'vi' ? 'THCS' : 'Secondary School', 
      icon: '🎯',
      color: 'from-blue-500 to-indigo-500',
      description: lng === 'vi'
        ? 'Dành cho học sinh lớp 6-9, phát triển kỹ năng giải quyết vấn đề và tư duy khoa học'
        : 'For grades 6-9, developing problem-solving skills and scientific thinking',
      route: '/announcement',
      grades: lng === 'vi' ? 'Lớp 6-9' : 'Grades 6-9', 
      testDuration: lng === 'vi' ? '45 phút' : '45 minutes',
      questionCount: '30 câu hỏi',
      ctaLabel: lng === 'vi' ? 'Xem thêm' : 'View more',
      linkType: 'internal',
      openInNewTab: false
    },
    {
      id: 'highschool',
      name: lng === 'vi' ? 'THPT' : 'High School',
      icon: '🚀',
      color: 'from-purple-500 to-pink-500',
      description: lng === 'vi'
        ? 'Dành cho học sinh lớp 10-12, nâng cao kỹ năng nghiên cứu và ứng dụng STEM'
        : 'For grades 10-12, advancing research skills and STEM applications',
      route: 'https://cst.hnue.edu.vn/login/index.php',
      grades: lng === 'vi' ? 'Lớp 10-12' : 'Grades 10-12',
      testDuration: lng === 'vi' ? '45 phút' : '45 minutes', 
      questionCount: '30 câu hỏi',
      ctaLabel: lng === 'vi' ? 'Xem thêm' : 'View more',
      linkType: 'external',
      openInNewTab: true
    }
  ];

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
              <span className="text-5xl animate-bounce">🌱</span>
              <span className="text-5xl animate-bounce delay-100">🎯</span>
              <span className="text-5xl animate-bounce delay-200">🚀</span>
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            {mockExam?.heading || (lng === 'vi' ? 'Đề thi minh họa STEM' : 'STEM Sample Tests')}
          </h1>

          <p className="text-xl lg:text-2xl text-blue-100 mb-4 max-w-3xl mx-auto leading-relaxed">
            {mockExam?.subheading ? renderRichText(mockExam.subheading) : (
              lng === 'vi'
                ? 'Đề thi minh họa theo 3 cấp học từ Tiểu học đến THPT'
                : 'Sample tests for 3 education levels from Primary to High School'
            )}
          </p>
          
          <p className="text-lg text-yellow-300 mb-8 font-semibold">
            {mockExam?.datesubheading || (lng === 'vi'
              ? '(sẽ công bố vào 20/9)'
              : '(will be announced on September 20)'
            )}
          </p>

          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{mockExam?.schoolLevel || '3'}</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Cấp học' : 'Education Levels'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{mockExam?.stemField || '4'}</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Lĩnh vực STEM' : 'STEM Fields'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{mockExam?.quesion || '75'}</div>
                <div className="text-blue-100 text-sm">{lng === 'vi' ? 'Câu hỏi' : 'Questions'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Navigation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {mockExam?.titleLevel || (lng === 'vi' ? 'Chọn cấp học' : 'Choose Education Level')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {mockExam?.desLevel ? renderRichText(mockExam.desLevel) : (
                lng === 'vi'
                  ? 'Mỗi cấp học có đề thi phù hợp với độ tuổi và chương trình học'
                  : 'Each level has tests suitable for age and curriculum'
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {educationLevels.map((level) => {
              // Determine link component based on link type
              const LinkComponent = level.linkType === 'external' ? 'a' : Link;
              const linkProps = level.linkType === 'external' 
                ? { 
                    href: level.route, 
                    target: level.openInNewTab ? '_blank' : undefined,
                    rel: level.openInNewTab ? 'noopener noreferrer' : undefined,
                    'aria-label': level.ariaLabel || level.ctaLabel
                  }
                : { 
                    href: `/${lng}${level.route}`,
                    'aria-label': level.ariaLabel || level.ctaLabel
                  };

              return (
                <LinkComponent
                  key={level.id}
                  {...linkProps}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
                >
                  <div className={`h-2 bg-gradient-to-r ${level.color}`}></div>
                  <div className="p-8 text-center">
                    <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                      {level.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      {level.name}
                    </h3>
                    
                    {/* Education Info */}
                    <div className="mb-4 space-y-2">
                      <div className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {level.grades}
                      </div>
                      <div className="text-sm text-gray-500">
                        {level.testDuration} • {level.questionCount}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {level.description}
                    </p>
                    <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${level.color} text-white rounded-full font-semibold text-sm group-hover:shadow-lg transition-all duration-300`}>
                      {level.ctaLabel || (lng === 'vi' ? 'Xem thêm' : 'Learn More')}
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </LinkComponent>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default SampleTestsPageClient
