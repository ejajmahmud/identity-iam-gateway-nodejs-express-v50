const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'identity-iam-gateway-nodejs-express-v50',
        category: 'Zero-Trust Identity & Access Management',
        tech: 'JavaScript / Node.js Express API',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[identity-iam-gateway-nodejs-express-v50] Express engine listening on port ${PORT}`);
});
