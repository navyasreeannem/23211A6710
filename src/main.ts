import { logEvent } from "./logger";
import "./style.css";
import { fetchNotifications } from "./api";

let allNotifications: any[] = [];

function renderNotifications(notifications: any[]) {
  document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <div class="container">
     <div class="header">
  <h1>Notification Dashboard</h1>
  <p>Real-Time College Notifications</p>
</div>

      <div class="filters">
        <button id="allBtn">All</button>
        <button id="placementBtn">Placement</button>
        <button id="eventBtn">Event</button>
        <button id="resultBtn">Result</button>
      </div>

      <p><strong>Total Notifications:</strong> ${notifications.length}</p>

      ${notifications
        .map(
          (notification) => `
            <div class="card ${notification.Type.toLowerCase()}">
              <h3>${notification.Type}</h3>
              <p>${notification.Message}</p>
              <small>${notification.Timestamp}</small>
            </div>
          `
        )
        .join("")}
    </div>
  `;

  document.getElementById("allBtn")?.addEventListener("click", () => {
    renderNotifications(allNotifications);
  });

  document.getElementById("placementBtn")?.addEventListener("click", () => {
    renderNotifications(
      allNotifications.filter((n) => n.Type === "Placement")
    );
  });

  document.getElementById("eventBtn")?.addEventListener("click", () => {
    renderNotifications(
      allNotifications.filter((n) => n.Type === "Event")
    );
  });

  document.getElementById("resultBtn")?.addEventListener("click", () => {
    renderNotifications(
      allNotifications.filter((n) => n.Type === "Result")
    );
  });
}

async function loadNotifications() {
  try {
    allNotifications = await fetchNotifications() || [];

allNotifications.sort(
  (a: any, b: any) =>
    new Date(b.Timestamp).getTime() -
    new Date(a.Timestamp).getTime()
);
    renderNotifications(allNotifications);
  } catch (error) {
    console.error(error);

    document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
      <h2>Failed to load notifications</h2>
    `;
  }
}

loadNotifications();