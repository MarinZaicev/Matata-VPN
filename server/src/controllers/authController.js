const authService = require("../services/authService");

function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "¬ведите логин и пароль" });
    }

    const result = authService.login(username, password);

    res.json(result);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}

function register(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "¬ведите логин и пароль" });
    }

    if (password.length < 4) {
      return res.status(400).json({ message: "ѕароль должен быть не короче 4 символов" });
    }

    const result = authService.register(username, password);

    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = {
  login,
  register
};