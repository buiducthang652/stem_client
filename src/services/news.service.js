import { postsService } from './strapi.service';

/**
 * Get news list with pagination and filters
 * @param {Object} params
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Items per page
 * @param {string} params.search - Search term
 * @param {string} params.danhmuc - Category filter
 * @param {string} params.locale - Language (vi/en)
 * @returns {Promise<Object>}
 */
export const getNewsList = async ({
  page = 1,
  pageSize = 10,
  search = '',
  danhmuc = '',
  locale = 'vi',
}) => {
  try {
    console.log('Getting news list with params:', { page, pageSize, search, danhmuc, locale });
    
    // Use the new Strapi service with fallback logic
    const response = await postsService.getPostsWithFallback(locale, page, pageSize);
    
    // Filter by search and category if needed
    let filteredData = response?.data || [];
    
    if (search && search.trim() !== '') {
      filteredData = filteredData.filter(post => 
        post.title?.toLowerCase().includes(search.toLowerCase()) ||
        post.content?.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (danhmuc && danhmuc.trim() !== '') {
      filteredData = filteredData.filter(post => 
        post.category === danhmuc || post.danhmuc === danhmuc
      );
    }
    
    return {
      data: filteredData,
      meta: response?.meta || {
        pagination: {
          page: page,
          pageSize: pageSize,
          pageCount: Math.ceil(filteredData.length / pageSize),
          total: filteredData.length
        }
      }
    };
  } catch (error) {
    console.error('Error fetching news:', error);
    throw error;
  }
};

/**
 * Get news detail by ID
 * @param {number} id - News ID
 * @param {string} locale - Language (vi/en)
 * @returns {Promise<Object>}
 */
export const getNewsById = async (id, locale = 'vi') => {
  try {
    console.log('Getting news detail with id:', id, 'and locale:', locale);
    
    // Use the new Strapi service with fallback logic
    const response = await postsService.getPostByIdWithFallback(id, locale);
    return response?.data;
  } catch (error) {
    console.error('Error fetching news detail:', error);
    throw error;
  }
}; 