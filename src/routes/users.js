const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *       401:
 *         description:  Unauthorized - Invalid or missing token
 *       404:
 *         description: User not found
 */
router.get('/me', authMiddleware, usersController.getMe);
/**
 * @swagger
 * /users: 
 *   get:
 *     summary: Get all users (Admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *         content:
 *           application/json:
 *             schema: 
 *               type: object
 *               properties:
 *                 count:
 *                   type:  integer
 *                 users: 
 *                   type: array
 *                   items: 
 *                     type: object
 *       401:
 *         description:  Unauthorized
 *       403:
 *         description: Forbidden - Admin access required
 */
router. get('/', 
    authMiddleware, 
    roleMiddleware('admin'), 
    usersController.getAllUsers
);








module.exports = router;