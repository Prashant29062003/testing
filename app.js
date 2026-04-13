export function greet(para) {
  return `Hello, ${para}!`;
}

export function greetInGerman(para) {
  return `Hallo, ${para}!`;
}

// Mocking
export function processOrder(data, dependencies) {
  // Some logic

  const paymentInfo = dependencies.processPayment(data.amount);

  return paymentInfo;
}

function processPayment(amount) {
  // API call external gateway

  console.log("I am original...");
  return { id: "123", amount: amount };
}

// processOrder(100, {processPayment})

// snapshot testing ==> usually use in frontend
export function fetchData(userId) {
  return {
    id: userId,
    name: "Prashant Kumar",
    roles: ["user", "admin"],
    lastLogin: new Date("2026-01-01T12:00:00Z").toISOString(),
    prefereneces: {
      notifications: true,
      theme: "dark",
    },
  };
}
