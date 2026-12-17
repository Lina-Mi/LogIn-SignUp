export const sendRequest = ({ fullName, phone, problem }) =>
  fetch("http://localhost:5000/api/requests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({
      fullName,
      phone,
      problem,
    }),
  })
    .then((response) => {
      if (response.ok) {
        return response;
      }
      return Promise.reject("Ошибка при отправке заявки");
    })
    .then((response) => response.json());

export const getRequests = () => {
  const token = localStorage.getItem("token");

  return fetch("http://localhost:5000/api/requests", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => {
      if (res.ok) return res;
      if (res.status === 401) return Promise.reject("Нет доступа");
      return Promise.reject("Ошибка при загрузке заявок");
    })
    .then((loadedRequests) => loadedRequests.json());
};
