const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger'); 
const app = express();
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 1. JSON parsing middleware
// This allows my app to read JSON sent in the body of a request

app.use(express.json());
// 2. Health Endpoint
// A simple way for tools to check if your code is running
app.get('/health',(req, res) => {
    res.status(200).send('OK'); 
});

app.get('/', (req, res) => {    
    res.json({
        message: 'Welcome to the Auth API', 
        documentation: 'http://localhost:3000/api-docs',
        endpoints:{
            health: '/health',
            register: '/auth/register',
            login: '/auth/login',
            users: '/users'
        }                                            
    });
});
//bind routes
app.use('/auth',authRoutes);
app.use('/users', usersRoutes); 

module.exports = app;

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});