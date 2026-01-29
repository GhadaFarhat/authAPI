const bcrypt = require('bcryptjs');
const prisma = require('../lib/prisma');
const jwt = require('jsonwebtoken'); // ← ADD THIS LINE


console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ?  'YES' : 'NO');
console.log('JWT_SECRET value:', process.env. JWT_SECRET);

exports.register = async (req, res) => {
    const { username, password, email } = req.body;

    // Validate input
    if (!username || !password || !email) {
        return res.status(400).json({ 
            message: 'Username, password, and email are required' 
        });
    }

    try {
        // Check for existing user
        const existingUser = await prisma.users.findUnique({ 
            where: { email } 
        });
        
        if (existingUser) {
            return res.status(400).json({ 
                message: 'Email already exists' 
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await prisma.users.create({
            data: { 
                name:  username, 
                email, 
                password: hashedPassword 
            },
        });
         const token = jwt. sign(
            { 
                userId: newUser.id, 
                email: newUser.email,
                role: newUser.role 
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Return success (don't send password)
        return res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: newUser.id,
                username: newUser.name,
                email: newUser.email,
                role: newUser.role,
                createdAt: newUser. createdAt,
            },
        });
    } catch (error) {
        console.error('Error while registering user:', error);
        return res.status(500).json({ 
            message: 'Error occurred while registering user',
            error: error.message 
        });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ 
            message: 'Email and password are required' 
        });
    }

    try {
        const user = await prisma.users.findUnique({ 
            where: { email } 
        });

        if (!user) {
            return res.status(401).json({ 
                message: 'Invalid credentials' 
            });
        }

        const validPassword = await bcrypt. compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({ 
                message: 'Invalid credentials' 
            });
        }
        const token = jwt.sign(
            { 
                userId: user.id, 
                email: user. email,
                role: user. role 
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );


        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error('Error while logging in:', error);
        return res.status(500).json({ 
            message: 'Error occurred while logging in',
            error: error.message 
        });
    }
};