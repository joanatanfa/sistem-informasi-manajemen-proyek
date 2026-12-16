
// ========================================
// SISTEM INFORMASI MANAJEMEN PROYEK
// ========================================

// Mengambil data dari LocalStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Menyimpan data
function saveData() {
    localStorage.setItem("projects", JSON.stringify(projects));
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Mengamankan teks yang ditampilkan
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// ========================================
// TAMBAH PROYEK
// ========================================

document.getElementById("addProjectForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("projectName").value.trim();
    const description = document.getElementById("projectDescription").value.trim();

    if (!name || !description) {
        alert("Nama dan deskripsi proyek wajib diisi!");
        return;
    }

    projects.push({
        id: Date.now(),
        name: name,
        description: description
    });

    saveData();
    renderApp();

    this.reset();

    alert("Proyek berhasil ditambahkan!");
});

// ========================================
// HAPUS PROYEK
// ========================================

function deleteProject(id) {

    const hasTasks = tasks.some(task => task.projectId === id);

    if (hasTasks) {
        alert("Proyek tidak dapat dihapus karena masih memiliki tugas. Hapus tugasnya terlebih dahulu.");
        return;
    }

    if (!confirm("Hapus proyek ini?")) return;

    projects = projects.filter(project => project.id !== id);

    saveData();
    renderApp();
}

// ========================================
// TAMBAH TUGAS
// ========================================

document.getElementById("addTaskForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("taskName").value.trim();
    const projectId = Number(document.getElementById("taskProject").value);
    const assignee = document.getElementById("taskAssignee").value.trim();
    const status = document.getElementById("taskStatus").value;

    if (!name || !projectId || !assignee) {
        alert("Semua data tugas wajib diisi!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        projectId: projectId,
        assignee: assignee,
        status: status
    });

    saveData();
    renderApp();

    this.reset();

    alert("Tugas berhasil ditambahkan!");
});

// ========================================
// UBAH STATUS PROGRES
// ========================================

function updateProgress(id, newStatus) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.status = newStatus;

    saveData();
    renderApp();
}

// ========================================
// HAPUS TUGAS
// ========================================

function deleteTask(id) {

    if (!confirm("Yakin ingin menghapus tugas ini?")) return;

    tasks = tasks.filter(task => task.id !== id);

    saveData();
    renderApp();
}

// ========================================
// TAMPILKAN PROYEK
// ========================================

function renderProjects() {

    const projectList = document.getElementById("projectList");
    const taskProject = document.getElementById("taskProject");

    projectList.innerHTML = "";
    taskProject.innerHTML = '<option value="">Pilih proyek</option>';

    if (projects.length === 0) {
        projectList.innerHTML = "<p>Belum ada proyek.</p>";
    }

    projects.forEach(project => {

        const total = tasks.filter(
            task => task.projectId === project.id
        ).length;

        projectList.innerHTML += `
            <div class="project-item">
                <h3>${escapeHTML(project.name)}</h3>
                <p>${escapeHTML(project.description)}</p>
                <p><strong>Jumlah tugas:</strong> ${total}</p>
                <button onclick="deleteProject(${project.id})">
                    Hapus Proyek
                </button>
            </div>
        `;

        taskProject.innerHTML += `
            <option value="${project.id}">
                ${escapeHTML(project.name)}
            </option>
        `;
    });
}

// ========================================
// TAMPILKAN TUGAS
// ========================================

function renderTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center">
                    Belum ada tugas.
                </td>
            </tr>
        `;
        return;
    }

    tasks.forEach((task, index) => {

        const project = projects.find(
            project => project.id === task.projectId
        );

        taskList.innerHTML += `
            <tr>
                <td>${index + 1}</td>

                <td>${escapeHTML(task.name)}</td>

                <td>${project ? escapeHTML(project.name) : "-"}</td>

                <td>${escapeHTML(task.assignee)}</td>

                <td>
                    <select onchange="updateProgress(${task.id}, this.value)">
                        <option value="Belum Dikerjakan"
                            ${task.status === "Belum Dikerjakan" ? "selected" : ""}>
                            Belum Dikerjakan
                        </option>

                        <option value="Sedang Dikerjakan"
                            ${task.status === "Sedang Dikerjakan" ? "selected" : ""}>
                            Sedang Dikerjakan
                        </option>

                        <option value="Selesai"
                            ${task.status === "Selesai" ? "selected" : ""}>
                            Selesai
                        </option>
                    </select>
                </td>

                <td>
                    <button class="delete-button"
                        onclick="deleteTask(${task.id})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });
}

// ========================================
// STATISTIK DASHBOARD
// ========================================

function renderStatistics() {

    document.getElementById("totalProjects").textContent = projects.length;

    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Selesai").length;
}

// ========================================
// JALANKAN SELURUH APLIKASI
// ========================================

function renderApp() {
    renderProjects();
    renderTasks();
    renderStatistics();
}

// Jalankan saat halaman dibuka
renderApp();
