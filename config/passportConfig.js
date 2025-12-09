const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const UserAuth = require('../models/UserAuth');

// Local Strategy
passport.use('local', new LocalStrategy({
  usernameField: 'email',
  passwordField: 'password'
}, async (email, password, done) => {
  try {
    const user = await UserAuth.findOne({ email });
    
    if (!user) {
      return done(null, false, { message: 'User not found' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return done(null, false, { message: 'Invalid password' });
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
}));

// Google Strategy
passport.use('google', new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if user exists
    let user = await UserAuth.findOne({ googleId: profile.id });

    if (!user) {
      // Create new user
      user = new UserAuth({
        googleId: profile.id,
        email: profile.emails[0].value,
        displayName: profile.displayName,
        profilePhoto: profile.photos[0]?.value,
        oauthProvider: 'google',
        isOAuthAuthenticated: true,
        lastLoginAt: new Date()
      });
      await user.save();
    } else {
      // Update last login
      user.lastLoginAt = new Date();
      await user.save();
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
}));

// Serialize user
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user
passport.deserializeUser(async (id, done) => {
  try {
    const user = await UserAuth.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

module.exports = passport;
