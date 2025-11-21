document.addEventListener("DOMContentLoaded", () => {

    const list = document.querySelector(".tugas-list");
    const addBtn = document.getElementById("tambah-tugas");
    const hapusSemua = document.getElementById("hapus-semua-btn");
    const hapusSelesai = document.getElementById("hapus-selesai");
    const savedText = document.querySelector(".tersimpan");
    const progressFill = document.querySelector(".progress-fill");
    const progressText = document.getElementById("progress-text");

    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

    function render() {
        list.innerHTML = "";
        tasks.forEach((t, i) => {
            const item = document.createElement("div");
            item.className = "tugas-item";

            item.innerHTML = `
                <input type="checkbox" ${t.done ? "checked" : ""} data-i="${i}">
                <label>${t.text}</label>
                <span class="hapus-btn" data-i="${i}">×</span>
            `;

            list.appendChild(item);
        });

        updateProgress();
        save();
    }

    function save() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        savedText.textContent = "Tersimpan terakhir: " + new Date().toLocaleString();
    }

    function updateProgress() {
        let selesai = tasks.filter(t => t.done).length;
        progressText.textContent = selesai + " selesai";

        let percent = tasks.length === 0 ? 0 : (selesai / tasks.length) * 100;
        progressFill.style.width = percent + "%";
    }

    addBtn.addEventListener("click", () => {
        let text = prompt("Tugas baru:");
        if (!text) return;
        tasks.push({ text, done: false });
        render();
    });

    list.addEventListener("change", (e) => {
        if (e.target.type === "checkbox") {
            let i = e.target.dataset.i;
            tasks[i].done = e.target.checked;
            render();
        }
    });

    list.addEventListener("click", (e) => {
        if (e.target.classList.contains("hapus-btn")) {
            let i = e.target.dataset.i;
            tasks.splice(i, 1);
            render();
        }
    });

    hapusSemua.addEventListener("click", () => {
        if (confirm("Hapus semua tugas?")) {
            tasks = [];
            render();
        }
    });

    hapusSelesai.addEventListener("click", () => {
        tasks = tasks.filter(t => !t.done);
        render();
    });

    render();
});
