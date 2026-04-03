chrome.runtime.onInstalled.addListener(() => {
  console.log("Phish Prevent Extension installed");
});

// Listen to messages from content scripts or popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "check_url") {
    fetch("http://localhost:4000/api/cbus/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: message.url })
    })
    .then(res => res.json())
    .then(data => sendResponse({ risk: data.risk, advice: data.advice }))
    .catch(err => sendResponse({ error: err.message }));
    
    return true; // Indicates async response
  }
});
