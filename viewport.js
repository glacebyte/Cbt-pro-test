const qrData = sessionStorage.getItem("qrResult");
  if (qrData && /^https?:\/\//i.test(qrData)) {
    document.getElementById("webview").src = qrData;
  }

const clockEl = document.getElementById("clockDisplay");
const batteryEl = document.getElementById("batteryDisplay");

function updateClock() {
    const now = new Date();
    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");
    clockEl.textContent = `${h}:${m}`;
}

async function updateBattery() {
    if (!navigator.getBattery) {
        batteryEl.textContent = "--%";
        return;
    }

    const battery = await navigator.getBattery();

    function render() {
        const percent = Math.round(battery.level * 100);
        batteryEl.textContent = percent + "%";
    }

    render();

    battery.addEventListener("levelchange", render);
}

setInterval(updateClock, 1000);
updateClock();
updateBattery();
