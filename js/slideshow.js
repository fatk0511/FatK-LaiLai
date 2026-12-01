// 註冊 Service Worker v2 讓同一裝置第二次開啟秒讀本地圖片快取
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch((err) => {
    console.warn("SW 註冊略過:", err);
  });
}

document.addEventListener("DOMContentLoaded", async function () {
  const slideshowContainer = document.getElementById("slideshow-container");
  if (!slideshowContainer) return;

  const isMobile = window.innerWidth <= 767;
  const folder = isMobile ? "phone" : "windows";
  const imgClass = isMobile ? "background-image" : "background-image2";

  const owner = "fatk0511";
  const repo = "FatK-LaiLai";
  const branch = "main";
  const dirPath = `images/slideshowImage/${folder}`;
  const cacheKey = `slideshow_v2_${folder}`;

  // Fisher-Yates 隨機打亂陣列
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // 生成清單指紋，用來判斷你有冇加減相或改檔名
  function getListSignature(list) {
    return list.join("|");
  }

  // 向 GitHub API 拎最新圖片清單
  async function fetchImageListFromGitHub() {
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${dirPath}?ref=${branch}&_t=${Date.now()}`;
    const res = await fetch(apiUrl, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`GitHub API 讀取失敗: ${res.status}`);
    }

    const items = await res.json();
    return items
      .filter((item) => item.type === "file" && /\.(jpg|jpeg|png|webp)$/i.test(item.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      .map((item) => `${dirPath}/${item.name}`);
  }

  // 預載全部圖片，確保完成後先開始輪播
  function preloadAllImages(urls) {
    return Promise.all(
      urls.map(
        (url) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(url);
            img.onerror = () => resolve(null);
            img.src = url;
          })
      )
    ).then((results) => results.filter(Boolean));
  }

  let savedData = null;
  const rawSaved = localStorage.getItem(cacheKey);
  if (rawSaved) {
    try {
      savedData = JSON.parse(rawSaved);
    } catch {
      savedData = null;
    }
  }

  let images = [];
  let latestFromApi = null;

  try {
    latestFromApi = await fetchImageListFromGitHub();
  } catch (err) {
    console.warn("讀取最新 GitHub 清單失敗，改用本地快取:", err);
  }

  if (latestFromApi && latestFromApi.length > 0) {
    const newSig = getListSignature(latestFromApi);
    const oldSig = savedData ? savedData.sig : "";

    // 每次都更新本地記錄；如果清單有加減相，就用最新清單
    localStorage.setItem(
      cacheKey,
      JSON.stringify({
        sig: newSig,
        list: latestFromApi,
        updatedAt: Date.now()
      })
    );

    if (newSig !== oldSig) {
      console.log("偵測到圖片有變動，已自動更新走馬燈清單！");
    }
    images = latestFromApi;
  } else if (savedData && Array.isArray(savedData.list) && savedData.list.length > 0) {
    // 離線或 API 暫時限流時，直接用上次存低嘅清單
    images = savedData.list;
  }

  if (!images.length) {
    slideshowContainer.innerHTML = "";
    return;
  }

  // 每次開都隨機打亂播放次序
  const shuffledImages = shuffleArray(images);

  // 等全部圖片載入完先渲染同啟動計時器
  const loadedImages = await preloadAllImages(shuffledImages);
  if (!loadedImages.length) {
    slideshowContainer.innerHTML = "";
    return;
  }

  slideshowContainer.innerHTML = loadedImages
    .map(
      (src) => `
      <div class="mySlides fade">
        <img class="${imgClass}" src="${src}" alt="slideshow">
      </div>
    `
    )
    .join("");

  const slides = slideshowContainer.querySelectorAll(".mySlides");
  if (!slides.length) return;

  let currentSlide = 0;
  slides[0].style.display = "flex";

  if (slides.length > 1) {
    setInterval(() => {
      slides[currentSlide].style.display = "none";
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].style.display = "flex";
    }, 4444);
  }
});
