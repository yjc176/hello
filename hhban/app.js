let currentWordIndex = 0;
let reviewWords = [];
let currentReviewIndex = 0;
let reviewCorrect = 0;
let reviewWrong = 0;
let showAnswer = false;
let reviewShowAnswer = false;
let currentUtterance = null;
let selectedVoice = null;

function loadVoices() {
    const voices = window.speechSynthesis.getVoices();
    selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Natural')) ||
                    voices.find(v => v.lang.includes('en') && v.name.includes('Google')) ||
                    voices.find(v => v.lang.includes('en-US')) ||
                    voices.find(v => v.lang.includes('en')) ||
                    null;
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
}

function playSound() {
    if (currentWordIndex === 0) return;
    
    const word = primarySchoolWords[currentWordIndex - 1];
    if (!word || !word.word) return;
    
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        currentUtterance = new SpeechSynthesisUtterance(word.word);
        currentUtterance.lang = 'en-US';
        currentUtterance.rate = 0.75;
        currentUtterance.pitch = 1.1;
        currentUtterance.volume = 1;
        
        if (selectedVoice) {
            currentUtterance.voice = selectedVoice;
        }
        
        const soundBtn = document.getElementById('soundBtn');
        soundBtn.classList.add('playing');
        
        currentUtterance.onend = function() {
            soundBtn.classList.remove('playing');
        };
        
        currentUtterance.onerror = function() {
            soundBtn.classList.remove('playing');
        };
        
        window.speechSynthesis.speak(currentUtterance);
    }
}

function playReviewSound() {
    if (currentReviewIndex >= reviewWords.length) return;
    
    const word = reviewWords[currentReviewIndex];
    if (!word || !word.word) return;
    
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        currentUtterance = new SpeechSynthesisUtterance(word.word);
        currentUtterance.lang = 'en-US';
        currentUtterance.rate = 0.75;
        currentUtterance.pitch = 1.1;
        currentUtterance.volume = 1;
        
        if (selectedVoice) {
            currentUtterance.voice = selectedVoice;
        }
        
        const soundBtn = document.getElementById('reviewSoundBtn');
        soundBtn.classList.add('playing');
        
        currentUtterance.onend = function() {
            soundBtn.classList.remove('playing');
        };
        
        currentUtterance.onerror = function() {
            soundBtn.classList.remove('playing');
        };
        
        window.speechSynthesis.speak(currentUtterance);
    }
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    document.querySelector(`.tab-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
    document.querySelector(`.mobile-nav-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
    
    if (tabId === 'review') {
        updateReviewCount();
    } else if (tabId === 'progress') {
        updateProgress();
    }
}

function showWord() {
    if (currentWordIndex >= primarySchoolWords.length) {
        currentWordIndex = 0;
    }
    
    const word = primarySchoolWords[currentWordIndex];
    showAnswer = false;
    
    document.getElementById('word').textContent = word.word;
    document.getElementById('phonetic').textContent = word.phonetic;
    document.getElementById('meaning').textContent = '';
    document.getElementById('example').textContent = '';
    document.getElementById('emojiContainer').textContent = word.emoji;
    
    currentWordIndex++;
}

function toggleAnswer() {
    showAnswer = !showAnswer;
    const word = primarySchoolWords[currentWordIndex - 1];
    
    if (showAnswer) {
        document.getElementById('meaning').textContent = word.meaning;
        document.getElementById('example').textContent = word.example;
    } else {
        document.getElementById('meaning').textContent = '';
        document.getElementById('example').textContent = '';
    }
}

function markMastered() {
    if (currentWordIndex > 0) {
        const word = primarySchoolWords[currentWordIndex - 1];
        updateWordProgress(word.id, true, localStorage);
        addActivity(word.word, 'mastered');
        showWord();
        updateProgress();
    }
}

function markNeedReview() {
    if (currentWordIndex > 0) {
        const word = primarySchoolWords[currentWordIndex - 1];
        updateWordProgress(word.id, false, localStorage);
        addActivity(word.word, 'reviewed');
        showWord();
        updateProgress();
    }
}

function updateReviewCount() {
    const wordsForReview = getWordsForReview(primarySchoolWords, localStorage);
    document.getElementById('reviewCount').textContent = wordsForReview.length;
}

function startReview() {
    reviewWords = getWordsForReview(primarySchoolWords, localStorage);
    
    if (reviewWords.length === 0) {
        document.getElementById('reviewComplete').style.display = 'block';
        document.getElementById('reviewedCount').textContent = '0';
        document.getElementById('correctCount').textContent = '0';
        document.getElementById('wrongCount').textContent = '0';
        return;
    }
    
    currentReviewIndex = 0;
    reviewCorrect = 0;
    reviewWrong = 0;
    reviewShowAnswer = false;
    
    document.getElementById('reviewCard').style.display = 'block';
    document.getElementById('reviewComplete').style.display = 'none';
    document.getElementById('reviewMasteredBtn').style.display = 'inline-block';
    document.getElementById('reviewForgotBtn').style.display = 'inline-block';
    document.getElementById('reviewShowBtn').style.display = 'inline-block';
    
    showReviewWord();
}

function showReviewWord() {
    if (currentReviewIndex >= reviewWords.length) {
        finishReview();
        return;
    }
    
    const word = reviewWords[currentReviewIndex];
    reviewShowAnswer = false;
    
    document.getElementById('reviewWord').textContent = word.word;
    document.getElementById('reviewPhonetic').textContent = word.phonetic;
    document.getElementById('reviewMeaning').textContent = '';
    document.getElementById('reviewExample').textContent = '';
    document.getElementById('reviewEmojiContainer').textContent = word.emoji;
}

function toggleReviewAnswer() {
    reviewShowAnswer = !reviewShowAnswer;
    const word = reviewWords[currentReviewIndex];
    
    if (reviewShowAnswer) {
        document.getElementById('reviewMeaning').textContent = word.meaning;
        document.getElementById('reviewExample').textContent = word.example;
    } else {
        document.getElementById('reviewMeaning').textContent = '';
        document.getElementById('reviewExample').textContent = '';
    }
}

function reviewMastered() {
    const word = reviewWords[currentReviewIndex];
    updateWordProgress(word.id, true, localStorage);
    reviewCorrect++;
    addActivity(word.word, 'mastered');
    currentReviewIndex++;
    showReviewWord();
}

function reviewForgot() {
    const word = reviewWords[currentReviewIndex];
    updateWordProgress(word.id, false, localStorage);
    reviewWrong++;
    addActivity(word.word, 'forgot');
    currentReviewIndex++;
    showReviewWord();
}

function finishReview() {
    document.getElementById('reviewCard').style.display = 'none';
    document.getElementById('reviewMasteredBtn').style.display = 'none';
    document.getElementById('reviewForgotBtn').style.display = 'none';
    document.getElementById('reviewShowBtn').style.display = 'none';
    document.getElementById('reviewComplete').style.display = 'block';
    
    document.getElementById('reviewedCount').textContent = reviewCorrect + reviewWrong;
    document.getElementById('correctCount').textContent = reviewCorrect;
    document.getElementById('wrongCount').textContent = reviewWrong;
    
    updateProgress();
    updateReviewCount();
}

function updateProgress() {
    const stats = getOverallStats(primarySchoolWords, localStorage);
    const todayReviewed = getTodayReviewCount(localStorage);
    
    document.getElementById('totalWords').textContent = stats.total;
    document.getElementById('masteredWords').textContent = stats.mastered;
    document.getElementById('learningWords').textContent = stats.learning;
    document.getElementById('todayReviewed').textContent = todayReviewed;
    
    const percent = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;
    document.getElementById('progressFill').style.width = percent + '%';
    document.getElementById('progressPercent').textContent = percent;
    
    updateActivityList();
}

function addActivity(word, status) {
    let activities = JSON.parse(localStorage.getItem('activities') || '[]');
    activities.unshift({
        word,
        status,
        time: new Date().toISOString()
    });
    
    if (activities.length > 20) {
        activities = activities.slice(0, 20);
    }
    
    localStorage.setItem('activities', JSON.stringify(activities));
}

function updateActivityList() {
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    const list = document.getElementById('activityList');
    
    if (activities.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #888;">暂无学习记录</p>';
        return;
    }
    
    list.innerHTML = activities.map(activity => {
        const time = new Date(activity.time).toLocaleString('zh-CN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        let statusClass = '';
        let statusText = '';
        
        switch (activity.status) {
            case 'mastered':
                statusClass = 'status-mastered';
                statusText = '✓ 掌握';
                break;
            case 'reviewed':
                statusClass = 'status-reviewed';
                statusText = '○ 复习';
                break;
            case 'forgot':
                statusClass = 'status-forgot';
                statusText = '✗ 忘记';
                break;
        }
        
        return `
            <div class="activity-item">
                <span class="activity-word">${activity.word}</span>
                <span class="activity-status ${statusClass}">${statusText}</span>
                <span style="color: #888; font-size: 0.8rem;">${time}</span>
            </div>
        `;
    }).join('');
}

// 任务和积分系统
function getDailyTarget() {
    return parseInt(localStorage.getItem('dailyTarget') || '10');
}

function saveDailyTarget() {
    const target = document.getElementById('dailyTarget').value;
    localStorage.setItem('dailyTarget', target);
    document.getElementById('dailyTargetValue').textContent = target;
    alert('每日目标已保存！');
}

function getTodayStats() {
    const today = new Date().toDateString();
    const stats = JSON.parse(localStorage.getItem('dailyStats') || '{}');
    return stats[today] || { learned: 0, reviewed: 0, coins: 0 };
}

function updateTodayStats(type, amount = 1) {
    const today = new Date().toDateString();
    const allStats = JSON.parse(localStorage.getItem('dailyStats') || '{}');
    const todayStats = allStats[today] || { learned: 0, reviewed: 0, coins: 0 };
    
    if (type === 'learn') {
        todayStats.learned += amount;
        addCoins(1);
        todayStats.coins += 1;
    } else if (type === 'review') {
        todayStats.reviewed += amount;
        addCoins(2);
        todayStats.coins += 2;
    }
    
    allStats[today] = todayStats;
    localStorage.setItem('dailyStats', JSON.stringify(allStats));
    
    checkDailyGoal();
    updateTaskUI();
}

function checkDailyGoal() {
    const todayStats = getTodayStats();
    const target = getDailyTarget();
    const totalCompleted = todayStats.learned + todayStats.reviewed;
    
    if (totalCompleted >= target && !localStorage.getItem('goalCompletedToday')) {
        addCoins(10);
        localStorage.setItem('goalCompletedToday', 'true');
        alert('🎉 恭喜！完成每日目标，获得10积分奖励！');
    }
}

function addCoins(amount) {
    const current = parseInt(localStorage.getItem('coins') || '0');
    const newTotal = current + amount;
    localStorage.setItem('coins', newTotal.toString());
    updateCoinsDisplay();
}

function spendCoins(amount) {
    const current = parseInt(localStorage.getItem('coins') || '0');
    if (current >= amount) {
        localStorage.setItem('coins', (current - amount).toString());
        updateCoinsDisplay();
        return true;
    }
    return false;
}

function getTotalCoins() {
    return parseInt(localStorage.getItem('coins') || '0');
}

function updateCoinsDisplay() {
    const coins = getTotalCoins();
    document.getElementById('coinsCount').textContent = coins;
    document.getElementById('shopCoins').textContent = coins;
    document.getElementById('totalCoins').textContent = coins;
}

function updateTaskUI() {
    const todayStats = getTodayStats();
    const target = getDailyTarget();
    const totalCompleted = todayStats.learned + todayStats.reviewed;
    const progress = Math.min((totalCompleted / target) * 100, 100);
    
    document.getElementById('todayCompleted').textContent = totalCompleted;
    document.getElementById('dailyTargetValue').textContent = target;
    document.getElementById('taskProgressFill').style.width = progress + '%';
    document.getElementById('todayCoins').textContent = todayStats.coins;
    
    // 更新连续天数
    updateStreakDays();
}

function updateStreakDays() {
    const allStats = JSON.parse(localStorage.getItem('dailyStats') || '{}');
    const dates = Object.keys(allStats).sort().reverse();
    
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < dates.length; i++) {
        const statDate = new Date(dates[i]);
        const expectedDate = new Date(today);
        expectedDate.setDate(expectedDate.getDate() - i);
        
        if (statDate.toDateString() === expectedDate.toDateString()) {
            if (allStats[dates[i]].learned > 0 || allStats[dates[i]].reviewed > 0) {
                streak++;
            } else {
                break;
            }
        } else {
            break;
        }
    }
    
    document.getElementById('streakDays').textContent = streak;
    
    // 更新累计完成数
    let totalCompleted = 0;
    Object.values(allStats).forEach(stats => {
        totalCompleted += stats.learned + stats.reviewed;
    });
    document.getElementById('totalCompleted').textContent = totalCompleted;
}

// 商城系统
function getShopItems() {
    const items = localStorage.getItem('shopItems');
    if (items) {
        return JSON.parse(items);
    }
    // 默认商品
    const defaultItems = [
        { id: 1, name: '小星星', emoji: '⭐', price: 20 },
        { id: 2, name: '小红花', emoji: '🌹', price: 30 },
        { id: 3, name: '皇冠', emoji: '👑', price: 100 },
        { id: 4, name: '奖杯', emoji: '🏆', price: 80 },
        { id: 5, name: '糖果', emoji: '🍬', price: 10 },
        { id: 6, name: '气球', emoji: '🎈', price: 15 }
    ];
    localStorage.setItem('shopItems', JSON.stringify(defaultItems));
    return defaultItems;
}

function addShopItem() {
    const name = document.getElementById('itemName').value;
    const emoji = document.getElementById('itemEmoji').value;
    const price = parseInt(document.getElementById('itemPrice').value);
    
    if (!name || !emoji || isNaN(price) || price < 1) {
        alert('请填写完整信息！');
        return;
    }
    
    const items = getShopItems();
    const newItem = {
        id: Date.now(),
        name,
        emoji,
        price
    };
    items.push(newItem);
    localStorage.setItem('shopItems', JSON.stringify(items));
    
    document.getElementById('itemName').value = '';
    document.getElementById('itemEmoji').value = '';
    document.getElementById('itemPrice').value = '';
    
    updateShopItems();
    alert('商品添加成功！');
}

function updateShopItems() {
    const items = getShopItems();
    const shopItemsDiv = document.getElementById('shopItems');
    
    if (items.length === 0) {
        shopItemsDiv.innerHTML = '<p style="text-align: center; color: #888;">暂无商品</p>';
        return;
    }
    
    shopItemsDiv.innerHTML = items.map(item => `
        <div class="shop-item">
            <div class="shop-item-emoji">${item.emoji}</div>
            <div class="shop-item-name">${item.name}</div>
            <div class="shop-item-price">💰 ${item.price} 积分</div>
            <button class="btn btn-primary" onclick="purchaseItem(${item.id})">兑换</button>
        </div>
    `).join('');
}

function purchaseItem(itemId) {
    const items = getShopItems();
    const item = items.find(i => i.id === itemId);
    
    if (!item) return;
    
    if (spendCoins(item.price)) {
        // 添加到兑换记录
        const history = JSON.parse(localStorage.getItem('purchaseHistory') || '[]');
        history.unshift({
            itemId: item.id,
            name: item.name,
            emoji: item.emoji,
            price: item.price,
            time: new Date().toISOString()
        });
        localStorage.setItem('purchaseHistory', JSON.stringify(history));
        
        updatePurchaseHistory();
        alert(`🎉 成功兑换 ${item.emoji} ${item.name}！`);
    } else {
        alert('😢 积分不足！');
    }
}

function updatePurchaseHistory() {
    const history = JSON.parse(localStorage.getItem('purchaseHistory') || '[]');
    const historyDiv = document.getElementById('purchaseHistory');
    
    if (history.length === 0) {
        historyDiv.innerHTML = '<p style="text-align: center; color: #888;">暂无兑换记录</p>';
        return;
    }
    
    historyDiv.innerHTML = history.map(item => {
        const time = new Date(item.time).toLocaleString('zh-CN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        return `
            <div class="purchase-item">
                <div class="purchase-item-info">
                    <span class="purchase-item-emoji">${item.emoji}</span>
                    <span>${item.name}</span>
                </div>
                <span style="color: #888; font-size: 0.8rem;">${time}</span>
            </div>
        `;
    }).join('');
}

// 覆盖原有函数，添加积分记录
function markMastered() {
    if (currentWordIndex > 0) {
        const word = primarySchoolWords[currentWordIndex - 1];
        updateWordProgress(word.id, true, localStorage);
        addActivity(word.word, 'mastered');
        updateTodayStats('learn');
        showWord();
        updateProgress();
        updateLearnStats();
        updateCoinsDisplay();
    }
}

function markNeedReview() {
    if (currentWordIndex > 0) {
        const word = primarySchoolWords[currentWordIndex - 1];
        updateWordProgress(word.id, false, localStorage);
        addActivity(word.word, 'reviewed');
        updateTodayStats('learn');
        showWord();
        updateProgress();
        updateLearnStats();
        updateCoinsDisplay();
    }
}

function reviewMastered() {
    const word = reviewWords[currentReviewIndex];
    updateWordProgress(word.id, true, localStorage);
    reviewCorrect++;
    addActivity(word.word, 'mastered');
    updateTodayStats('review');
    currentReviewIndex++;
    showReviewWord();
}

function reviewForgot() {
    const word = reviewWords[currentReviewIndex];
    updateWordProgress(word.id, false, localStorage);
    reviewWrong++;
    addActivity(word.word, 'forgot');
    updateTodayStats('review');
    currentReviewIndex++;
    showReviewWord();
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    document.querySelector(`.tab-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
    document.querySelector(`.mobile-nav-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
    
    if (tabId === 'review') {
        updateReviewCount();
    } else if (tabId === 'progress') {
        updateProgress();
    } else if (tabId === 'task') {
        updateTaskUI();
    } else if (tabId === 'shop') {
        updateShopItems();
        updatePurchaseHistory();
    }
}

// 习题系统
let currentExerciseIndex = 0;
let exerciseQuestions = [];
let exerciseCorrect = 0;
let exerciseWrong = 0;
let selectedAnswer = null;

function startExercise() {
    const grade = parseInt(document.getElementById('exerciseGrade').value);
    exerciseQuestions = getRandomExercises(grade, 10);
    
    if (exerciseQuestions.length === 0) {
        alert('该年级暂无习题！');
        return;
    }
    
    currentExerciseIndex = 0;
    exerciseCorrect = 0;
    exerciseWrong = 0;
    selectedAnswer = null;
    
    document.getElementById('exerciseComplete').style.display = 'none';
    document.getElementById('exerciseCard').style.display = 'block';
    document.getElementById('exerciseResult').textContent = '';
    
    showExercise();
}

function showExercise() {
    if (currentExerciseIndex >= exerciseQuestions.length) {
        finishExercise();
        return;
    }
    
    const question = exerciseQuestions[currentExerciseIndex];
    selectedAnswer = null;
    
    document.getElementById('exerciseQuestion').textContent = question.question;
    document.getElementById('exerciseHint').textContent = '';
    
    const optionsDiv = document.getElementById('exerciseOptions');
    optionsDiv.innerHTML = question.options.map((option, index) => `
        <button class="exercise-option" onclick="selectAnswer(${index})">${option}</button>
    `).join('');
    
    document.getElementById('exerciseSubmitBtn').style.display = 'none';
    document.getElementById('exerciseHintBtn').style.display = 'inline-block';
    document.getElementById('exerciseNextBtn').style.display = 'none';
    document.getElementById('exerciseResult').textContent = '';
}

function selectAnswer(index) {
    selectedAnswer = index;
    
    document.querySelectorAll('.exercise-option').forEach((btn, i) => {
        btn.classList.remove('selected', 'correct', 'wrong');
        if (i === index) {
            btn.classList.add('selected');
        }
    });
    
    document.getElementById('exerciseSubmitBtn').style.display = 'inline-block';
}

function submitAnswer() {
    if (selectedAnswer === null) {
        alert('请选择一个答案！');
        return;
    }
    
    const question = exerciseQuestions[currentExerciseIndex];
    const isCorrect = question.options[selectedAnswer] === question.answer;
    
    document.querySelectorAll('.exercise-option').forEach((btn, i) => {
        btn.disabled = true;
        if (i === selectedAnswer) {
            btn.classList.add(isCorrect ? 'correct' : 'wrong');
        }
        if (question.options[i] === question.answer) {
            btn.classList.add('correct');
        }
    });
    
    if (isCorrect) {
        exerciseCorrect++;
        addCoins(3);
        document.getElementById('exerciseResult').textContent = '✅ 正确！+3积分';
    } else {
        exerciseWrong++;
        document.getElementById('exerciseResult').textContent = `❌ 错误！正确答案：${question.answer}`;
    }
    
    document.getElementById('exerciseSubmitBtn').style.display = 'none';
    document.getElementById('exerciseHintBtn').style.display = 'none';
    document.getElementById('exerciseNextBtn').style.display = 'inline-block';
    
    updateTodayStats('review');
}

function showHint() {
    const question = exerciseQuestions[currentExerciseIndex];
    document.getElementById('exerciseHint').textContent = '💡 ' + question.hint;
}

function nextExercise() {
    currentExerciseIndex++;
    showExercise();
}

function finishExercise() {
    document.getElementById('exerciseCard').style.display = 'none';
    document.getElementById('exerciseComplete').style.display = 'block';
    
    document.getElementById('exerciseTotal').textContent = exerciseQuestions.length;
    document.getElementById('exerciseCorrect').textContent = exerciseCorrect;
    document.getElementById('exerciseWrong').textContent = exerciseWrong;
    
    const percent = Math.round((exerciseCorrect / exerciseQuestions.length) * 100);
    document.getElementById('exercisePercent').textContent = percent;
    
    // 完成习题奖励
    if (percent >= 80) {
        addCoins(10);
        alert(`🎉 太棒了！正确率达到${percent}%，额外奖励10积分！`);
    }
    
    updateCoinsDisplay();
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    document.querySelector(`.tab-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
    document.querySelector(`.mobile-nav-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
    
    if (tabId === 'review') {
        updateReviewCount();
    } else if (tabId === 'progress') {
        updateProgress();
    } else if (tabId === 'task') {
        updateTaskUI();
    } else if (tabId === 'shop') {
        updateShopItems();
        updatePurchaseHistory();
    }
}

function updateLearnStats() {
    const totalWords = primarySchoolWords.length;
    const masteredWords = getMasteredWords(primarySchoolWords, localStorage);
    const unlearnedCount = totalWords - masteredWords.length;
    
    // 计算今日新词（未学习过的单词）
    const todayStats = getTodayStats();
    const todayNew = todayStats.learned || 0;
    
    document.getElementById('totalWordsCount').textContent = totalWords;
    document.getElementById('unlearnedCount').textContent = unlearnedCount;
    document.getElementById('todayNewCount').textContent = todayNew;
}

// 分享功能
function shareApp() {
    const shareData = {
        title: '英语单词复习',
        text: '基于艾宾浩斯遗忘曲线的英语单词复习应用，帮助小学生科学记忆单词！',
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData).then(() => {
            console.log('分享成功');
        }).catch((err) => {
            console.log('分享取消或失败:', err);
            copyShareLink();
        });
    } else {
        copyShareLink();
    }
}

function copyShareLink() {
    const textArea = document.createElement('textarea');
    textArea.value = `${document.title}\n${window.location.href}\n\n基于艾宾浩斯遗忘曲线的英语单词复习应用，帮助小学生科学记忆单词！`;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    alert('链接已复制到剪贴板！请粘贴到微信中分享给好友。');
}

// PWA安装提示
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    deferredPrompt = e;
    e.preventDefault();
});

function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('用户接受安装');
            } else {
                console.log('用户拒绝安装');
            }
            deferredPrompt = null;
        });
    } else {
        alert('请在手机浏览器中打开此页面，然后点击浏览器菜单中的"添加到桌面"选项。');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updateReviewCount();
    updateCoinsDisplay();
    updateTaskUI();
    updateLearnStats();
    document.getElementById('dailyTarget').value = getDailyTarget();
    document.getElementById('dailyTargetValue').textContent = getDailyTarget();
    
    // 检测是否已安装为PWA
    if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('已作为PWA安装');
    }
});