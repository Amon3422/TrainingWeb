const express = require('express')
const app = express()
const session = require("express-session")
const path = require("path")
const port = 3000
const store = new session.MemoryStore()
const passpord = require('passport')
const LocalStrategy = require('passport-local')
const db = require('./queries')


app.use(express.json())

app.use(express.urlencoded({
    extended: true,
}))

app.use(express.static(path.join(__dirname, 'public')))

app.use(session({
    secret:"D53gxl41G",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24, secure: false, sameSite: "none"},
    store,
}))

app.use(passpord.initialize())

app.use(passpord.session)

const ensureAuthentication = (req, res, next) => {
    if (req.session.authenticated){
        return next()
    }else{
        return res.redirect("/login.html")
    }
}

app.post('/submit_login', async(req, res, next) => {
    const { username, password } = req.body
    const user = await db.getUsers(username, password);
    console.log(user)
    if (!user){
        return res.status(403).send("Bad credentials");
    }
    req.session.authenticated = true;
    req.session.user = {
        username,
        password,
    }
    res.redirect('/myFavoriteCurve.html')
})

app.get('/myFavoriteCurve', ensureAuthentication, (req, res) => {
    res.sendFile(path.join(__dirname, "public/myFavoriteCurve.html"))
})

app.listen(port, () => {
    console.log(`App is listening on ${port}`)
})