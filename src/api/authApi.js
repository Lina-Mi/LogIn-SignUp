export const loginUser = (email, password) => {
  return fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Неверная почта или пароль");
    }
    return response.json();
  });
};
