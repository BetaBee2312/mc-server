const HOST = "stalling-disturbance.tun.ply.gg";
const portInput = document.getElementById("port");
const statusText = document.getElementById("status");

document.getElementById("copyAddress").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(HOST);
    document.getElementById("copyAddress").textContent = "TERSALIN";
  } catch {
    statusText.textContent = "Salin alamat secara manual: " + HOST;
  }
});

document.getElementById("join").addEventListener("click", () => {
  const port = Number(portInput.value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    statusText.textContent = "Masukkan port publik Playit.gg yang valid terlebih dahulu.";
    portInput.focus();
    return;
  }

  const serverName = "Betabee";
  const serverAddress = HOST + ":" + port;
  const payload = encodeURIComponent(serverName + "|" + serverAddress);
  statusText.textContent = "Mencoba membuka Minecraft. Jika tidak terbuka, tambahkan server secara manual.";
  window.location.href = "minecraft://?addExternalServer=" + payload;
});