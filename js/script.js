// #region TOP BAR -->
function goToHomePage() {
  // 在這裡添加返回首頁的程式碼
  window.location.href="http://fatk0511.asuscomm.com:4443/";
}

function toggleMenu() {
  var dropdownMenu = document.getElementById("menuDropdown");
  dropdownMenu.classList.toggle("active");
}
// #endregion TOP BAR END -->



// #region FOOTER -->
function playAnimation(element, url) {
  if (!element.classList.contains('clicked')) {
    var footerItems = document.querySelectorAll('.footer-item');
    footerItems.forEach(item => {
      if (item !== element) {
        item.classList.remove('clicked');
      }
    });
    element.classList.toggle('clicked');
  }
  // #region CONTENT -->
    var content = document.getElementById('content');
    content.innerHTML = ''; // 清空内容，以便加载新内容
    var iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.style.width = '100%'; // 设置 iframe 宽度为100%，充满 content 区域
    iframe.style.height = '100%'; // 填滿中間內容區，避免撐高外層頁面
    iframe.style.display = 'block';
    iframe.style.border = 'none'; // 移除 iframe 邊框
    content.appendChild(iframe);
  // #endregion CONTENT END -->
}

// #endregion FOOTER END -->






