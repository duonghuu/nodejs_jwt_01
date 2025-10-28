import passport from 'passport';
import { BasicStrategy } from 'passport-http';

const fakeUser = {
    id: 1,
    username: 'admin',
    password: '123456',
};

passport.use(
    new BasicStrategy((username, password, done) => {
        if (username !== fakeUser.username) {
            return done(null, false);
        }
        if (password !== fakeUser.password) {
            return done(null, false);
        }
        return done(null, fakeUser);
    })
);

export default passport;
