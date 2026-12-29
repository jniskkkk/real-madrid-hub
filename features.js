// Extra features: favourites, dark mode, comparison, Dream XI and countdown.
// Loaded after the main script in index.html.

function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
}
function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ }
}
const byId = id => document.getElementById(id);
const findPlayer = id => PLAYERS.find(p => p.id === id);

/* ---------- 1. Favourites ---------- */
function paintStars() {
    document.querySelectorAll(".star").forEach(star => {
        const on = favourites.has(star.dataset.id);
        star.textContent = on ? "★" : "☆";
        star.setAttribute("aria-pressed", on);
        star.setAttribute("aria-label", (on ? "Remove from" : "Add to") + " favourites");
    });
}
document.querySelectorAll(".card[data-id]").forEach(card => {
    const star = document.createElement("button");
    star.type = "button";
    star.className = "star";
    star.dataset.id = card.dataset.id;
    star.addEventListener("keydown", e => e.stopPropagation());
    star.addEventListener("click", e => {
        e.stopPropagation(); // don't open the popup
        const id = star.dataset.id;
        favourites.has(id) ? favourites.delete(id) : favourites.add(id);
        save("rm-favourites", [...favourites]);
        paintStars();
        filterPlayers();
    });
    card.appendChild(star);
});
paintStars();

/* ---------- 2. Dark mode ---------- */
const themeButton = byId("themeButton");
function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeButton.textContent = dark ? "☀️" : "🌙";
    themeButton.setAttribute("aria-label", dark ? "Use light mode" : "Use dark mode");
}
setTheme(load("rm-dark", false));
themeButton.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    setTheme(dark);
    save("rm-dark", dark);
});

/* ---------- 3. Player comparison ---------- */
const selectA = byId("compareA");
const selectB = byId("compareB");
[selectA, selectB].forEach(select => {
    PLAYERS.forEach(p => select.add(new Option(p.name, p.id)));
    select.addEventListener("change", compare);
});
selectA.value = "ronaldo";
selectB.value = "benzema";

function compare() {
    const a = findPlayer(selectA.value);
    const b = findPlayer(selectB.value);
    const perGame = p => typeof p.stats.goals === "number"
        ? (p.stats.goals / p.stats.appearances).toFixed(2) : "-";
    const rows = [
        ["Position", a.position, b.position],
        ["Nationality", a.nationality, b.nationality],
        ["At Real Madrid", a.era, b.era],
        ["Appearances", a.stats.appearances, b.stats.appearances, true],
        ["Goals", a.stats.goals, b.stats.goals, true],
        ["Goals per game", perGame(a), perGame(b), true],
        ["Trophies", a.stats.trophies, b.stats.trophies, true]
    ];
    const cell = (value, other, numeric) => {
        const best = numeric && Number(value) > Number(other);
        return `<td class="${best ? "best" : ""}">${value === "-" ? "Not added" : value}</td>`;
    };
    byId("compareTable").innerHTML =
        `<thead><tr><th>Stat</th><th>${a.name}</th><th>${b.name}</th></tr></thead><tbody>` +
        rows.map(([label, x, y, n]) => `<tr><th>${label}</th>${cell(x, y, n)}${cell(y, x, n)}</tr>`).join("") +
        "</tbody>";
}
compare();

/* ---------- 4. Dream XI (4-3-3) ---------- */
const formation = [["FWD", 3], ["MID", 3], ["DEF", 4], ["GK", 1]];
let dreamTeam = load("rm-dream-xi", []);
const slots = [];

formation.forEach(([group, count]) => {
    const row = document.createElement("div");
    row.className = "pitch-row";
    for (let i = 0; i < count; i++) {
        const index = slots.length;
        const select = document.createElement("select");
        select.setAttribute("aria-label", `${group} ${i + 1}`);
        select.add(new Option(`+ ${group}`, ""));
        PLAYERS.filter(p => GROUPS[p.position] === group)
            .forEach(p => select.add(new Option(p.name, p.id)));
        select.value = dreamTeam[index] || "";
        select.addEventListener("change", () => {
            dreamTeam = slots.map(s => s.value);
            save("rm-dream-xi", dreamTeam);
            updateTeam();
        });
        slots.push(select);
        row.appendChild(select);
    }
    byId("pitch").appendChild(row);
});

function updateTeam() {
    const picked = slots.map(s => s.value).filter(Boolean);
    slots.forEach(select => {
        [...select.options].forEach(option => {
            // a player can only be picked once
            option.disabled = option.value !== "" && option.value !== select.value && picked.includes(option.value);
        });
        select.classList.toggle("filled", select.value !== "");
    });
    byId("teamCount").textContent = picked.length === 11
        ? "Your Dream XI is complete! 🏆" : `${picked.length} of 11 players picked`;
}
byId("clearTeam").addEventListener("click", () => {
    slots.forEach(s => s.value = "");
    dreamTeam = [];
    save("rm-dream-xi", dreamTeam);
    updateTeam();
});
updateTeam();

/* ---------- 5. Countdown ---------- */
const matchInput = byId("matchDate");
matchInput.value = load("rm-clasico", "");
matchInput.addEventListener("input", () => {
    save("rm-clasico", matchInput.value);
    tick();
});

function tick() {
    const output = byId("countdown");
    if (!matchInput.value) {
        output.textContent = "Enter the match date and time to start.";
        return;
    }
    const left = new Date(matchInput.value) - new Date();
    if (left <= 0) {
        output.textContent = "That time has passed. Enter the next match.";
        return;
    }
    const s = Math.floor(left / 1000);
    output.textContent = `${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ` +
        `${Math.floor(s / 60) % 60}m ${s % 60}s`;
}
tick();
setInterval(tick, 1000);