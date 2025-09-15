import { useState, useEffect } from 'react';

export const useContact = ({ locale = 'vi' } = {}) => {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch real data from API
        let apiUrl = `https://stem.hnue.edu.vn/v2/api/trang-lien-he?locale=${locale}&populate[thong_tin_lien_he][populate]=*&populate[cau_hoi_thuong_gap][populate][CauHoiThuongGap][populate]=*&populate[localizations][populate]=*`
        
        console.log('useContact: Fetching from', apiUrl)
        
        let response = await fetch(apiUrl, {
          headers: {
            'Authorization': 'Bearer d42d4509603a1160c46345d57e8ffd7fee3847bd5be4c5e129c78ecba2bf7b65d6dcb76cb598b3de58193811ab99a0cf333ba67c1a02efdfca92b054930b546b66e32ef31980212d38b60c7f42beb84874353fd2efd72c44b08439a8f7ffdc37462c90ffe8149b3eae86a380a5877abd7c3e9deeec9c39c549f7fa1d3d3474d1',
            'Content-Type': 'application/json'
          }
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        let result = await response.json()
        console.log('useContact: API response', result)
        
        // If English and no data, try Vietnamese fallback
        if (locale === 'en' && (!result.data || !result.data.title)) {
          console.log('useContact: English data not found, trying Vietnamese fallback...')
          apiUrl = `https://stem.hnue.edu.vn/v2/api/trang-lien-he?locale=vi&populate[thong_tin_lien_he][populate]=*&populate[cau_hoi_thuong_gap][populate][CauHoiThuongGap][populate]=*&populate[localizations][populate]=*`
          
          response = await fetch(apiUrl, {
            headers: {
              'Authorization': 'Bearer d42d4509603a1160c46345d57e8ffd7fee3847bd5be4c5e129c78ecba2bf7b65d6dcb76cb598b3de58193811ab99a0cf333ba67c1a02efdfca92b054930b546b66e32ef31980212d38b60c7f42beb84874353fd2efd72c44b08439a8f7ffdc37462c90ffe8149b3eae86a380a5877abd7c3e9deeec9c39c549f7fa1d3d3474d1',
              'Content-Type': 'application/json'
            }
          })
          
          if (response.ok) {
            result = await response.json()
            console.log('useContact: Vietnamese fallback response', result)
          }
        }
        
        if (result.data) {
          setContactData(result.data);
        } else {
          throw new Error('No data received from API')
        }
        
      } catch (err) {
        console.error('useContact: Error fetching contact data:', err);
        setError(err);
        
        // Fallback to mock data if API fails
        console.log('useContact: Using fallback mock data...')
        const mockContactData = {
          title: locale === 'vi' ? '📞 LIÊN HỆ VỚI CHÚNG TÔI' : '📞 CONTACT US',
          des: [
            {
              type: 'paragraph',
              children: [
                {
                  text: locale === 'vi' 
                    ? 'Chúng tôi sẵn sàng hỗ trợ bạn mọi thắc mắc về HNUE Olympic STEM 2025'
                    : 'We are ready to support you with all questions about HNUE Olympic STEM 2025'
                }
              ]
            }
          ],
          thong_tin_lien_he: {
            title: locale === 'vi' ? 'Thông tin liên hệ' : 'Contact Information',
            address: '136 Xuân Thủy, Cầu Giấy, Hà Nội',
            email: 'stem@hnue.edu.vn',
            working_hours: locale === 'vi' 
              ? 'Thứ 2 - Thứ 6: 8:00 - 17:00 | Thứ 7: 8:00 - 12:00'
              : 'Monday - Friday: 8:00 - 17:00 | Saturday: 8:00 - 12:00',
            phone_numbers: [
              { phone_number: '024.3756.2201' },
              { phone_number: '0988.123.456' }
            ]
          },
          cau_hoi_thuong_gap: {
            title: locale === 'vi' ? 'Câu hỏi thường gặp' : 'Frequently Asked Questions',
            CauHoiThuongGap: [
              {
                question: locale === 'vi' 
                  ? 'Làm thế nào để đăng ký tham gia?'
                  : 'How to register for participation?',
                answer: [
                  {
                    type: 'paragraph',
                    children: [
                      {
                        text: locale === 'vi'
                          ? 'Bạn có thể đăng ký trực tuyến trên website hoặc liên hệ trực tiếp với Ban tổ chức.'
                          : 'You can register online on the website or contact the organizing committee directly.'
                      }
                    ]
                  }
                ]
              },
              {
                question: locale === 'vi'
                  ? 'Thời hạn đăng ký là khi nào?'
                  : 'When is the registration deadline?',
                answer: [
                  {
                    type: 'paragraph',
                    children: [
                      {
                        text: locale === 'vi'
                          ? 'Thời hạn đăng ký là 24h00 ngày 30/9/2025.'
                          : 'The registration deadline is 24:00 on September 30, 2025.'
                      }
                    ]
                  }
                ]
              },
              {
                question: locale === 'vi'
                  ? 'Cuộc thi có miễn phí không?'
                  : 'Is the contest free?',
                answer: [
                  {
                    type: 'paragraph',
                    children: [
                      {
                        text: locale === 'vi'
                          ? 'Cuộc thi miễn phí hoàn toàn cho các thí sinh tham gia vòng loại, chỉ nộp kinh phí 2.500.000 VNĐ/đội khi vào vòng bán kết. Kinh phí này đã bao gồm kinh phí vật tư thiết bị tham gia thi vòng bán kết và chung kết.'
                          : 'The contest is completely free for participants in the qualifying round, only a fee of 2,500,000 VND/team is required when entering the semi-finals. This fee includes the cost of materials and equipment for participating in the semi-finals and finals.'
                      }
                    ]
                  }
                ]
              }
            ]
          }
        };
        
        setContactData(mockContactData);
      } finally {
        setLoading(false);
      }
    };

    fetchContactData();
  }, [locale]);

  return { contactData, loading, error };
};