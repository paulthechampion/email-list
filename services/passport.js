const passport = require("passport")
const GoogleStrategy = require("passport-google-oauth20").Strategy
const keys = require("../config/keys")
const User = require("../models/User")

passport.serializeUser((user, done) => {
    done(null, user.id)
})

passport.deserializeUser((id, done) => {
    User.findById(id)
        .then(user => done(null, user))
        .catch(err => done(err))
})

passport.use(new GoogleStrategy({
    clientID: keys.googleClientID,
    clientSecret: keys.googleClientSecret,
    callbackURL: "/auth/google/callback",
    proxy: true
}, async (accessToken, refreshToken, profile, done) => {
    try {
        // The schema field is googleId. Older code looked up "googleID", which
        // never matched, so every sign-in created a new user and lost credits.
        const existingUser = await User.findOne({ googleId: profile.id })
        const name = profile.displayName || ""
        const email = profile.emails && profile.emails[0] ? profile.emails[0].value : ""
        const photo = profile.photos && profile.photos[0] ? profile.photos[0].value : ""

        if (existingUser) {
            existingUser.name = name
            existingUser.email = email
            existingUser.photo = photo
            await existingUser.save()
            return done(null, existingUser)
        }

        const user = await new User({ googleId: profile.id, name, email, photo }).save()
        done(null, user)
    } catch (err) {
        done(err)
    }
}))
