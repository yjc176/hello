const EBBINGHAUS_INTERVALS = [1, 2, 4, 7, 15];

function getNextReviewDays(level) {
    if (level >= EBBINGHAUS_INTERVALS.length) {
        return 30;
    }
    return EBBINGHAUS_INTERVALS[level];
}

function shouldReview(wordData) {
    if (!wordData.lastReview) {
        return true;
    }
    const now = Date.now();
    const lastReview = new Date(wordData.lastReview).getTime();
    const daysSinceReview = (now - lastReview) / (1000 * 60 * 60 * 24);
    const nextInterval = getNextReviewDays(wordData.level || 0);
    return daysSinceReview >= nextInterval;
}

function getWordsForReview(words, storage) {
    const wordsForReview = [];
    for (const word of words) {
        const stored = storage.getItem(`word_${word.id}`);
        const wordData = stored ? JSON.parse(stored) : { level: 0, lastReview: null, reviewCount: 0 };
        if (shouldReview(wordData)) {
            wordsForReview.push({ ...word, ...wordData });
        }
    }
    return wordsForReview;
}

function updateWordProgress(wordId, remembered, storage) {
    const stored = storage.getItem(`word_${wordId}`);
    const wordData = stored ? JSON.parse(stored) : { level: 0, lastReview: null, reviewCount: 0 };
    
    if (remembered) {
        wordData.level = Math.min(wordData.level + 1, EBBINGHAUS_INTERVALS.length);
    } else {
        wordData.level = 0;
    }
    
    wordData.lastReview = new Date().toISOString();
    wordData.reviewCount = (wordData.reviewCount || 0) + 1;
    
    storage.setItem(`word_${wordId}`, JSON.stringify(wordData));
    return wordData;
}

function isWordMastered(wordId, storage) {
    const stored = storage.getItem(`word_${wordId}`);
    if (!stored) return false;
    const wordData = JSON.parse(stored);
    return wordData.level >= EBBINGHAUS_INTERVALS.length;
}

function getWordProgress(wordId, storage) {
    const stored = storage.getItem(`word_${wordId}`);
    if (!stored) return null;
    return JSON.parse(stored);
}

function getOverallStats(words, storage) {
    let mastered = 0;
    let learning = 0;
    
    for (const word of words) {
        const stored = storage.getItem(`word_${word.id}`);
        if (!stored) {
            learning++;
            continue;
        }
        const wordData = JSON.parse(stored);
        if (wordData.level >= EBBINGHAUS_INTERVALS.length) {
            mastered++;
        } else {
            learning++;
        }
    }
    
    return {
        total: words.length,
        mastered,
        learning
    };
}

function getTodayReviewCount(storage) {
    const today = new Date().toDateString();
    let count = 0;
    
    const keys = Object.keys(localStorage);
    for (const key of keys) {
        if (key.startsWith('word_')) {
            const stored = storage.getItem(key);
            if (stored) {
                const wordData = JSON.parse(stored);
                if (wordData.lastReview) {
                    const reviewDate = new Date(wordData.lastReview).toDateString();
                    if (reviewDate === today) {
                        count++;
                    }
                }
            }
        }
    }
    
    return count;
}

function getLearningHistory(storage) {
    const history = [];
    
    const keys = Object.keys(localStorage);
    for (const key of keys) {
        if (key.startsWith('word_')) {
            const stored = storage.getItem(key);
            if (stored) {
                const wordData = JSON.parse(stored);
                if (wordData.lastReview) {
                    history.push({
                        wordId: parseInt(key.split('_')[1]),
                        ...wordData
                    });
                }
            }
        }
    }
    
    return history.sort((a, b) => new Date(b.lastReview) - new Date(a.lastReview));
}