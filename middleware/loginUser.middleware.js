const loginUserMiddleware = (req, res, next)=>{
    console.log("This is a login user middleware")
    next()
}

module.exports = loginUserMiddleware