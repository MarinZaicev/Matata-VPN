let plans = [
  {
    id: 1,
    name: "Basic VPN",
    price: 299,
    durationDays: 30,
    speedLimit: "100 Мбит/с",
    devices: 2,
    description: "Базовый тариф для безопасного выхода в интернет."
  },
  {
    id: 2,
    name: "Premium VPN",
    price: 599,
    durationDays: 30,
    speedLimit: "500 Мбит/с",
    devices: 5,
    description: "Расширенный тариф для нескольких устройств."
  },
  {
    id: 3,
    name: "Business VPN",
    price: 1299,
    durationDays: 30,
    speedLimit: "1 Гбит/с",
    devices: 15,
    description: "Тариф для малого бизнеса и команд."
  }
];

module.exports = plans;