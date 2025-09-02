document.addEventListener('DOMContentLoaded', function () {
    // 選取所有 class 為 'day-title' 的元素 (也就是每天的標題)
    const dayTitles = document.querySelectorAll('.day-title');

    // 為每一個標題加上點擊事件監聽器
    dayTitles.forEach(title => {
        title.addEventListener('click', function () {
            
            // 找到這個標題對應的內容區塊 (就在標題的下一個元素)
            const content = this.nextElementSibling;
            
            // 切換 'show' class，CSS 會根據這個 class 決定是否顯示內容
            content.classList.toggle('show');
            
            // 變更標題後方的箭頭方向，提供視覺回饋
            if (content.classList.contains('show')) {
                this.textContent = this.textContent.replace('▼', '▲');
            } else {
                this.textContent = this.textContent.replace('▲', '▼');
            }
        });
    });
});