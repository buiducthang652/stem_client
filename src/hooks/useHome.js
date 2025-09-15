'use client'

import { useState, useEffect } from 'react'
import { homeService } from '@/services/home.service'

export const useHome = (locale = 'vi') => {
  const [homeData, setHomeData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const response = await homeService.getHomeDataWithFallback(locale)
        setHomeData(response)
      } catch (err) {
        console.error('Error fetching home data:', err)
        setError(err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchHomeData()
  }, [locale])

  return {
    homeData,
    isLoading,
    error,
    // Helper functions
    getSchoolLogoUrl: (logo) => {
      if (!logo?.url) return ''
      return `https://stem.hnue.edu.vn${logo.url}`
    },
    getDescriptionText: (description) => {
      if (!description?.[0]?.children?.[0]?.text) return ''
      return description[0].children[0].text
    }
  }
}
