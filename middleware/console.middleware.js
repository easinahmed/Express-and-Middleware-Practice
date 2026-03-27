const consoleMiddleware = (req, res, next)=>{
    console.log("This is a console middleware")
    next()
}

module.exports = consoleMiddleware