const express = require('express');
const aggregationService = require('../services/aggregationService');
const { authRequired } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * POST /api/submit
 * Submit aggregated data collection request
 * Requires: API Key or JWT
 */
router.post('/submit', authRequired, async (req, res) => {
  try {
    const { city = 'London', country = 'us', category = 'general' } = req.body;

    // Aggregate data from all APIs
    const aggregatedData = await aggregationService.aggregateAllData(req.userId, {
      city,
      country,
      category
    });

    // Save to MongoDB
    const saveResult = await aggregationService.saveAggregatedData(aggregatedData);

    if (!saveResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to save aggregated data',
        details: saveResult.error
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Data aggregated and stored successfully',
      data: {
        _id: saveResult.id,
        status: aggregatedData.status,
        processingTime: aggregatedData.processingTime,
        timestamp: aggregatedData.timestamp,
        errors: aggregatedData.errors.length > 0 ? aggregatedData.errors : undefined
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error.message
    });
  }
});

/**
 * GET /api/records
 * Retrieve aggregated data records
 * Requires: API Key or JWT
 */
router.get('/records', authRequired, async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const skip = parseInt(req.query.skip) || 0;
    const id = req.query.id;

    // If specific ID requested
    if (id) {
      const result = await aggregationService.getAggregatedDataById(id);
      if (!result.success) {
        return res.status(404).json(result);
      }
      return res.json(result);
    }

    // Get user's aggregated data
    const result = await aggregationService.getAggregatedData(req.userId, limit, skip);

    if (!result.success) {
      return res.status(500).json(result);
    }

    return res.json({
      success: true,
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error.message
    });
  }
});

/**
 * GET /api/records/:id
 * Retrieve specific aggregated data record
 */
router.get('/records/:id', authRequired, async (req, res) => {
  try {
    const result = await aggregationService.getAggregatedDataById(req.params.id);

    if (!result.success) {
      return res.status(404).json(result);
    }

    // Verify ownership
    if (result.data.userId !== req.userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized access'
      });
    }

    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error.message
    });
  }
});

/**
 * DELETE /api/records/:id
 * Delete aggregated data record
 */
router.delete('/records/:id', authRequired, async (req, res) => {
  try {
    const result = await aggregationService.deleteAggregatedData(req.userId, req.params.id);

    if (!result.success) {
      return res.status(404).json(result);
    }

    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error.message
    });
  }
});

/**
 * GET /api/statistics
 * Get aggregation statistics for user
 */
router.get('/statistics', authRequired, async (req, res) => {
  try {
    const result = await aggregationService.getStatistics(req.userId);

    if (!result.success) {
      return res.status(500).json(result);
    }

    return res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error.message
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;
