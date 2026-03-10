let eventTracker = new LinkedList();

function handleAddEvent() {
    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let type = document.getElementById("type").value;

    if (name == "" || date == "") {
        alert("Please enter event details!");
        return;
    }

    eventTracker.add({ name, date, type });
    render();
}

function render() {
    let events = eventTracker.toArray();
    
    // Sorting logic (Data Structures refinement)
    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    let html = "";
    events.forEach((e, i) => {
        html += `
            <div class="card ${e.type.toLowerCase()}">
                <div class="content">
                    <h2>${e.name}</h2>
                    <h3>${e.type} Event</h3>
                    <p>Scheduled: ${e.date}</p>
                    <div class="timer" id="timer${i}"></div>
                </div>
            </div>`;
    });

    document.getElementById("events").innerHTML = html;
    events.forEach((e, i) => updateCountdown(e.date, "timer" + i));
}

function updateCountdown(date, id) {
    let target = new Date(date).getTime();
    setInterval(() => {
        let now = new Date().getTime();
        let gap = target - now;
        let element = document.getElementById(id);
        if (!element) return;

        if (gap < 0) {
            element.innerHTML = "EVENT LIVE";
            return;
        }

        let d = Math.floor(gap / (1000 * 60 * 60 * 24));
        let h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
        let s = Math.floor((gap % (1000 * 60)) / 1000);

        element.innerHTML = `Starts In: ${d}d ${h}h ${m}m ${s}s`;
    }, 1000);
}