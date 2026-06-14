import { db, ref, push, onValue } from "./firebase.js";

const urlInput = document.getElementById("url");
const output = document.getElementById("output");
const tableBody = document.getElementById("tableBody");
const checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", checkSite);

function checkSite() {
  const url = urlInput.value.trim();

  if (!url) {
    output.innerHTML = `<div class="alert warning">Enter a website URL</div>`;
    return;
  }

  let status = "Unknown";

  if (url.startsWith("https://")) status = "Safe";
  if (url.includes("free") || url.includes("spam") || url.includes("hack"))
    status = "Danger";

  // Store in Firebase
  push(ref(db, "websites"), {
    website: url,
    status: status,
    time: new Date().toLocaleString()
  });

  output.innerHTML = `
    <div class="alert ${status.toLowerCase()}">
      <b>${status}</b><br>${url}
    </div>
  `;

  urlInput.value = "";
}

// Display data in table
onValue(ref(db, "websites"), (snapshot) => {
  tableBody.innerHTML = "";
  let count = 1;

  snapshot.forEach((child) => {
    const data = child.val();

    tableBody.innerHTML += `
      <tr>
        <td>${count++}</td>
        <td>
          <a href="${data.website}" target="_blank" class="link">
            ${data.website}
          </a>
        </td>
        <td class="status ${data.status.toLowerCase()}">
          ${data.status}
        </td>
        <td>${data.time}</td>
        <td>
          <a href="${data.website}" target="_blank" class="open-btn">
            Open
          </a>
        </td>
      </tr>
    `;
  });
});

