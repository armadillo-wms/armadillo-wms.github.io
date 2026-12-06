function showBrowser(browser) {
  var chrome = document.getElementById("chrome");
  var safari = document.getElementById("safari");
  var edge = document.getElementById("edge");

  if (!chrome || !safari || !edge) return;

  chrome.style.display = browser === "chrome" ? "block" : "none";
  safari.style.display = browser === "safari" ? "block" : "none";
  edge.style.display = browser === "edge" ? "block" : "none";
}
