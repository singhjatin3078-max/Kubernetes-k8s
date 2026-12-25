const API_URL = "http://127.0.0.1:5000/api/names";

const namesList = document.getElementById("namesList");
const statusElement = document.getElementById("status");
const countElement = document.getElementById("count");
const refreshBtn = document.getElementById("refreshBtn");


async function loadNames() {

    statusElement.textContent = "Connecting to backend...";
    statusElement.className = "status";

    refreshBtn.disabled = true;
    namesList.replaceChildren();

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        const data = await response.json();

        const names = Array.isArray(data.names) ? data.names : [];

        countElement.textContent = names.length;

        if (names.length === 0) {

            const li = document.createElement("li");

            li.className = "empty-state";

            li.textContent =
                "No names found yet. Names will appear here after MongoDB setup.";

            namesList.appendChild(li);

        } else {

            names.forEach((entry) => {

                const name = typeof entry === "string"
                    ? entry
                    : entry.name;

                if (!name) return;

                const li = document.createElement("li");

                li.textContent = name;

                namesList.appendChild(li);

            });

        }

        statusElement.textContent = "Backend connected successfully";
        statusElement.className = "status success";

    } catch (error) {

        console.error(error);

        countElement.textContent = "—";

        statusElement.textContent = "Backend connection failed";
        statusElement.className = "status error";

        const li = document.createElement("li");

        li.className = "empty-state";
        li.textContent = "Please start your Flask backend.";

        namesList.appendChild(li);

    } finally {

        refreshBtn.disabled = false;

    }
}


refreshBtn.addEventListener("click", loadNames);

loadNames();