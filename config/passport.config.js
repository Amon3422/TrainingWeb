const passport = require('passport')
const bcrypt = require('bcrypt')
const LocalStrategy = require('passport-local').Strategy
const GoogleStrategy = require('passport-google-oauth20').Strategy
const { findUserById, findUserByUsername, findOrCreateOauthUser } = require('../services/auth.service.js')

passport.serializeUser((user, done) => {
    done(null, user.id)
})

passport.deserializeUser(async (id, done) => {
    try{
        const user = await findUserById(id)
        done(null, user || false)
    }catch(err){
        done(err)
    }
})


passport.use(new LocalStrategy(
    async function(username, password, done) {
        try{
            const user = await findUserByUsername({ parameter: 'username', value: username })

            if (!user || !user.password_hash) return done(null, false, { message: 'Username or password is invalid' })
            
            const isMatch = await bcrypt.compare(password, user.password_hash)
            if (!isMatch) return done(null, false, { message: 'Username or password is invalid' })

            return done(null, user)
        }catch(err){
            return done(err)
        }
    }
))

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
},
    async (accessToken, refreshToken, profile, done) => {
        try{
            const user = await findOrCreateOauthUser({
                googleId: profile.id,
                email: profile.emails?.[0]?.value || null,
                displayName: profile.displayName,
                avatar: profile.photos?.[0]?.value || null,
            })
            return done(null, user)
        }catch(err){
            return done(err)
        }
    }
))