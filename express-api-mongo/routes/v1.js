const app = require('express');
const router = app.Router();

router.get('/test', (req, res)=>{
    res.status(200).json({
        success: true,
        message: "Welcome to API v1"
    });
});

module.exports = router;
