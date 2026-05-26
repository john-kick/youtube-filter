console.debug("YouTube Filter by John Kick loaded!");

let blacklist = [];

(() => {
  // Load blacklist from browser storage
  browser.storage.local.get('config', (result) => {
    const config = result.config || { blacklist: [] };
    blacklist = config.blacklist;
    console.debug("Blacklist loaded:", blacklist);
    
    // Filter initial page content
    filterVideos(blacklist);
  });

  // Set up mutation observer to filter newly loaded content
  const mutationObserver = new MutationObserver((mutationList, observer) => {
    filterVideos(blacklist);
  });
  
  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
})()

function filterVideos(blacklist) {
  const videoCards = document.querySelectorAll("ytd-rich-item-renderer");

  videoCards.forEach((card) => {
    const title = card.querySelector("h3")?.textContent;
    if (!title) return;

    const shouldHide = blacklist.some((keyword) => title.toLowerCase().includes(keyword.toLowerCase()));

    if (shouldHide) {
      card.remove();
      console.log(`Hidden: ${title}`);
    }
  });
}