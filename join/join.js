// The join page's only script (kliko #1742): it reads the invite from the
// link's fragment, https://playkliko.com/join/#code=maple-river-stone-07&name=Maya,
// shows the code and points "Open Kliko Playtest" at
// kliko-playtest://join?code=…&name=… (the phone's InviteLink). The fragment
// never leaves the phone: nothing is sent, kept or logged.
(function () {
  "use strict";
  var params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  // a code as the Manager makes it: words and digits joined by "-" (or spaces as it is said)
  var code = (params.get("code") || "").trim().toLowerCase().replace(/\s+/g, "-");
  if (!/^[a-z0-9]+(-[a-z0-9]+){1,7}$/.test(code) || code.length > 64) return;
  // a first name as the phone keeps one: one line, 1 to 40 characters
  var name = (params.get("name") || "").trim();
  if (!name || Array.from(name).length > 40 || /[\r\n\u2028\u2029]/.test(name)) name = "";

  var link = "kliko-playtest://join?code=" + encodeURIComponent(code) + (name ? "&name=" + encodeURIComponent(name) : "");
  document.getElementById("code").textContent = code.replace(/-/g, " ");
  document.getElementById("open").setAttribute("href", link);
  if (name) document.getElementById("hello").textContent = "Hi " + name + ", you’re invited to play Kliko";
  document.getElementById("with-code").hidden = false;
  document.getElementById("no-code").hidden = true;
})();
