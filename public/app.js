fetch("/users")
  .then((res) => res.json())
  .then((users) => {
    const table = document.getElementById("users-table");
    users.forEach((user) => {
      const row = document.createElement("tr");
      const name = document.createElement("td");
      name.textContent = user.name;
      row.appendChild(name);
      const location = document.createElement("td");
      location.textContent = user.location;
      row.appendChild(location);
      table.appendChild(row);
    });
  });

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  let isVaild = true;
  document.querySelectorAll("input").forEach((input) => {
    if (input.value == "") {
      isVaild = false;
      return;
    }
  });
  if (!isVaild) {alert("all inputs required"); return}
  let user = {};
  document.querySelectorAll("form [name]").forEach((input) => {
    user[input.name.trim().toLowerCase()] = input.value;
  });
  fetch("/create-user", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  })
    .then((res) => {
      if (res.ok) return res.json();
    })
    .then((data) => {alert(data.message); location.reload()})
    .catch((err) => {
      alert(err.message);
    });
});
