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

const userRegistration = async (req, res) => {
    try {
        const {username, password} = req.body
        if(!username || !password) {
            return res.status(400).json({success: false, message: 'Username & Password Required!'})
        }
        const user = new User({
            username: username,
            password: password
        })

        let userData = await user.save()

        return res.status(201).json({success: true, message: 'User created successfully', data: userData})
    }
    catch(error) {
        console.log('Error while registering users:', error)
        return res.status(500).json({success: false, message: 'Error while registering users'})
    }
}

module.exports = {
    authLogin,
    userRegistration
}