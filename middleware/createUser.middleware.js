const createUserMiddleware = (req, res, next)=>{
    console.log("This is a create user middleware")
    next()
}

module.exports = createUserMiddleware