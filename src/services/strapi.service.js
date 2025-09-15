import axios from 'axios';

const STRAPI_API_KEY = 'd42d4509603a1160c46345d57e8ffd7fee3847bd5be4c5e129c78ecba2bf7b65d6dcb76cb598b3de58193811ab99a0cf333ba67c1a02efdfca92b054930b546b66e32ef31980212d38b60c7f42beb84874353fd2efd72c44b08439a8f7ffdc37462c90ffe8149b3eae86a380a5877abd7c3e9deeec9c39c549f7fa1d3d3474d1';

const strapiInstance = axios.create({
  baseURL: 'https://stem.hnue.edu.vn/v2',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${STRAPI_API_KEY}`,
  },
});

// Add a response interceptor
strapiInstance.interceptors.response.use(
  (response) => {
    console.log('Strapi API Response:', response.data);
    return response.data;
  },
  (error) => {
    console.error('Strapi API Error:', error);
    if (error.response?.status === 401) {
      console.error('Authentication error: Strapi API key might be invalid');
    }
    return Promise.reject(error);
  }
);

// About API service
export const aboutService = {
  getAboutData: async (locale = 'vi') => {
    try {
      console.log('Calling Strapi API /api/about with locale:', locale);
      const response = await strapiInstance.get('/api/about', {
        params: {
          locale: locale,
          populate: '*'
        }
      });
      return response;
    } catch (error) {
      console.error('Error fetching about data:', error);
      throw error;
    }
  }
};

// Contact API service
export const contactService = {
  getContactData: async (locale = 'vi') => {
    try {
      console.log('Calling Strapi API /api/trang-lien-he with locale:', locale);
      const response = await strapiInstance.get('/api/trang-lien-he', {
        params: {
          locale: locale,
          'populate[thong_tin_lien_he][populate]': '*',
          'populate[cau_hoi_thuong_gap][populate][CauHoiThuongGap][populate]': '*',
          'populate[localizations][populate]': '*'
        }
      });
      return response;
    } catch (error) {
      console.error('Error fetching contact data:', error);
      throw error;
    }
  },

  getContactDataWithFallback: async (locale = 'vi') => {
    try {
      let contactData = await contactService.getContactData(locale);
      
      // If English and no data, fallback to Vietnamese
      if (locale === 'en' && (!contactData || !contactData.data)) {
        console.log('English contact data not found, falling back to Vietnamese...');
        contactData = await contactService.getContactData('vi');
      }
      
      return contactData;
    } catch (error) {
      // If error and it's English, try Vietnamese fallback
      if (locale === 'en') {
        try {
          console.log('Error on English contact data, trying Vietnamese fallback...');
          const viContactData = await contactService.getContactData('vi');
          return viContactData;
        } catch (viError) {
          console.error('Vietnamese fallback also failed:', viError);
          throw error;
        }
      }
      throw error;
    }
  }
};

// Posts API service
export const postsService = {
  getAllPosts: async (locale = 'vi', page = 1, pageSize = 10) => {
    try {
      console.log('Calling Strapi API /api/posts with locale:', locale);
      const response = await strapiInstance.get('/api/posts', {
        params: {
          locale: locale,
          populate: '*',
          'pagination[page]': page,
          'pagination[pageSize]': pageSize,
          sort: 'publishedAt:desc'
        }
      });
      return response;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },

  getPostById: async (id, locale = 'vi') => {
    try {
      console.log('Calling Strapi API /api/posts/:id with locale:', locale, 'and id:', id);
      
      // Use the working populate format
      const url = `/api/posts/${id}?locale=${locale}&populate[0]=coverImage&populate[1]=blocks&populate[blocks][populate]=*`;
      console.log('API URL:', url);
      
      const response = await strapiInstance.get(url);
      return response;
    } catch (error) {
      console.error('Error fetching post by id:', error);
      throw error;
    }
  },

  // Fallback method for English posts
  getPostsWithFallback: async (locale = 'vi', page = 1, pageSize = 10) => {
    try {
      let posts = await postsService.getAllPosts(locale, page, pageSize);
      
      // If English and no data, fallback to Vietnamese
      if (locale === 'en' && (!posts || !posts.data || posts.data.length === 0)) {
        console.log('English posts not found, falling back to Vietnamese...');
        posts = await postsService.getAllPosts('vi', page, pageSize);
      }
      
      return posts;
    } catch (error) {
      // If error and it's English, try Vietnamese fallback
      if (locale === 'en') {
        try {
          console.log('Error on English posts, trying Vietnamese fallback...');
          const viPosts = await postsService.getAllPosts('vi', page, pageSize);
          return viPosts;
        } catch (viError) {
          console.error('Vietnamese fallback also failed:', viError);
          throw error;
        }
      }
      throw error;
    }
  },

  getPostByIdWithFallback: async (id, locale = 'vi') => {
    try {
      let post = await postsService.getPostById(id, locale);
      
      // If English and no data, fallback to Vietnamese
      if (locale === 'en' && (!post || !post.data)) {
        console.log('English post not found, falling back to Vietnamese...');
        post = await postsService.getPostById(id, 'vi');
      }
      
      return post;
    } catch (error) {
      // If error and it's English, try Vietnamese fallback
      if (locale === 'en') {
        try {
          console.log('Error on English post, trying Vietnamese fallback...');
          const viPost = await postsService.getPostById(id, 'vi');
          return viPost;
        } catch (viError) {
          console.error('Vietnamese fallback also failed:', viError);
          throw error;
        }
      }
      throw error;
    }
  }
};

export default strapiInstance;
