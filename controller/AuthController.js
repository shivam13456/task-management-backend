const User = require('../models/User')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const authLogin = async (req, res) => {
    let token = 'ABC'
    try {
        const {username, password} = req.body

        if(!username || !password) {
            return res.status(400).json({success: false, message: 'Username and Password required'})
        }

        console.log("USER:", username, password)

        const user = await User.findOne({username})
        console.log("User:", user)
        if(!user || user.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Invalid Username or Password'
            })
        }

        const jwtPayload = {
            username: user.username
        }

        token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        })

        res.status(200).json({
            success: true,
            message: 'Login successfully',
            user: {
                username: user.username,
                token: token
            }
        })
    }
    catch(error) {
        console.log('Error while login in web app (Server Error):', error)
    }
}

module.exports = {
    authLogin
}