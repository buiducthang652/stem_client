import strapiInstance from './strapi.service'

export const homeService = {
  getHomeData: async (locale = 'vi') => {
    try {
      const response = await strapiInstance.get('/api/home', {
        params: {
          'populate[schools][populate]': '*',
          'populate[contestAnnouncement][populate]': '*',
          locale
        }
      })
      return response
    } catch (error) {
      console.error('Error fetching home data:', error)
      return null
    }
  },

  getHomeDataWithFallback: async (locale = 'vi') => {
    try {
      let homeData = await homeService.getHomeData(locale)
      
      // If English and no data, fallback to Vietnamese
      if (locale === 'en' && (!homeData || !homeData.data)) {
        console.log('English home data not found, falling back to Vietnamese...')
        homeData = await homeService.getHomeData('vi')
      }
      
      return homeData
    } catch (error) {
      // If error and it's English, try Vietnamese fallback
      if (locale === 'en') {
        try {
          console.log('Error on English home data, trying Vietnamese fallback...')
          const viHomeData = await homeService.getHomeData('vi')
          return viHomeData
        } catch (viError) {
          console.error('Vietnamese fallback also failed:', viError)
          throw error
        }
      }
      throw error
    }
  }
}
