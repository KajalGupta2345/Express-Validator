const express = require('express');
const validate = require('./middleware/validator.middleware');

const app = express();

app.use(express.json());

app.post('/register',validate.registerValidationRules,(req,res)=>{
    const {username,email,password} = req.body;

    res.status(201).json({
        message:"user registered successfully!",
        username,email
    });
})


app.listen('3000', () => {
    console.log("server is running on port 3000");
});