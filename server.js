const express = require('express');
const app = express();

app.use(express.json())

const PORT = 5000;

app.get('/', (req, res) =>{
    res.send("Welcome to Food Sentry Backend");
});

// Test API route
app.get('/api/test', (req, res) => {
    res.json({
        message: "API is working ✅",
        project: "FoodSentry"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});