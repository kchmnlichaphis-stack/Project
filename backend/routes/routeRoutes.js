const express = require('express');
const router = express.Router();
const routeController = require('../controllers/routeController');

/**
 * @openapi
 * /api/routes/search:
 *   get:
 *     summary: Search for available songthaew routes
 *     tags: [Routes]
 *     parameters:
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *         description: Origin stop name
 *       - in: query
 *         name: to
 *         schema:
 *           type: string
 *         description: Destination stop name
 *     responses:
 *       200:
 *         description: List of matching routes
 */
router.get('/search', routeController.searchRoutes);

/**
 * @openapi
 * /api/routes/stops:
 *   get:
 *     summary: Get all available stops in the system
 *     tags: [Stops]
 *     responses:
 *       200:
 *         description: List of stop names
 */
router.get('/stops', routeController.getAllStops);

/**
 * @openapi
 * /api/routes/{id}:
 *   get:
 *     summary: Get detailed information about a specific route
 *     tags: [Routes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The route ID
 *     responses:
 *       200:
 *         description: Route details with stop list
 *       404:
 *         description: Route not found
 */
router.get('/:id', routeController.getRouteDetails);

module.exports = router;

