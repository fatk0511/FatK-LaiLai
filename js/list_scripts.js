// #region LIST轉換頁面 -->
function playAnimation(url) {
    const content = document.getElementById('content');

    // 清空列表，切換成全畫面 iframe 顯示模式
    content.innerHTML = '';
    content.classList.add('pdf-view');

    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('allow', 'fullscreen');
    iframe.title = '文件預覽';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.display = 'block';
    iframe.style.border = '0';
    iframe.style.resize = 'none';

    // 不設定 scrolling="no"，保留 Google Drive PDF 閱讀器內部的捲動及縮放功能
    content.appendChild(iframe);
}
// #endregion LIST轉換頁面 END -->
