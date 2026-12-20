
let applications = [];

function applyJob(jobName) {

    let alreadyApplied = applications.some(
        job => job.name === jobName
    );

    if (alreadyApplied) {
        alert("You have already applied for this internship!");
        return;
    }

    applications.push({
        name: jobName,
        status: "Pending"
    });

    updateApplications();

    alert("Application submitted successfully!");
}

function updateApplications() {

    const list = document.getElementById("applicationList");

    list.innerHTML = "";

    if (applications.length === 0) {
        list.innerHTML =
        '<p class="empty">You haven\'t applied for any internships yet.</p>';
        return;
    }

    applications.forEach(job => {

        const item = document.createElement("div");

        item.className = "applied-item";

        const name = document.createElement("strong");
        name.textContent = job.name;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = job.status;

        item.appendChild(name);
        item.appendChild(status);

        list.appendChild(item);
    });
}

function searchJobs() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter")
        .value;

    const cards = document.querySelectorAll(".job-card");

    let found = 0;

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchSearch = text.includes(search);

        const matchCategory =
            category === "all" || cardCategory === category;

        if (matchSearch && matchCategory) {
            card.style.display = "";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden = found !== 0;
}

document.getElementById("searchInput")
    .addEventListener("input", searchJobs);

document.getElementById("categoryFilter")
    .addEventListener("change", searchJobs);
