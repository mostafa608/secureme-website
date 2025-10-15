async function generateHash() {
  const text = document.getElementById("textInput")?.value || '';
  const algo = document.getElementById("algo")?.value || 'SHA-256';
  const output = document.getElementById("output");
  if (!output) return;
  if (!text) { output.textContent = "Please enter text first"; return; }

  try {
    if (algo === "MD5") {
      // MD5 via CryptoJS (included in HTML)
      output.textContent = CryptoJS.MD5(text).toString();
      return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest(algo, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join("");
    output.textContent = hashHex;
  } catch (err) {
    output.textContent = "Error generating hash: " + err.message;
  }
}