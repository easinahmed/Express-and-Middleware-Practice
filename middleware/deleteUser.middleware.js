const deleteUserMiddleware = (req, res, next)=>{
    console.log("This is a delete user middleware")
    next()
}

module.exports = deleteUserMiddleware