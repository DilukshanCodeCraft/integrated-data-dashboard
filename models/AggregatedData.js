const mongoose = require('mongoose');

const aggregatedDataSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  covidData: {
    global: {
      cases: Number,
      deaths: Number,
      recovered: Number,
      todaysCases: Number,
      todaysDeaths: Number,
      affectedCountries: Number
    },
    countrySpecific: [{
      country: String,
      cases: Number,
      deaths: Number,
      recovered: Number,
      todaysCases: Number,
      todaysDeaths: Number
    }]
  },
  weatherData: {
    location: String,
    temperature: Number,
    feelsLike: Number,
    humidity: Number,
    windSpeed: Number,
    pressure: Number,
    weatherDescription: String,
    cloudPercentage: Number,
    visibility: Number
  },
  newsData: {
    topHeadlines: [{
      source: String,
      author: String,
      title: String,
      description: String,
      url: String,
      urlToImage: String,
      publishedAt: Date,
      content: String
    }]
  },
  status: {
    type: String,
    enum: ['success', 'partial', 'failed'],
    default: 'success'
  },
  errors: [{
    source: String,
    message: String,
    timestamp: Date
  }],
  processingTime: {
    type: Number,
    description: 'Time taken to aggregate data in milliseconds'
  }
}, { 
  timestamps: true,
  collection: 'aggregated_data'
});

// Create index for efficient querying
aggregatedDataSchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('AggregatedData', aggregatedDataSchema);
