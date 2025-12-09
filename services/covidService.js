const axios = require('axios');

class CovidService {
  constructor() {
    this.baseUrl = process.env.COVID_API_URL || 'https://disease.sh/v3/covid-19';
    this.timeout = 10000;
  }

  async getGlobalData() {
    try {
      const response = await axios.get(`${this.baseUrl}/all`, { 
        timeout: this.timeout 
      });
      
      return {
        success: true,
        data: {
          cases: response.data.cases,
          deaths: response.data.deaths,
          recovered: response.data.recovered,
          todaysCases: response.data.todayCases,
          todaysDeaths: response.data.todayDeaths,
          affectedCountries: response.data.affectedCountries,
          lastUpdate: response.data.updated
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

  async getCountryData(countries = ['US', 'India', 'Brazil', 'UK', 'France']) {
    try {
      const countryString = countries.join(',');
      const response = await axios.get(
        `${this.baseUrl}/countries/${countryString}?sort=cases`,
        { timeout: this.timeout }
      );

      const result = Array.isArray(response.data) ? response.data : [response.data];
      
      return {
        success: true,
        data: result.map(country => ({
          country: country.country,
          cases: country.cases,
          deaths: country.deaths,
          recovered: country.recovered,
          todaysCases: country.todayCases,
          todaysDeaths: country.todayDeaths,
          flag: country.countryInfo?.flag
        }))
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        details: error.response?.data || null
      };
    }
  }

  async getHistoricalData(days = 7) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/historical/all?lastdays=${days}`,
        { timeout: this.timeout }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = new CovidService();
