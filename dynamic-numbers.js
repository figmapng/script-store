document.addEventListener('DOMContentLoaded', function() {
    const el = document.querySelector('.dynamic-number');
    if (!el) return;

    const minLimit = 31; // Бұдан төмен түспейді
    let savedTotal = localStorage.getItem('whatsapp_places_count');
    let currentTotal;

    // 1. БАСТАПҚЫ САН ЖӘНЕ ОБНОВИТЬ ЛОГИКАСЫ (1-5%)
    if (savedTotal) {
        currentTotal = parseInt(savedTotal);
        
        if (currentTotal > minLimit) {
            // Азаю пайызы: 1% бен 5% аралығында кездейсоқ сан
            let dropPercent = Math.random() * (0.05 - 0.01) + 0.01; 
            let dropAmount = Math.floor(currentTotal * dropPercent);
            
            // Егер есептелген сан 1-ден аз болса, кем дегенде 1-ге азайтсын
            if (dropAmount < 1) dropAmount = 1;
            
            currentTotal = Math.max(minLimit, currentTotal - dropAmount);
            localStorage.setItem('whatsapp_places_count', currentTotal);
        }
    } else {
        // Бірінші рет кіргендегі рандом (150-480)
        currentTotal = Math.floor(Math.random() * (480 - 150 + 1)) + 150;
        localStorage.setItem('whatsapp_places_count', currentTotal);
    }

    // Алғашқы санды экранға шығару
    el.innerText = currentTotal;

    // 2. РЕАЛТАЙМ АЗАЮ ФУНКЦИЯСЫ (КҮТІП ОТЫРҒАН АДАМ ҮШІН)
    function updateNumber() {
        if (currentTotal <= minLimit) return;

        let oldTotalStr = currentTotal.toString();
        currentTotal--; // Тікелей эфирде 1 санға азайту
        localStorage.setItem('whatsapp_places_count', currentTotal);
        
        let newTotalStr = currentTotal.toString();
        let resultHTML = '';

        // Анимация логикасы
        if (oldTotalStr.length === newTotalStr.length) {
            for (let i = 0; i < newTotalStr.length; i++) {
                if (oldTotalStr[i] !== newTotalStr[i]) {
                    resultHTML += `<span class="digit-container">
                                    <span class="digit-old">${oldTotalStr[i]}</span>
                                    <span class="digit-new">${newTotalStr[i]}</span>
                                   </span>`;
                } else {
                    resultHTML += `<span class="digit-static">${newTotalStr[i]}</span>`;
                }
            }
        } else {
            // Таңба саны өзгергенде (мысалы 100 -> 99)
            resultHTML = `<span class="digit-container"><span class="digit-new">${newTotalStr}</span></span>`;
        }

        el.innerHTML = resultHTML;

        // Анимацияны іске қосу
        setTimeout(() => {
            const containers = el.querySelectorAll('.digit-container');
            containers.forEach(c => c.classList.add('animate'));
        }, 50);

        // КЕЛЕСІ АЗАЮ УАҚЫТЫ (3-8 секунд арасында кездейсоқ)
        let nextTick = Math.floor(Math.random() * (8000 - 3000 + 1)) + 3000;
        setTimeout(updateNumber, nextTick);
    }

    // Азаюды 4 секунд күтуден кейін бастау
    setTimeout(updateNumber, 4000);
});
