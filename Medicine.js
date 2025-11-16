const medName = document.getElementById("medName");
const medTime = document.getElementById("medTime");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

let reminders = JSON.parse(localStorage.getItem("meds")) || [];

function showReminders() {
  list.innerHTML = "";
  reminders.forEach((r, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${r.name} - <b>${r.time}</b>
      <button class="deleteBtn" onclick="deleteReminder(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function deleteReminder(i) {
  reminders.splice(i, 1);
  localStorage.setItem("meds", JSON.stringify(reminders));
  showReminders();
}

addBtn.onclick = () => {
  if (!medName.value || !medTime.value) {
    alert("Please fill both fields!");
    return;
  }

  reminders.push({
    name: medName.value,
    time: medTime.value,
  });

  localStorage.setItem("meds", JSON.stringify(reminders));
  showReminders();

  medName.value = "";
  medTime.value = "";
};

// Check reminders every second
setInterval(() => {
  let now = new Date();
  let currentTime =
    String(now.getHours()).padStart(2, "0") +
    ":" +
    String(now.getMinutes()).padStart(2, "0");

  reminders.forEach((r) => {
    if (r.time === currentTime) {
      popup.style.display = "flex";
      popupText.innerText = `Time to take: ${r.name}`;

      setTimeout(() => {
        popup.style.display = "none";
      }, 4000);
    }
  });
}, 1000);

showReminders();
function showTopNotification(text) {
  const bar = document.getElementById("topNotify");
  const barText = document.getElementById("topNotifyText");

  barText.innerText = text;

  bar.classList.add("show");

  setTimeout(() => {
    bar.classList.remove("show");
  }, 3500);
}

