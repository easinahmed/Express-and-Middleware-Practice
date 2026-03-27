const createUserController = (req, res)=>{
    const {email, password, name} = req.body
    res.send({email, password, name})
}

module.exports = createUserController