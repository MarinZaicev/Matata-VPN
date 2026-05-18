const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const users = require("../data/users");

function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );
}

function login(username, password) {
  const user = users.find((item) => item.username === username);

  if (!user) {
    throw new Error("Пользователь не найден");
  }

  const isPasswordValid = bcrypt.compareSync(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Неверный пароль");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  };
}

function register(username, password) {
  const existingUser = users.find((item) => item.username === username);

  if (existingUser) {
    throw new Error("Пользователь уже существует");
  }

  const newUser = {
    id: Date.now(),
    username,
    password: bcrypt.hashSync(password, 8),
    role: "user"
    balance: 0,
    activePlanId: null,
    vpnActive: false
  };

  users.push(newUser);

  const token = generateToken(newUser);

  return {
    token,
    user: {
      id: newUser.id,
      username: newUser.username,
      role: newUser.role
    }
  };
}

module.exports = {
  login,
  register
};