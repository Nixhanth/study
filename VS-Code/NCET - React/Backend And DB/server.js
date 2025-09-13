import express from "express";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

const app = express();

const users = [{ id: 1, username: "admin", password: "1234" }];

app.use(express.urlencoded({ extended: false }));

app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new LocalStrategy((username, password, done) => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      return done(null, user);
    } else {
      return done(null, false, { message: "Incorrect credentials." });
    }
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const user = users.find((u) => u.id === id);
  done(null, user);
});

app.get("/", (req, res) => {
  res.send(`<h1>Home</h1>
    ${req.isAuthenticated() ? `<p>Welcome, ${req.user.username}</p><a href="/logout">Logout</a>` : `<a href="/login">Login</a>`}`);
});

app.get("/login", (req, res) => {
  res.send(`<form method="post" action="/login">
    <input name="username" placeholder="Username" required/>
    <input name="password" type="password" placeholder="Password" required/>
    <button type="submit">Login</button>
  </form>`);
});

app.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  })
);

app.get("/logout", (req, res, next) => {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect("/");
  });
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});