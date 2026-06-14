import { db, ref, onValue } from "./firebase.js";

window.addEventListener("DOMContentLoaded", () => {

  const safeTable = document.getElementById("safeTable");
  const dangerTable = document.getElementById("dangerTable");

  onValue(ref(db, "websites"), (snapshot) => {

    if (safeTable) safeTable.innerHTML = "";
    if (dangerTable) dangerTable.innerHTML = "";

    let safeCount = 1;
    let dangerCount = 1;

    if (!snapshot.exists()) {

      if (safeTable)
        safeTable.innerHTML = "<tr><td colspan='5'>No Safe Websites</td></tr>";

      if (dangerTable)
        dangerTable.innerHTML = "<tr><td colspan='5'>No Danger Websites</td></tr>";

      return;
    }

    snapshot.forEach((child) => {
      const data = child.val();

      // SAFE TABLE
      if (data.status === "Safe" && safeTable) {
        safeTable.innerHTML += `
          <tr>
            <td>${safeCount++}</td>
            <td><a href="${data.website}" target="_blank">${data.website}</a></td>
            <td>${data.status}</td>
            <td>${data.time}</td>
            <td><a href="${data.website}" target="_blank">Open</a></td>
          </tr>
        `;
      }

      // DANGER TABLE
      if (data.status === "Danger" && dangerTable) {
        dangerTable.innerHTML += `
          <tr>
            <td>${dangerCount++}</td>
            <td><a href="${data.website}" target="_blank">${data.website}</a></td>
            <td>${data.status}</td>
            <td>${data.time}</td>
            <td><a href="${data.website}" target="_blank">Open</a></td>
          </tr>
        `;
      }

    });

  });

});