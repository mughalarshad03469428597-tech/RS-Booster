(function () {
  "use strict";

  /* Exact OSRS XP-to-level formula (from the OSRS Wiki):
     XP(L) = floor( 1/4 * sum_{x=1}^{L-1} floor( x + 300 * 2^(x/7) ) )
     Level 1 = 0 XP, Level 99 = 13,034,431 XP. */
  function xpForLevel(L) {
    if (!L || L <= 1) return 0;
    var total = 0;
    for (var x = 1; x < L; x++) {
      total += Math.floor(x + 300 * Math.pow(2, x / 7));
    }
    return Math.floor(total / 4);
  }

  /* Inverse: highest level whose required XP is <= given xp. */
  function levelFromXp(xp) {
    xp = Math.max(0, Math.floor(xp || 0));
    var lo = 1, hi = 99, ans = 1;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (xpForLevel(mid) <= xp) { ans = mid; lo = mid + 1; }
      else { hi = mid - 1; }
    }
    return ans;
  }

  function fmt(n) {
    return Number(n).toLocaleString("en-US");
  }

  function fmtShort(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(2).replace(/\.?0+$/, "") + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
    return String(Math.round(n));
  }

  var TABLE = {};
  for (var L = 1; L <= 99; L++) TABLE[L] = xpForLevel(L);

  window.OSRSXP = {
    xpForLevel: xpForLevel,
    levelFromXp: levelFromXp,
    fmt: fmt,
    fmtShort: fmtShort,
    TABLE: TABLE,
    MAX_XP: TABLE[99]
  };
})();
