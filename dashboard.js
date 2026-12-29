// Player dashboard. Uses PLAYERS from players.js.
const dashSelect = document.getElementById("dashPlayer");
PLAYERS.forEach(p => dashSelect.add(new Option(p.name, p.id)));

const panel = "rounded-2xl border border-solid border-[var(--line)] bg-[var(--surface)] p-5";

function showDashboard() {
    const p = PLAYERS.find(player => player.id === dashSelect.value);
    const { appearances, goals, trophies } = p.stats;
    const hasStats = typeof appearances === "number";

    const tiles = [
        ["Appearances", appearances],
        ["Goals", goals],
        ["Trophies", trophies],
        ["Goals per game", hasStats ? (goals / appearances).toFixed(2) : "-"]
    ].map(([label, value]) => `
        <div class="${panel} text-center">
            <div class="text-3xl font-bold">${value === "-" ? "–" : value}</div>
            <div class="text-sm text-[var(--muted)]">${label}</div>
        </div>`).join("");

    // Each bar compares the player with the highest number in your data
    const bars = !hasStats ? `<p class="m-0">No career numbers for ${p.name} yet. Add them in players.js.</p>` :
        ["appearances", "goals", "trophies"].map(key => {
            const value = p.stats[key];
            if (typeof value !== "number") return "";
            const best = Math.max(...PLAYERS.map(x => Number(x.stats[key]) || 0));
            return `
                <div class="mb-3">
                    <div class="flex justify-between text-sm"><span class="capitalize">${key}</span><span>${value} of ${best}</span></div>
                    <div class="h-3 rounded-full bg-[var(--line)]">
                        <div class="h-3 rounded-full bg-[#d4af37]" style="width: ${value / best * 100}%"></div>
                    </div>
                </div>`;
        }).join("");

    document.getElementById("dashboard").innerHTML = `
        <div class="${panel} flex flex-wrap items-center gap-5">
            <img src="${p.image}" alt="${p.name}" class="size-40 rounded-full object-cover object-top border-4 border-solid border-[#d4af37]">
            <div class="flex-1 min-w-52">
                <h3 class="m-0! text-2xl">${p.name}</h3>
                <p class="my-1">${p.position} • ${p.number} • ${p.nationality}</p>
                <p class="my-1">At Real Madrid: ${p.era}</p>
                <p class="my-1 text-[var(--muted)]">${p.bio}</p>
            </div>
        </div>
        <div class="grid grid-cols-4 max-md:grid-cols-2 gap-3 my-4">${tiles}</div>
        <div class="${panel}">
            <h3 class="mt-0!">Compared with the best in this site</h3>
            ${bars}
        </div>`;
}

dashSelect.addEventListener("change", showDashboard);
dashSelect.value = "ronaldo";
showDashboard();

/* ---------- All player records ---------- */
const recordSearch = document.getElementById("recordSearch");
const recordPosition = document.getElementById("recordPosition");
const recordSort = document.getElementById("recordSort");
// ignore accents, so "modric" finds "Modrić"
const plain = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function showRecords() {
    const query = plain(recordSearch.value);
    const column = Number(recordSort.value);
    const list = RECORDS
        .filter(r => plain(r[0] + " " + r[2]).includes(query))
        .filter(r => !recordPosition.value || r[1] === recordPosition.value)
        .sort((a, b) => column === 0 ? a[0].localeCompare(b[0]) : b[column] - a[column]);

    document.getElementById("recordCount").textContent = `${list.length} players`;
    document.getElementById("recordRows").innerHTML = list
        .map(r => `<tr>${r.map(value => `<td>${value}</td>`).join("")}</tr>`)
        .join("");
}

[recordSearch, recordPosition, recordSort].forEach(control => control.addEventListener("input", showRecords));
showRecords();