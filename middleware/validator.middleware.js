const { body, validationResult } = require('express-validator');

function validate(req,res,next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
      return res.status(400).json({errors:errors.array()});
    }
    next();
}

const registerValidationRules = [
    body('username')
        .isString().withMessage("username must be string")
        .isLength({ min: 3 }).withMessage("username must be atleast 3 characters long "),

    body('email')
        .isEmail().withMessage("invalid email format")
        .notEmpty().withMessage("email is required"),

    body('password')
        .isLength({ min: 8 }).withMessage("username must be atleast 8 characters long ")
        .custom((value) => {
            if (!/[A-Z]/.test(value)) {
                throw new Error("Password must contain at least one capital letter");
            }
            if (!/[a-z]/.test(value)) {
                throw new Error("Password must contain at least one small letter");
            }
            if (!/[0-9]/.test(value)) {
                throw new Error("Password must contain at least one number");
            }
            if (!/[!@#$%^&*]/.test(value)) {
                throw new Error("Password must contain at least one special character");
            }

            return true;
        }),
     validate
]

module.exports={
 registerValidationRules
}