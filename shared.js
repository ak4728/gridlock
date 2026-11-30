/* =====================================================================
   GRIDLOCK! — shared helpers and the realtime "room" connection.

   The host screen and the players' phones talk through free public MQTT
   relays (no account, no server of your own). Every message is sent
   through all of the relays below at once and duplicates are dropped, so
   the game keeps working if one of them is slow or down.
   ===================================================================== */
(function () {
  "use strict";

  var BROKERS = [
    "wss://broker.emqx.io:8084/mqtt",
    "wss://broker.hivemq.com:8884/mqtt",
    "wss://test.mosquitto.org:8081"
  ];
  var BANK_KEY = "gridlock-bank-v1";

  function rid(n) {
    var abc = "abcdefghijklmnopqrstuvwxyz0123456789", out = "", buf = new Uint8Array(n);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < n; i++) out += abc[buf[i] % abc.length];
    return out;
  }

  // Public stand-in for a player's secret id, so one phone can't buzz as another.
  function hashKey(id) {
    var h = 0x811c9dc5;
    for (var i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(36);
  }

  function el(tag, props) {
    var n = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === "text") n.textContent = props[k];
      else if (k === "on") Object.keys(props.on).forEach(function (ev) { n.addEventListener(ev, props.on[ev]); });
      else if (k === "style") n.setAttribute("style", props[k]);
      else if (k in n) n[k] = props[k];
      else n.setAttribute(k, props[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return n;
  }

  // Questions edited in the browser (edit.html) win over questions.js.
  function loadCustomBank() {
    try {
      var b = JSON.parse(localStorage.getItem(BANK_KEY));
      if (b && Array.isArray(b.categories)) return b;
    } catch (e) {}
    return null;
  }
  function loadBank() {
    return loadCustomBank() || window.QUESTION_BANK || { categories: [], final: [] };
  }

  /* role: "host" listens for player messages and broadcasts the game state;
           "player" does the reverse.
     handlers: { message(obj), up(), status(connected, total) }            */
  function open(room, role, handlers) {
    var base = "gridlock-v1/" + room + "/";
    var subT = base + (role === "host" ? "in" : "state");
    var pubT = base + (role === "host" ? "state" : "in");
    var seen = {}, order = [], clients = [], closed = false;
    var decoder = new TextDecoder();

    function live() { return clients.filter(function (c) { return c.connected; }).length; }
    function status() { if (!closed && handlers.status) handlers.status(live(), clients.length); }

    if (window.mqtt) BROKERS.forEach(function (url) {
      var c;
      try {
        c = window.mqtt.connect(url, {
          clientId: "gl_" + rid(14), clean: true, keepalive: 20,
          reconnectPeriod: 2000, connectTimeout: 10000, queueQoSZero: false
        });
      } catch (e) { return; }
      clients.push(c);
      c.on("connect", function () {
        c.subscribe(subT, { qos: 0 }, function () {
          status();
          if (!closed && handlers.up) handlers.up();
        });
      });
      c.on("close", status);
      c.on("error", function () {});
      c.on("message", function (topic, payload) {
        if (closed) return;
        var m;
        try { m = JSON.parse(decoder.decode(payload)); } catch (e) { return; }
        if (!m || typeof m !== "object" || typeof m._ !== "string") return;
        if (seen[m._]) return;
        seen[m._] = 1; order.push(m._);
        if (order.length > 600) delete seen[order.shift()];
        handlers.message(m);
      });
    });
    status();

    return {
      send: function (m) {
        if (closed) return;
        m._ = rid(10);
        var s = JSON.stringify(m);
        clients.forEach(function (c) { if (c.connected) c.publish(pubT, s, { qos: 0 }); });
      },
      live: live,
      close: function () {
        closed = true;
        clients.forEach(function (c) { try { c.end(true); } catch (e) {} });
      }
    };
  }

  window.Gridlock = {
    open: open, rid: rid, hashKey: hashKey, el: el,
    loadBank: loadBank, loadCustomBank: loadCustomBank, BANK_KEY: BANK_KEY
  };
})();
