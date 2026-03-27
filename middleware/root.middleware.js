const rootMiddleware = (req, res, next)=>{
    console.log("This is a root middleware")
    next()
}

module.exports = rootMiddleware