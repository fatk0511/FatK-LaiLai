// 2025.js - 全屏年度回顧交互邏輯

// 初始化Swiper全屏滑動
const swiper = new Swiper('.mySwiper', {
    direction: 'vertical',
    slidesPerView: 1,
    mousewheel: true,
    keyboard: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    speed: 600,
    effect: 'slide',
    // 允許高內容頁面內部正常垂直滑動，避免被 Swiper 攔截導致上下無法看全
    nested: true,
    touchReleaseOnEdges: true,
});

// 初始化月度消費圖表
function initMonthlyChart() {
    const canvas = document.getElementById('monthlyChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const months = ['1月', '2月', '3月', '4月', '5月', '6月',
                    '7月', '8月', '9月', '10月', '11月', '12月'];
    const spendData = [5128, 3511, 8776, 4842, 7895, 1394,
                       752, 12331, 641, 264, 4023, 4281];

    const backgroundColors = spendData.map(value => {
        const intensity = Math.min(value / 6000, 1);
        return `rgba(255, 107, 107, ${0.35 + intensity * 0.5})`;
    });

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: '消費金額 ($)',
                data: spendData,
                backgroundColor: backgroundColors,
                borderColor: spendData.map(value =>
                    `rgba(255, 107, 107, ${0.8 + Math.min(value / 6000, 1) * 0.2})`
                ),
                borderWidth: 2,
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.78)',
                    padding: 10,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `消費金額: $${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: {
                        font: { size: 11 },
                        callback: function(value) {
                            return '$' + value;
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 11 } }
                }
            }
        }
    });
}

// 排行榜點擊交互
function setupShopInteractions() {
    const shopItems = document.querySelectorAll('.shop-item');

    shopItems.forEach(item => {
        item.addEventListener('click', function() {
            const shopName = this.querySelector('h3').textContent;
            const shopSpend = this.querySelector('strong').textContent;

            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.72);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                padding: 20px;
                animation: fadeIn 0.25s ease-out;
            `;

            modal.innerHTML = `
                <div style="background: white; padding: 26px 22px; border-radius: 20px; max-width: 420px; width: 100%; text-align: center; box-shadow: 0 15px 40px rgba(0,0,0,0.25);">
                    <h3 style="font-size: 1.4rem; margin-bottom: 14px; color: #2D3436;">📍 ${shopName}</h3>
                    <p style="font-size: 1.05rem; margin-bottom: 18px; color: #444;">
                        你在2025年共逗留 <strong style="color: #FF6B6B; font-size: 1.25rem;">${shopSpend}</strong>
                    </p>
                    <p style="color: #888; font-size: 0.85rem;">點擊任意位置關閉</p>
                </div>
            `;

            document.body.appendChild(modal);
            modal.addEventListener('click', () => modal.remove());
        });
    });
}

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', function() {
    initMonthlyChart();
    setupShopInteractions();

    const firstPageContent = document.querySelector('.page-cover .content');
    if (firstPageContent) {
        firstPageContent.style.animation = 'fadeInUp 0.8s ease-out';
    }

    swiper.on('slideChange', function() {
        const activeSlide = swiper.slides[swiper.activeIndex];
        // 切換頁面時將該頁捲回頂部
        activeSlide.scrollTop = 0;
        const content = activeSlide.querySelector('.content');
        if (content) {
            content.style.animation = 'none';
            requestAnimationFrame(() => {
                content.style.animation = 'fadeInUp 0.55s ease-out';
            });
        }
    });
});

// 顯示照片彈窗
function showPhoto(photoUrl, title) {
    if (!photoUrl) {
        alert('此事件暫無照片');
        return;
    }

    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.92);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 20px;
        animation: fadeIn 0.25s ease-out;
    `;

    const closeModal = (e) => {
        if (!e || e.key === 'Escape' || e.target === modal) {
            modal.remove();
            document.removeEventListener('keydown', closeModal);
        }
    };

    modal.innerHTML = `
        <div style="position: relative; max-width: 92vw; max-height: 90vh; text-align: center;">
            <button type="button" aria-label="關閉" style="
                position: absolute;
                top: -42px;
                right: 0;
                color: white;
                font-size: 1.3rem;
                cursor: pointer;
                width: 36px;
                height: 36px;
                border: none;
                background: rgba(255, 255, 255, 0.2);
                border-radius: 50%;
            ">✕</button>
            <div style="color: white; margin-bottom: 12px; font-size: 1.05rem; padding: 0 8px;">${title}</div>
            <img src="${photoUrl}"
                 alt="${title}"
                 style="
                     max-width: 100%;
                     max-height: 68vh;
                     border-radius: 12px;
                     box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                     cursor: zoom-in;
                     transition: transform 0.25s ease;
                 "
                 onerror="this.onerror=null; this.src='../images/default_photo.jpg'; this.alt='照片加載失敗'">
            <div style="color: rgba(255, 255, 255, 0.7); margin-top: 12px; font-size: 0.85rem;">
                點擊圖片放大 • 點擊背景或按 ESC 關閉
            </div>
        </div>
    `;

    const closeBtn = modal.querySelector('button');
    const img = modal.querySelector('img');
    closeBtn.addEventListener('click', () => closeModal());
    img.addEventListener('click', (e) => {
        e.stopPropagation();
        const zoomed = img.style.transform === 'scale(1.45)';
        img.style.transform = zoomed ? 'scale(1)' : 'scale(1.45)';
        img.style.cursor = zoomed ? 'zoom-in' : 'zoom-out';
    });

    document.addEventListener('keydown', closeModal);
    modal.addEventListener('click', closeModal);
    document.body.appendChild(modal);
}

// 添加淡入動畫
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

// 打開YouTube影片彈窗
function openYouTubeVideo() {
    const youtubeVideoId = 'FdHPAiZ1R1c';

    const modal = document.createElement('div');
    modal.className = 'youtube-modal';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.92);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 16px;
        animation: fadeIn 0.25s ease-out;
    `;

    const closeModal = (e) => {
        if (!e || e.key === 'Escape' || e.target === modal) {
            modal.remove();
            document.removeEventListener('keydown', closeModal);
        }
    };

    modal.innerHTML = `
        <div style="
            position: relative;
            width: 100%;
            max-width: 820px;
            max-height: 90vh;
            overflow-y: auto;
            background: #141414;
            border-radius: 20px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
        ">
            <button type="button" aria-label="關閉" style="
                position: absolute;
                top: 12px;
                right: 12px;
                width: 36px;
                height: 36px;
                background: rgba(0, 0, 0, 0.45);
                border: none;
                border-radius: 50%;
                cursor: pointer;
                z-index: 10;
                font-size: 1.2rem;
                color: white;
            ">✕</button>

            <div style="
                padding: 18px 48px 18px 20px;
                background: linear-gradient(90deg, #FF0000, #FF6B6B);
                color: white;
                text-align: center;
                font-size: 1.2rem;
                font-weight: bold;
            ">
                🎬 我們的2025年度回顧影片
            </div>

            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; background: #000;">
                <iframe
                    src="https://www.youtube.com/embed/${youtubeVideoId}?si=4wbruZP9n3FF2U0x"
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                    title="2025年度回顧影片">
                </iframe>
            </div>

            <div style="
                padding: 16px 20px;
                color: rgba(255, 255, 255, 0.85);
                text-align: center;
                font-size: 0.95rem;
                line-height: 1.6;
            ">
                <p>🎉 重溫2025年的精彩瞬間 · ✈️ 旅行足跡 • 💍 新婚喜悅</p>
                <div style="margin-top: 12px; padding: 10px; background: rgba(255, 255, 255, 0.06); border-radius: 10px;">
                    <p style="color: #FFAAAA; font-size: 0.85rem; margin-bottom: 8px;">
                        若嵌入播放器無法顯示，可直接前往 YouTube 觀看：
                    </p>
                    <a href="https://youtu.be/${youtubeVideoId}"
                       target="_blank"
                       rel="noopener noreferrer"
                       style="
                           display: inline-block;
                           background: #FF0000;
                           color: white;
                           padding: 8px 20px;
                           border-radius: 20px;
                           text-decoration: none;
                           font-weight: bold;
                           font-size: 0.92rem;
                       ">
                       ▶️ 前往 YouTube 觀看
                    </a>
                </div>
            </div>
        </div>
    `;

    modal.querySelector('button').addEventListener('click', () => closeModal());
    document.addEventListener('keydown', closeModal);
    modal.addEventListener('click', closeModal);
    document.body.appendChild(modal);
}
