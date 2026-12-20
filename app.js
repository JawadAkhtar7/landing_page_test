(function () {
  // Grams per unit and purity per karat (standard values).
  var UNITS = [
    ["g", "Gram", 1],
    ["tola", "Tola", 11.6638038],
    ["oz", "Troy ounce", 31.1034768],
    ["masha", "Masha", 0.9719837],
  ];
  var KARATS = [
    ["24K", 0.999],
    ["22K", 0.9167],
    ["21K", 0.875],
    ["18K", 0.75],
    ["14K", 0.585],
  ];

  var $ = function (id) {
    return document.getElementById(id);
  };
  var num = function (v) {
    var n = Number(String(v || "").replace(/,/g, "").trim());
    return isFinite(n) && n >= 0 ? n : 0;
  };
  var fmt = function (n, d) {
    return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  };

  function radios(boxId, name, items, checked) {
    var box = $(boxId);
    items.forEach(function (it) {
      var l = document.createElement("label");
      var r = document.createElement("input");
      r.type = "radio";
      r.name = name;
      r.value = it[0];
      r.checked = it[0] === checked;
      var s = document.createElement("span");
      s.textContent = it[0].indexOf("K") > 0 ? it[0] : it[1];
      l.append(r, s);
      box.append(l);
    });
  }
  radios("units", "unit", UNITS, "g");
  radios("karatOpts", "karat", KARATS, "22K");

  var picked = function (name) {
    var r = document.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : "";
  };

  function calc() {
    var price = num($("price").value);
    var cur = $("cur").value.trim().toUpperCase();
    var money = function (n) {
      return (cur ? cur + " " : "") + fmt(n, 2);
    };
    var unit = UNITS.find(function (u) {
      return u[0] === picked("unit");
    });
    var karat = KARATS.find(function (k) {
      return k[0] === picked("karat");
    });
    var grams = num($("weight").value) * unit[2];
    if (!price) {
      $("rValue").textContent = "Enter today's price";
      $("rCalc").textContent = "";
      $("rTotal").hidden = true;
      return;
    }
    // 24K is 99.9%: price per gram of another karat = 24K price × (purity / 0.999).
    var perGram = (price * karat[1]) / 0.999;
    var value = grams * perGram;
    $("rValue").textContent = money(value);
    $("rCalc").textContent = fmt(grams, 3) + " g of " + karat[0] + " gold × " + money(perGram) + " per gram";
    var m = Math.min(100, num($("making").value));
    $("rTotal").hidden = !m;
    if (m) $("rTotal").textContent = "With " + m + "% making charges: " + money(value * (1 + m / 100));
  }
  $("calc").addEventListener("input", calc);
  $("calc").addEventListener("change", calc);

  // Converter
  var conv = $("conv");
  var CONV = UNITS.concat([["ratti", "Ratti", 11.6638038 / 96]]);
  CONV.forEach(function (u) {
    var l = document.createElement("label");
    l.textContent = u[1];
    var i = document.createElement("input");
    i.inputMode = "decimal";
    i.autocomplete = "off";
    i.dataset.g = u[2];
    i.value = u[0] === "tola" ? "1" : "";
    l.append(i);
    conv.append(l);
  });
  function convert(from) {
    var g = num(from.value) * Number(from.dataset.g);
    conv.querySelectorAll("input").forEach(function (i) {
      if (i !== from) i.value = from.value.trim() === "" ? "" : String(Math.round((g / Number(i.dataset.g)) * 10000) / 10000);
    });
  }
  conv.addEventListener("input", function (e) {
    convert(e.target);
  });
  convert(conv.querySelectorAll("input")[1]);

  $("year").textContent = new Date().getFullYear();
})();
