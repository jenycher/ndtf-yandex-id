require('dotenv').config();

const express = require('express');
const passport = require('passport');
const YandexStrategy = require('passport-yandex').Strategy;

const YANDEX_CLIENT_ID = process.env.YANDEX_CLIENT_ID || '';
const YANDEX_CLIENT_SECRET = process.env.YANDEX_CLIENT_SECRET || '';

// проверка аутентификации: неавторизованных отправляем на страницу входа
function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
}

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});

passport.use(
  new YandexStrategy(
    {
      clientID: YANDEX_CLIENT_ID,
      clientSecret: YANDEX_CLIENT_SECRET,
      callbackURL: 'http://127.0.0.1:3000/auth/yandex/callback',
    },
    (accessToken, refreshToken, profile, done) => {
      process.nextTick(() => {
        return done(null, profile);
      });
    }
  )
);

const app = express();
app.use(require('cookie-parser')());
app.use(
  require('express-session')({
    secret: process.env.COOKIE_SECRET || 'COOKIE_SECRET',
  })
);

app.set('view engine', 'ejs');
app.use(passport.initialize());
app.use(passport.session());

// главная страница — приглашение на вход
app.get('/', (req, res) => {
  res.render('index', { user: req.user });
});

// GET /login — авторизация пользователя (запуск OAuth через Яндекс ID)
app.get('/login', passport.authenticate('yandex'));

// возврат от Яндекса после авторизации
app.get('/auth/yandex',
  passport.authenticate('yandex')
);

app.get('/auth/yandex/callback',
  passport.authenticate('yandex', { failureRedirect: '/login' }),
  (req, res) => {
    res.redirect('/profile');
  }
);

// GET /profile — страница профиля, доступна только авторизованному
app.get('/profile',
  isAuthenticated,
  (req, res) => {
    res.render('profile', { user: req.user });
  }
);

// GET /logout — выход из системы
app.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy(() => {
      res.redirect('/');
    });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server start http://localhost:${PORT}`);
});
