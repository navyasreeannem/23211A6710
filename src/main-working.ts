import "./style.css";
import { fetchNotifications } from "./api";

async function loadNotifications() {
  try {
    const notifications = await fetchNotifications();

    console.log("Notifications:", notifications);

    document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
      <div class="container">
        <h1>Notification Dashboard</h1>

        ${(notifications || [])
          .map(
            (notification: any) => `
              <div class="card">
                <h3>${notification.Type}</h3>
                <p>${notification.Message}</p>
                <small>${notification.Timestamp}</small>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  } catch (error) {
    console.error(error);

    document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
      <h2>Failed to load notifications</h2>
    `;
  }
}

loadNotifications();