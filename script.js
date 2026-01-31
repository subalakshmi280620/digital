function updateClock() {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();
  let ampm = h >= 12 ? "PM" : "AM";

  h = h % 12 || 12;
  m = m.toString().padStart(2, "0");
  s = s.toString().padStart(2, "0");

  document.getElementById("time").innerText = `${h}:${m}:${s} ${ampm}`;
  document.getElementById("date").innerText = now.toDateString();
}

setInterval(updateClock, 1000);
updateClock();
