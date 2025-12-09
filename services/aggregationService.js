const covidService = require('./covidService');
const weatherService = require('./weatherService');
const newsService = require('./newsService');
const AggregatedData = require('../models/AggregatedData');

class AggregationService {
  async aggregateAllData(userId, params = {}) {
    const startTime = Date.now();
    const aggregatedData = {
      userId,
      covidData: {},
      weatherData: {},
      newsData: {},
      errors: [],
      status: 'success'
    };

    try {
      // Parallel requests to all APIs
      const [covidResult, weatherResult, newsResult] = await Promise.allSettled([
        covidService.getGlobalData(),
        weatherService.getCurrentWeather(params.city || 'London'),
        newsService.getTopHeadlines(params.country || 'us', params.category || 'general')
      ]);

      // Process COVID data
      if (covidResult.status === 'fulfilled' && covidResult.value.success) {
        aggregatedData.covidData = covidResult.value.data;
      } else {
        aggregatedData.errors.push({
          source: 'COVID-19',
          message: covidResult.reason?.message || 'Failed to fetch COVID data',
          timestamp: new Date()
        });
      }

      // Process Weather data
      if (weatherResult.status === 'fulfilled' && weatherResult.value.success) {
        aggregatedData.weatherData = weatherResult.value.data;
      } else {
        aggregatedData.errors.push({
          source: 'OpenWeatherMap',
          message: weatherResult.reason?.message || 'Failed to fetch weather data',
          timestamp: new Date()
        });
      }

      // Process News data
      if (newsResult.status === 'fulfilled' && newsResult.value.success) {
        aggregatedData.newsData = newsResult.value.data;
      } else {
        aggregatedData.errors.push({
          source: 'NewsAPI',
          message: newsResult.reason?.message || 'Failed to fetch news data',
          timestamp: new Date()
        });
      }

      // Determine overall status
      if (aggregatedData.errors.length > 0) {
        aggregatedData.status = aggregatedData.errors.length < 3 ? 'partial' : 'failed';
      }

      aggregatedData.processingTime = Date.now() - startTime;
      aggregatedData.timestamp = new Date();

      return aggregatedData;
    } catch (error) {
      return {
        userId,
        status: 'failed',
        error: error.message,
        processingTime: Date.now() - startTime,
        timestamp: new Date()
      };
    }
  }

  async saveAggregatedData(aggregatedData) {
    try {
      const document = new AggregatedData(aggregatedData);
      const saved = await document.save();
      return {
        success: true,
        data: saved,
        id: saved._id
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getAggregatedData(userId, limit = 10, skip = 0) {
    try {
      const data = await AggregatedData.find({ userId })
        .sort({ timestamp: -1 })
        .limit(limit)
        .skip(skip)
        .exec();

      const total = await AggregatedData.countDocuments({ userId });

      return {
        success: true,
        data: data,
        pagination: {
          total,
          limit,
          skip,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getAggregatedDataById(id) {
    try {
      const data = await AggregatedData.findById(id);
      if (!data) {
        return {
          success: false,
          error: 'Data not found'
        };
      }
      return {
        success: true,
        data: data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async deleteAggregatedData(userId, id) {
    try {
      const result = await AggregatedData.findOneAndDelete({ _id: id, userId });
      if (!result) {
        return {
          success: false,
          error: 'Data not found or unauthorized'
        };
      }
      return {
        success: true,
        message: 'Data deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getStatistics(userId) {
    try {
      const stats = await AggregatedData.aggregate([
        { $match: { userId } },
        {
          $group: {
            _id: null,
            totalRecords: { $sum: 1 },
            avgProcessingTime: { $avg: '$processingTime' },
            successCount: { $sum: { $cond: [{ $eq: ['$status', 'success'] }, 1, 0] } },
            partialCount: { $sum: { $cond: [{ $eq: ['$status', 'partial'] }, 1, 0] } },
            failedCount: { $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] } }
          }
        }
      ]);

      return {
        success: true,
        data: stats[0] || {
          totalRecords: 0,
          avgProcessingTime: 0,
          successCount: 0,
          partialCount: 0,
          failedCount: 0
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

module.exports = new AggregationService();
