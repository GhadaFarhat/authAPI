//const prisma = require('../config/prismaClient');
const prisma = require('../lib/prisma');
exports.getMe = async (req, res) => {
    const userId = req.user.userId
    try{
        const user = await prisma.users.findUnique({
            where: { id : userId}
        });
        if(!user){
            return res.status(404).json({
                message: 'User not found'
            });
        }
        return res.status(200).json({
            id: user.id,
            username: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt,
        });
    } catch (error){
        console.error('Error while fetching user:', error);
        return res.status(500).json({
            message: 'Error occurred while fetching user',
            error: error.message
        });
    }
}
exports.getAllUsers = async (req, res) => {
    try {
        const users = await prisma.users.findMany({
            select: {
                id: true,
                name: true, 
                email: true,
                role: true,
                createdAt: true,    
            },
             orderBy: {
                createdAt: 'desc'
            }
        });
        return res.status(200).json({
            count: users.length,
            users
        });
    } catch (error) {
        console.error('Error while fetching users:', error);
        return res.status(500).json({                   
            message: 'Error occurred while fetching users',
            error: error.message
        });
    }   
};
