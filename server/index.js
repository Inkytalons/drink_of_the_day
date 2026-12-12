const express = require('express');
const cors = require('cors');
const app = express();

const corsOptions = {
    origin: 'http://127.0.0.1:5500',
    methods: 'GET, POST',
    //allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

app.get('/api/data', (req, res) => {
    const responseData = {
        img: "hot_chocolate_webview.png",
        drink: "Hoth Chocolate",
        description: "A nice refreshing drink to keep the old at bay. It does nothing about the Wampa though."
    };
    res.json(responseData);
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});