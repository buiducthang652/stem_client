'use client';

import { useState, useEffect } from 'react';

const useMockExam = (locale = 'vi') => {
  const [mockExamData, setMockExamData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('useMockExam hook initialized with locale:', locale);

    const fetchMockExamData = async () => {
      try {
        setLoading(true);
        console.log('Fetching mock exam data...');

        const response = await fetch(
          `https://stem.hnue.edu.vn/v2/api/mock-exam?locale=${locale}&populate[mockExam][populate][levels][populate]=*&populate[localizations][populate]=*`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer d42d4509603a1160c46345d57e8ffd7fee3847bd5be4c5e129c78ecba2bf7b65d6dcb76cb598b3de58193811ab99a0cf333ba67c1a02efdfca92b054930b546b66e32ef31980212d38b60c7f42beb84874353fd2efd72c44b08439a8f7ffdc37462c90ffe8149b3eae86a380a5877abd7c3e9deeec9c39c549f7fa1d3d3474d1'
            }
          }
        );

        console.log('Response status:', response.status);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Mock exam data received:', data);

        setMockExamData(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching mock exam data:', err);
        setError(err.message);
        setMockExamData(null);
      } finally {
        setLoading(false);
        console.log('Mock exam data fetch completed');
      }
    };

    fetchMockExamData();
  }, [locale]);

  console.log('useMockExam hook returning:', { mockExamData, loading, error });

  return { mockExamData, loading, error };
};

export default useMockExam;
