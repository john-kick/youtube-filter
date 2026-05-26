(() => {
  const blacklistEl = document.querySelector("ul");
  const searchInput = document.querySelector("#search")
  const keywordInput = document.querySelector("#add-keyword");
  const addButton = document.querySelector("#add");
  const clearBlacklistButton = document.querySelector("#clear-blacklist");

  FillCurrentBlacklist(blacklistEl);

  searchInput.oninput = (e) => UpdateSearch(searchInput.value, blacklistEl);
  keywordInput.oninput = (e) => addButton.disabled = !keywordInput.value || keywordInput.value === '';
  addButton.onclick = (e) => AddToBlacklist(keywordInput.value, blacklistEl);
  clearBlacklistButton.onclick = (e) => ClearBlacklist(blacklistEl);
})()

function UpdateSearch(search, blacklistEl) {
  FillCurrentBlacklist(blacklistEl, search.toLowerCase());
}

function AddToBlacklist(keyword, blacklistEl) {
  browser.storage.local.get('config', (result) => {
    const config = result.config || { blacklist: [] };
    const lowerKeyword = keyword.toLowerCase();
    
    if (!config.blacklist.includes(lowerKeyword)) {
      config.blacklist.push(lowerKeyword);
      
      // Save to storage
      browser.storage.local.set({ config }, () => {
        // Update UI
        FillCurrentBlacklist(blacklistEl);
        
        // Clear input and disable button
        document.querySelector("#add-keyword").value = '';
        document.querySelector("#add").disabled = true;
      });
    }
  });
}

function ClearBlacklist(blacklistEl) {
  browser.storage.local.remove('config', () => {
    FillCurrentBlacklist(blacklistEl);
  });
}

function CreateListItem(keyword) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  const deleteBtn = document.createElement('button');
  
  span.textContent = keyword;
  deleteBtn.textContent = '✕';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => RemoveFromBlacklist(keyword);
  
  li.appendChild(span);
  li.appendChild(deleteBtn);
  document.querySelector('ul').appendChild(li);
}

function RemoveFromBlacklist(keyword) {
  browser.storage.local.get('config', (result) => {
    const config = result.config || { blacklist: [] };
    const index = config.blacklist.indexOf(keyword.toLowerCase());
    
    if (index > -1) {
      config.blacklist.splice(index, 1);
      
      // Save to storage
      browser.storage.local.set({ config }, () => {
        // Update UI
        const li = document.querySelector('ul').children;
        for (let i = 0; i < li.length; i++) {
          if (li[i].querySelector('span').textContent === keyword) {
            li[i].remove();
            break;
          }
        }
      });
    }
  });
}

function FillCurrentBlacklist(parent, search = "") {
  // Clear old blacklist
  parent.innerHTML = "";

  browser.storage.local.get('config', (result) => {
    const config = result.config || { blacklist: [] };
    
    config.blacklist.forEach((keyword) => {
      if (search == "" || keyword.includes(search)) {
        CreateListItem(keyword);
      }
    });
  })
}