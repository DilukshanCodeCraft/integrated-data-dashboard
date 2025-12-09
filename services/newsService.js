const axios = require('axios');

class NewsService {
  constructor() {
    this.baseUrl = process.env.NEWS_API_URL || 'https://newsapi.org/v2';
    this.apiKey = process.env.NEWS_API_KEY;
    this.timeout = 10000;
  }

  async getTopHeadlines(country = 'us', category = 'general', pageSize = 20) {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'News API key not configured'
      };
    }

    try {
      const response = await axios.get(`${this.baseUrl}/top-headlines`, {
        params: {
          country: country,
          category: category,
          pageSize: pageSize,
          apiKey: this.apiKey
        },
        timeout: this.timeout
      });

      return {
        success: true,
        data: {
          totalResults: response.data.totalResults,
          articles: response.data.articles.map(article => ({
            source: article.source.name,
            author: article.author || 'Unknown',
            title: article.title,
            description: article.description,
            url: article.url,
            urlToImage: article.urlToImage,
            publishedAt: new Date(article.publishedAt),
            content: article.content,
            category: category
          }))
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        details: error.response?.data || null
      };
    }
  }

  async searchNews(query, sortBy = 'relevancy', pageSize = 20, language = 'en') {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'News API key not configured'
      };
    }

    try {
      const response = await axios.get(`${this.baseUrl}/everything`, {
        params: {
          q: query,
          sortBy: sortBy,
          pageSize: pageSize,
          language: language,
          apiKey: this.apiKey
        },
        timeout: this.timeout
      });

      return {
        success: true,
        data: {
          searchQuery: query,
          totalResults: response.data.totalResults,
          articles: response.data.articles.map(article => ({
            source: article.source.name,
            author: article.author || 'Unknown',
            title: article.title,
            description: article.description,
            url: article.url,
            urlToImage: article.urlToImage,
            publishedAt: new Date(article.publishedAt),
            content: article.content
          }))
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getMultipleCategoryNews(country = 'us', categories = ['general', 'health', 'science']) {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'News API key not configured'
      };
    }

    try {
      const requests = categories.map(category =>
        this.getTopHeadlines(country, category, 10)
      );

      const results = await Promise.allSettled(requests);
      
      const newsData = results
        .filter(r => r.status === 'fulfilled' && r.value.success)
        .map(r => r.value.data);

      const allArticles = newsData.reduce((acc, cat) => acc.concat(cat.articles), []);

      return {
        success: true,
        data: {
          country: country,
          categories: categories,
          totalArticles: allArticles.length,
          articles: allArticles.slice(0, 30)
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = new NewsService();
