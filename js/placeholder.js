/* NẾP VIỆT — khung giữ chỗ trung tính.
   Chỉ dùng khi một góc nhìn có src: null. Đây là bản vẽ đo tỷ lệ, không phải phục dựng trang phục:
   nó giữ đúng tỷ lệ ảnh, bề ngang phần mũ và vị trí các vùng sẽ soi cận, để thử bố cục trước khi có ảnh thật.
   Hình chỉ gồm mảng phẳng nhạt, dấu góc cắt ảnh và thước đo bên lề, để không ai nhầm với trang phục thật. */
(function () {
  "use strict";
  var NV = window.NV = window.NV || {};
  var seq = 0;

  function patternBody(motif, tint) {
    var s = 'stroke="' + tint + '" stroke-width="0.9" fill="none"';
    if (motif === "cham") return '<circle cx="4" cy="4" r="1.3" fill="' + tint + '"/><circle cx="10" cy="10" r="0.9" fill="' + tint + '"/>';
    if (motif === "song") return '<path d="M0 7 Q3 2 6 7 T12 7" ' + s + '/>';
    if (motif === "ke") return '<path d="M0 3.5 H12 M0 8.5 H12" ' + s + ' stroke-width="0.7"/><path d="M3 3.5 V8.5 M9 3.5 V8.5" ' + s + ' stroke-width="0.5"/>';
    return '<path d="M0 12 L12 0 M-3 3 L3 -3 M9 15 L15 9" ' + s + '/>';
  }

  /* Dải diềm dùng lại trong giao diện (dưới tiêu đề, trong bảng cận cảnh) */
  NV.motifURI = function (g) {
    if (g.motifSrc) return 'url("' + g.motifSrc + '")';
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12">' + patternBody(g.motif, g.tint) + "</svg>") + '")';
  };

  NV.placeholder = function (g, view) {
    var W = 300, H = Math.round(300 * g.ratio[1] / g.ratio[0]);
    var p = g.ph || {}, t = g.tint, id = "nvp" + (++seq), back = view === "sau";
    var zone = 'fill="url(#' + id + ')" stroke="' + t + '" stroke-width="0.6" stroke-opacity=".7"';   /* vùng sẽ soi cận */
    var flat = 'fill="' + t + '" fill-opacity=".13"';                                                 /* mảng thân */
    var grey = "#b3ad9f";
    var o = '<svg class="ph" viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khung giữ chỗ, chờ ảnh: ' +
      g.title + ", " + g.subtitle + (NV.viewNames[view] ? ", " + NV.viewNames[view] : "") + '"><defs><pattern id="' + id +
      '" width="12" height="12" patternUnits="userSpaceOnUse">' + patternBody(g.motif, t) + "</pattern></defs>" +
      '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';

    /* dấu góc cắt ảnh */
    var m = 12, c = 9;
    o += '<path d="M' + m + " " + (m + c) + " V" + m + " H" + (m + c) + " M" + (W - m - c) + " " + m + " H" + (W - m) + " V" + (m + c) +
      " M" + (W - m) + " " + (H - m - c) + " V" + (H - m) + " H" + (W - m - c) + " M" + (m + c) + " " + (H - m) + " H" + m + " V" + (H - m - c) +
      '" fill="none" stroke="' + grey + '" stroke-width="0.8"/>';

    if (p.object) { /* khung hiện vật: vòng tròn chỉ kích thước, thước tỷ lệ */
      var cy = H / 2 - 4;
      o += '<circle cx="150" cy="' + cy + '" r="56" ' + flat + '/><circle cx="150" cy="' + cy + '" r="56" fill="none" stroke="' + t + '" stroke-width="0.7" stroke-dasharray="2 4"/>' +
        '<circle cx="150" cy="' + cy + '" r="27" fill="#fff"/><circle cx="150" cy="' + cy + '" r="27" ' + zone + ' fill-opacity=".8"/>' +
        '<path d="M120 ' + (H - 30) + " h60 m-60 -3 v6 m30 -6 v6 m30 -6 v6" + '" stroke="' + grey + '" stroke-width="0.8" fill="none"/>';
      return o + caption(W, H, "Chờ ảnh hiện vật") + "</svg>";
    }

    /* thước đo bên lề: đỉnh mũ, vai, gấu */
    var hemY = p.short ? 262 : (p.split ? 236 : 372), hemHalf = p.aoDai ? 44 : (p.short || p.split ? 50 : 66);
    o += '<path d="M26 34 V374 M23 34 h6 M23 106 h6 M23 ' + hemY + " h6 M23 374 h6" + '" stroke="' + grey + '" stroke-width="0.7" fill="none"/>';

    /* thân: mảng phẳng, không viền */
    if (p.short || p.split || p.aoDai) {
      var lw = p.aoDai ? 58 : 44, top = p.aoDai ? 250 : hemY;
      o += '<path d="M' + (150 - lw) + " " + top + " H" + (150 + lw) + " L" + (150 + lw - 4) + " 374 H154 L150 " + (top + 24) + " L146 374 H" + (150 - lw + 4) + ' Z" fill="' + t + '" fill-opacity=".07"/>';
    }
    o += '<path d="M104 108 H196 L236 214 L212 224 L192 168 L' + (150 + hemHalf) + " " + hemY + " H" + (150 - hemHalf) + ' L108 168 L88 224 L64 214 Z" ' + flat + "/>";
    if (p.aoDai) o += '<path d="M' + (150 + hemHalf - 6) + " 372 L172 214 M" + (150 - hemHalf + 6) + ' 372 L128 214" stroke="#fff" stroke-width="1.4" fill="none"/>';
    if (p.hem && !p.aoDai) o += '<rect x="' + (150 - hemHalf + 2) + '" y="' + (hemY - 20) + '" width="' + (hemHalf * 2 - 4) + '" height="18" ' + zone + "/>";
    if (p.waist) o += '<rect x="112" y="184" width="76" height="13" ' + zone + "/>";
    if (p.cape) o += '<path d="M96 104 Q150 84 204 104 L226 150 Q150 172 74 150 Z" fill="#fff"/>' +
      '<path d="M96 104 Q150 84 204 104 L226 150 Q150 172 74 150 Z" fill="' + t + '" fill-opacity=".2"/>' +
      '<path d="M82 140 Q150 160 218 140" fill="none" stroke="#fff" stroke-width="14"/>' +
      '<path d="M82 140 Q150 160 218 140" fill="none" stroke="url(#' + id + ')" stroke-width="13"/>';
    if (back) o += '<path d="M150 108 V' + hemY + '" stroke="#fff" stroke-width="1.4" stroke-dasharray="5 5" fill="none"/>';
    else {
      if (p.chest) o += '<rect x="127" y="130" width="46" height="46" fill="#fff"/><rect x="127" y="130" width="46" height="46" ' + zone + "/>";
      if (p.collar === "tron") o += '<path d="M132 107 Q150 127 168 107 Z" fill="#fff"/>';
      if (p.collar === "cheo") o += '<path d="M134 107 L162 150 M166 107 L146 134" fill="none" stroke="#fff" stroke-width="2"/>';
      if (p.collar === "dung") o += '<rect x="139" y="96" width="22" height="13" ' + flat + ' fill-opacity=".3"/>';
    }

    /* đầu và vùng mũ: chỉ là khối chiếm chỗ đúng bề ngang */
    o += '<ellipse cx="150" cy="74" rx="18" ry="22" fill="#e9e5dc"/>';
    var hw = (p.hat || 0) * W;
    if (hw) {
      if (p.hatRound) o += '<ellipse cx="150" cy="52" rx="' + hw / 2 + '" ry="19" fill="#fff"/><ellipse cx="150" cy="52" rx="' + hw / 2 + '" ry="19" ' + zone + '/><ellipse cx="150" cy="55" rx="' + hw / 4 + '" ry="8" fill="#e9e5dc"/>';
      else if (p.brim) o += '<path d="M128 54 Q150 22 172 54 Z" ' + zone + '/><ellipse cx="150" cy="55" rx="' + hw / 2 + '" ry="7" fill="#fff"/><ellipse cx="150" cy="55" rx="' + hw / 2 + '" ry="7" ' + zone + "/>";
      else if (p.headband) o += '<rect x="' + (150 - hw / 2 + 24) + '" y="57" width="' + (hw - 48) + '" height="9" ' + zone + "/>";
      else {
        var top2 = p.hatTall ? 14 : 30, crown = "M131 58 V" + (top2 + 8) + " Q150 " + (top2 - 6) + " 169 " + (top2 + 8) + " V58 Z";
        o += '<rect x="' + (150 - hw / 2) + '" y="42" width="' + hw + '" height="10" ' + zone + "/>" +
          '<path d="' + crown + '" fill="#fff"/><path d="' + crown + '" ' + zone + "/>";
      }
    }
    return o + caption(W, H, "Chờ ảnh" + (NV.viewNames[view] ? " · " + NV.viewNames[view].toLowerCase() : "")) + "</svg>";
  };

  function caption(W, H, text) {
    return '<text x="' + (W - 24) + '" y="' + (H - 20) + '" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="7.5" letter-spacing=".4" fill="#9a9487">' + text + "</text>";
  }
})();
