// Listen for page load and alert the user for risky sites
window.addEventListener("load", () => {
  const currentUrl = window.location.href;
  chrome.runtime.sendMessage({ action: "check_url", url: currentUrl }, response => {
    if (response && response.risk && response.risk > 70) {
      alert(`⚠️ High-risk site detected!\nAdvice: ${response.advice}`);
    }
  });
});
