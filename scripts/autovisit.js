// 用于存储请求开始时间的对象
// const requestTimings = {};

// Auto visit youtube
// Through chrome.tab
chrome.tabs.create(
  {
    url: "https://www.youtube.com",
    active: true, // 可选：在后台标签打开
  },
  function (tab) {
    console.log("tab page create:", tab.id);
  }
);

// 监听请求开始
chrome.webRequest.onBeforeRequest.addListener(
  function (details) {
    // 存储请求开始时间
    // requestTimings[details.requestId] = {
    //   startTime: details.timeStamp,
    //   url: details.url,
    // };
    console.log(details.url)
  },
  { urls: ["https://www.youtube.com/*"] }
);

console.log("hello world")
