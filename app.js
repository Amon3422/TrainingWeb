const express = require('express')
require("dotenv").config();
const app = express()
const session = require("express-session")
const path = require("path")
const port = process.env.PORT || 3000
const store = new session.MemoryStore()
const authService = require('./services/auth.service.js');
const passport = require('passport');
require('./config/passport.config.js')


app.use(express.json())

app.use(express.urlencoded({
    extended: true,
}))

app.use(express.static(path.join(__dirname, 'public')))

app.use(session({
    secret: process.env.SESSION_SECRET || "D53gxl41G",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24, secure: false},
    store,
}))

app.use(passport.initialize())

app.use(passport.session())



const ensureAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()){
        return next()
    }
    res.redirect('/login')
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "views/index.html"))
})

app.get('/myFavoriteCurve', ensureAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/myFavoriteCurve.html'))
})

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"))
})

app.post('/submit_login', passport.authenticate('local', { failureRedirect: '/login' }), (req, res) => {
    res.redirect('/myFavoriteCurve')
})

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, "views/signup.html"))
})

app.post('/submit_signup', async(req, res) => {
    const { username, email, password } = req.body
    try{
        const user = await authService.createLocalUser({ username, email, password })
        if (user) {
            req.login(user, (err) => {
                if(err) {
                    console.error('Automatic login error:', err)
                    return res.redirect('/login')
                }
                res.redirect('/myFavoriteCurve')
            })
        }else{
            res.status(500).json({ msg: "Can't create user"})
        }
    }catch(err){
        res.status(500).json({ msg: err.message })
    }
})

app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }))

app.get('/auth/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    console.log(req.isAuthenticated());
    res.redirect('/myFavoriteCurve');
  }
);

app.listen(port, () => {
    console.log(`App is listening on ${port}`)
})