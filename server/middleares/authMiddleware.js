
const signupMiddleware = (req,res,next)=>{ //middleware function
    const {email,password} = req.body; 
    console.log(email)
    next(); //next middleware function
    
}

module.exports = { signupMiddleware }; //exporting middleware functions // dont use unuserd variable