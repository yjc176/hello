const exercises = [
    // 一年级习题
    {
        id: 1,
        grade: 1,
        type: "spell",
        question: "写出单词：你好",
        options: ["hello", "hi", "good", "name"],
        answer: "hello",
        hint: "见面打招呼常用的词"
    },
    {
        id: 2,
        grade: 1,
        type: "choice",
        question: "What is 'book'?",
        options: ["书", "笔", "书包", "桌子"],
        answer: "书",
        hint: "We read it."
    },
    {
        id: 3,
        grade: 1,
        type: "spell",
        question: "写出单词：三",
        options: ["one", "two", "three", "four"],
        answer: "three",
        hint: "数字3"
    },
    {
        id: 4,
        grade: 1,
        type: "choice",
        question: "What is 'red'?",
        options: ["蓝色", "红色", "黄色", "绿色"],
        answer: "红色",
        hint: "The color of apple."
    },
    {
        id: 5,
        grade: 1,
        type: "sentence",
        question: "I ____ a student.",
        options: ["am", "is", "are", "be"],
        answer: "am",
        hint: "I后面用什么be动词？"
    },
    
    // 二年级习题
    {
        id: 6,
        grade: 2,
        type: "choice",
        question: "My father is a ____.",
        options: ["teacher", "book", "apple", "dog"],
        answer: "teacher",
        hint: "一种职业"
    },
    {
        id: 7,
        grade: 2,
        type: "spell",
        question: "写出单词：家庭",
        options: ["family", "friend", "school", "classroom"],
        answer: "family",
        hint: "爸爸、妈妈和我组成的"
    },
    {
        id: 8,
        grade: 2,
        type: "choice",
        question: "What do we eat for breakfast?",
        options: ["bread", "water", "juice", "tea"],
        answer: "bread",
        hint: "We can eat it with milk."
    },
    {
        id: 9,
        grade: 2,
        type: "sentence",
        question: "She ____ a nurse.",
        options: ["is", "are", "am", "be"],
        answer: "is",
        hint: "She后面用什么be动词？"
    },
    {
        id: 10,
        grade: 2,
        type: "choice",
        question: "I like to eat ____.",
        options: ["rice", "desk", "chair", "window"],
        answer: "rice",
        hint: "一种食物"
    },
    
    // 三年级习题
    {
        id: 11,
        grade: 3,
        type: "choice",
        question: "What day comes after Monday?",
        options: ["Tuesday", "Sunday", "Friday", "Wednesday"],
        answer: "Tuesday",
        hint: "星期一之后是星期几？"
    },
    {
        id: 12,
        grade: 3,
        type: "spell",
        question: "写出单词：天气",
        options: ["weather", "season", "time", "day"],
        answer: "weather",
        hint: "晴天、下雨都是它"
    },
    {
        id: 13,
        grade: 3,
        type: "sentence",
        question: "It is ____ today.",
        options: ["sunny", "sun", "rain", "wind"],
        answer: "sunny",
        hint: "形容词，描述天气"
    },
    {
        id: 14,
        grade: 3,
        type: "choice",
        question: "Which animal can fly?",
        options: ["bird", "cat", "dog", "fish"],
        answer: "bird",
        hint: "有翅膀的动物"
    },
    {
        id: 15,
        grade: 3,
        type: "spell",
        question: "写出单词：冬天",
        options: ["winter", "summer", "spring", "autumn"],
        answer: "winter",
        hint: "会下雪的季节"
    },
    
    // 四年级习题
    {
        id: 16,
        grade: 4,
        type: "choice",
        question: "I can ____ a bike.",
        options: ["ride", "run", "swim", "fly"],
        answer: "ride",
        hint: "骑自行车用哪个动词？"
    },
    {
        id: 17,
        grade: 4,
        type: "spell",
        question: "写出单词：游泳",
        options: ["swim", "sing", "dance", "draw"],
        answer: "swim",
        hint: "在水里做的运动"
    },
    {
        id: 18,
        grade: 4,
        type: "sentence",
        question: "He ____ a new book.",
        options: ["has", "have", "is", "are"],
        answer: "has",
        hint: "He后面用什么动词？"
    },
    {
        id: 19,
        grade: 4,
        type: "choice",
        question: "We go to school by ____.",
        options: ["bus", "book", "desk", "chair"],
        answer: "bus",
        hint: "一种交通工具"
    },
    {
        id: 20,
        grade: 4,
        type: "spell",
        question: "写出单词：阅读",
        options: ["read", "write", "speak", "listen"],
        answer: "read",
        hint: "看书的动作"
    },
    
    // 五年级习题
    {
        id: 21,
        grade: 5,
        type: "choice",
        question: "She is very ____. She always helps others.",
        options: ["helpful", "angry", "sad", "tired"],
        answer: "helpful",
        hint: "乐于助人的"
    },
    {
        id: 22,
        grade: 5,
        type: "spell",
        question: "写出单词：聪明的",
        options: ["clever", "lazy", "strict", "quiet"],
        answer: "clever",
        hint: "形容人很智慧"
    },
    {
        id: 23,
        grade: 5,
        type: "sentence",
        question: "My mom is ____ the kitchen.",
        options: ["in", "on", "at", "under"],
        answer: "in",
        hint: "在...里面"
    },
    {
        id: 24,
        grade: 5,
        type: "choice",
        question: "The room is very ____. Please clean it.",
        options: ["dirty", "clean", "new", "old"],
        answer: "dirty",
        hint: "需要打扫的状态"
    },
    {
        id: 25,
        grade: 5,
        type: "spell",
        question: "写出单词：卧室",
        options: ["bedroom", "kitchen", "bathroom", "living room"],
        answer: "bedroom",
        hint: "睡觉的房间"
    },
    
    // 六年级习题
    {
        id: 26,
        grade: 6,
        type: "choice",
        question: "We will ____ to Beijing next week.",
        options: ["travel", "traveling", "traveled", "travels"],
        answer: "travel",
        hint: "will后面用动词原形"
    },
    {
        id: 27,
        grade: 6,
        type: "spell",
        question: "写出单词：假期",
        options: ["holiday", "vacation", "weekend", "trip"],
        answer: "holiday",
        hint: "不用上学的日子"
    },
    {
        id: 28,
        grade: 6,
        type: "sentence",
        question: "I want ____ visit my grandparents.",
        options: ["to", "too", "two", "for"],
        answer: "to",
        hint: "want后面接什么？"
    },
    {
        id: 29,
        grade: 6,
        type: "choice",
        question: "The ____ is very tall and has many rooms.",
        options: ["building", "bridge", "road", "station"],
        answer: "building",
        hint: "高楼大厦"
    },
    {
        id: 30,
        grade: 6,
        type: "spell",
        question: "写出单词：世界",
        options: ["world", "country", "city", "village"],
        answer: "world",
        hint: "包含所有国家的地方"
    },
    
    // 一年级附加习题
    {
        id: 31,
        grade: 1,
        type: "choice",
        question: "This is ____ apple.",
        options: ["an", "a", "the", "is"],
        answer: "an",
        hint: "apple前面用哪个冠词？"
    },
    {
        id: 32,
        grade: 1,
        type: "spell",
        question: "写出单词：书包",
        options: ["bag", "book", "pen", "desk"],
        answer: "bag",
        hint: "装书本的袋子"
    },
    
    // 二年级附加习题
    {
        id: 33,
        grade: 2,
        type: "sentence",
        question: "I ____ a brother.",
        options: ["have", "has", "is", "are"],
        answer: "have",
        hint: "I后面用什么动词？"
    },
    {
        id: 34,
        grade: 2,
        type: "choice",
        question: "What do you drink?",
        options: ["milk", "bread", "cake", "egg"],
        answer: "milk",
        hint: "可以喝的东西"
    },
    
    // 三年级附加习题
    {
        id: 35,
        grade: 3,
        type: "spell",
        question: "写出单词：多云的",
        options: ["cloudy", "sunny", "rainy", "windy"],
        answer: "cloudy",
        hint: "天上有很多云"
    },
    {
        id: 36,
        grade: 3,
        type: "sentence",
        question: "Today is ____ first day of school.",
        options: ["the", "a", "an", "is"],
        answer: "the",
        hint: "序数词前面用什么冠词？"
    },
    
    // 四年级附加习题
    {
        id: 37,
        grade: 4,
        type: "choice",
        question: "She ____ to school every day.",
        options: ["walks", "walk", "walking", "walked"],
        answer: "walks",
        hint: "She后面动词要变化"
    },
    {
        id: 38,
        grade: 4,
        type: "spell",
        question: "写出单词：字典",
        options: ["dictionary", "storybook", "notebook", "picture book"],
        answer: "dictionary",
        hint: "查单词用的书"
    },
    
    // 五年级附加习题
    {
        id: 39,
        grade: 5,
        type: "sentence",
        question: "He is ____ than his brother.",
        options: ["taller", "tall", "tallest", "more tall"],
        answer: "taller",
        hint: "两者比较用比较级"
    },
    {
        id: 40,
        grade: 5,
        type: "choice",
        question: "The girl is ____ to speak in public.",
        options: ["afraid", "happy", "excited", "proud"],
        answer: "afraid",
        hint: "不敢做某事"
    },
    
    // 六年级附加习题
    {
        id: 41,
        grade: 6,
        type: "choice",
        question: "If it ____ tomorrow, we will stay at home.",
        options: ["rains", "rain", "will rain", "rained"],
        answer: "rains",
        hint: "if从句用一般现在时"
    },
    {
        id: 42,
        grade: 6,
        type: "spell",
        question: "写出单词：会议",
        options: ["meeting", "conference", "interview", "presentation"],
        answer: "meeting",
        hint: "大家一起讨论事情"
    },
    
    // 一年级补充习题
    {
        id: 47,
        grade: 1,
        type: "choice",
        question: "What is 'pen'?",
        options: ["笔", "书", "书包", "桌子"],
        answer: "笔",
        hint: "用来写字的工具"
    },
    {
        id: 48,
        grade: 1,
        type: "spell",
        question: "写出单词：二",
        options: ["one", "two", "three", "four"],
        answer: "two",
        hint: "数字2"
    },
    {
        id: 49,
        grade: 1,
        type: "sentence",
        question: "This ____ my book.",
        options: ["is", "are", "am", "be"],
        answer: "is",
        hint: "This后面用什么be动词？"
    },
    {
        id: 50,
        grade: 1,
        type: "choice",
        question: "What is 'green'?",
        options: ["绿色", "红色", "蓝色", "黄色"],
        answer: "绿色",
        hint: "The color of grass."
    },
    
    // 二年级补充习题
    {
        id: 51,
        grade: 2,
        type: "spell",
        question: "写出单词：朋友",
        options: ["friend", "family", "school", "teacher"],
        answer: "friend",
        hint: "一起玩耍的人"
    },
    {
        id: 52,
        grade: 2,
        type: "choice",
        question: "What do we write with?",
        options: ["pencil", "book", "desk", "chair"],
        answer: "pencil",
        hint: "铅笔"
    },
    {
        id: 53,
        grade: 2,
        type: "sentence",
        question: "They ____ students.",
        options: ["are", "is", "am", "be"],
        answer: "are",
        hint: "They后面用什么be动词？"
    },
    {
        id: 54,
        grade: 2,
        type: "spell",
        question: "写出单词：苹果",
        options: ["apple", "banana", "orange", "pear"],
        answer: "apple",
        hint: "红色的水果"
    },
    
    // 三年级补充习题
    {
        id: 55,
        grade: 3,
        type: "choice",
        question: "What day is before Friday?",
        options: ["Thursday", "Wednesday", "Saturday", "Sunday"],
        answer: "Thursday",
        hint: "星期五之前是星期几？"
    },
    {
        id: 56,
        grade: 3,
        type: "spell",
        question: "写出单词：夏天",
        options: ["summer", "spring", "autumn", "winter"],
        answer: "summer",
        hint: "很热的季节"
    },
    {
        id: 57,
        grade: 3,
        type: "sentence",
        question: "It ____ raining now.",
        options: ["is", "are", "am", "be"],
        answer: "is",
        hint: "现在进行时"
    },
    {
        id: 58,
        grade: 3,
        type: "choice",
        question: "Which animal can swim?",
        options: ["fish", "bird", "cat", "dog"],
        answer: "fish",
        hint: "生活在水里的动物"
    },
    
    // 四年级补充习题
    {
        id: 59,
        grade: 4,
        type: "spell",
        question: "写出单词：唱歌",
        options: ["sing", "dance", "draw", "swim"],
        answer: "sing",
        hint: "用嘴巴发出声音"
    },
    {
        id: 60,
        grade: 4,
        type: "choice",
        question: "She ____ English every day.",
        options: ["studies", "study", "studying", "studied"],
        answer: "studies",
        hint: "She后面动词要变化"
    },
    {
        id: 61,
        grade: 4,
        type: "sentence",
        question: "They ____ to school by bike.",
        options: ["go", "goes", "going", "went"],
        answer: "go",
        hint: "They后面用动词原形"
    },
    {
        id: 62,
        grade: 4,
        type: "spell",
        question: "写出单词：画画",
        options: ["draw", "write", "read", "speak"],
        answer: "draw",
        hint: "用笔画画"
    },
    
    // 五年级补充习题
    {
        id: 63,
        grade: 5,
        type: "choice",
        question: "She is the ____ in the class.",
        options: ["tallest", "taller", "tall", "more tall"],
        answer: "tallest",
        hint: "三者以上比较用最高级"
    },
    {
        id: 64,
        grade: 5,
        type: "spell",
        question: "写出单词：厨房",
        options: ["kitchen", "bedroom", "bathroom", "living room"],
        answer: "kitchen",
        hint: "做饭的地方"
    },
    {
        id: 65,
        grade: 5,
        type: "sentence",
        question: "The book is ____ the desk.",
        options: ["on", "in", "at", "under"],
        answer: "on",
        hint: "在...上面"
    },
    {
        id: 66,
        grade: 5,
        type: "choice",
        question: "He is always ____ to others.",
        options: ["kind", "angry", "sad", "tired"],
        answer: "kind",
        hint: "友好的"
    },
    
    // 六年级补充习题
    {
        id: 67,
        grade: 6,
        type: "spell",
        question: "写出单词：旅行",
        options: ["travel", "trip", "holiday", "vacation"],
        answer: "travel",
        hint: "去远方"
    },
    {
        id: 68,
        grade: 6,
        type: "choice",
        question: "He has ____ finished his homework.",
        options: ["already", "yet", "just", "ever"],
        answer: "already",
        hint: "已经完成"
    },
    {
        id: 69,
        grade: 6,
        type: "sentence",
        question: "I have never ____ to Shanghai.",
        options: ["been", "went", "go", "going"],
        answer: "been",
        hint: "现在完成时"
    },
    {
        id: 70,
        grade: 6,
        type: "choice",
        question: "The ____ is very important for our planet.",
        options: ["environment", "building", "road", "station"],
        answer: "environment",
        hint: "环境"
    },
    
    // 综合习题
    {
        id: 71,
        grade: 3,
        type: "choice",
        question: "Which season has the most flowers?",
        options: ["spring", "summer", "autumn", "winter"],
        answer: "spring",
        hint: "花开的季节"
    },
    {
        id: 72,
        grade: 4,
        type: "sentence",
        question: "Let ____ go to the park.",
        options: ["us", "we", "our", "ours"],
        answer: "us",
        hint: "let后面用宾格"
    },
    {
        id: 73,
        grade: 5,
        type: "choice",
        question: "Which one is a feeling?",
        options: ["happy", "book", "desk", "chair"],
        answer: "happy",
        hint: "一种情绪"
    },
    {
        id: 74,
        grade: 6,
        type: "sentence",
        question: "I have been ____ this city for 5 years.",
        options: ["in", "on", "at", "for"],
        answer: "in",
        hint: "在城市里用什么介词？"
    }
];

function getExercisesByGrade(grade) {
    return exercises.filter(e => e.grade === grade);
}

function getRandomExercise(grade) {
    const gradeExercises = getExercisesByGrade(grade);
    return gradeExercises[Math.floor(Math.random() * gradeExercises.length)];
}

function getRandomExercises(grade, count) {
    const gradeExercises = getExercisesByGrade(grade);
    const shuffled = [...gradeExercises].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}