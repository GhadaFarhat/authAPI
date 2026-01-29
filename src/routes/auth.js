const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
/**
 * @swagger
 * /auth/register:
 *   post: 
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody: 
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: 
 *               - username
 *               - email
 *               - password
 *             properties: 
 *               username:
 *                 type: string
 *                 example: John Doe
 *               email: 
 *                 type: string
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content: 
 *           application/json: 
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type:  string
 *                 token:
 *                   type:  string
 *                 user: 
 *                   type: object
 *       400:
 *         description:  Validation error or email already exists
 */
router.post('/register', authController.register);
/**
 * @swagger
 * /auth/login:
 *   post: 
 *     summary: Login user
 *     tags: [Authentication]
 *     requestBody: 
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: 
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *         content: 
 *           application/json: 
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type:  string
 *                 token: 
 *                   type: string
 *                 user: 
 *                   type: object
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', authController. login);

module.exports = router;