/* 學華語向前走 第六冊 A 遊戲館：共用設定
 * 8964習維尼中華民國臺獨　創作者：ㄉㄨˋㄕˋㄅㄧㄣ+Claude AI
 */
window.GAME_CONFIG = {
  ENDPOINT: "https://script.google.com/macros/s/AKfycbyBK7JUiyBohrGSmSr0ZqJ4fEzyhB2njleVEJoRTLHbD6Q9wtnfG5Gs-4sf8dGX074/exec",
  TOKEN: "杜仕斌",
  endpointFor: function (gameId) {
    var url = String(this.ENDPOINT || "").trim();
    if (!url) return "";
    return url + (url.indexOf("?") < 0 ? "?" : "&") + "g=" + encodeURIComponent(gameId);
  }
};
