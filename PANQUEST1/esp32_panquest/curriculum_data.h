#ifndef CURRICULUM_DATA_H
#define CURRICULUM_DATA_H

struct Word {
  const char* stage;
  const char* hanzi;      // 繁體中文 Traditional Chinese Characters
  const char* pinyin;
  const char* english;
  const char* pos;
  const char* exampleEn;
};

const Word CURRICULUM_WORDS[] = {
  // Novice 1 (Greetings, Introductions & Core Numbers)
  {"Novice 1", "你好", "ni hao", "Hello / How are you", "Phrase", "Hello! Nice to meet you."},
  {"Novice 1", "老師好", "laoshi hao", "Hello teacher", "Phrase", "Hello teacher, good morning!"},
  {"Novice 1", "謝謝", "xiexie", "Thank you", "Vst", "Thank you teacher!"},
  {"Novice 1", "不客氣", "bu keqi", "You are welcome", "Phrase", "You are welcome."},
  {"Novice 1", "對不起", "duibuqi", "Sorry / Excuse me", "Phrase", "Sorry, I am late."},
  {"Novice 1", "沒關係", "mei guanxi", "It is okay / No problem", "Phrase", "It is okay, please have a seat."},
  {"Novice 1", "再見", "zaijian", "Goodbye / See you again", "Phrase", "See you all tomorrow!"},
  {"Novice 1", "懂了嗎", "dong le ma", "Do you understand?", "Phrase", "Does everyone understand?"},
  {"Novice 1", "叫", "jiao", "To be called / Named", "Vst", "My name is Wang Yiwen."},
  {"Novice 1", "姓", "xing", "To be surnamed", "Vst", "My surname is Wang."},
  {"Novice 1", "名字", "mingzi", "First name / Full name", "N", "What is his name?"},
  {"Novice 1", "朋友", "pengyou", "Friend", "N", "He is my good friend."},
  {"Novice 1", "大家", "dajia", "Everyone / All", "N", "Hello everyone!"},

  // Novice 2 (Campus, Descriptions & Nationalities)
  {"Novice 2", "新", "xin", "New", "Vs", "He is a new classmate."},
  {"Novice 2", "同學", "tongxue", "Classmate", "N", "They are all classmates."},
  {"Novice 2", "可愛", "ke'ai", "Lovely / Cute", "Vs", "The new classmate is very cute."},
  {"Novice 2", "漂亮", "piaoliang", "Pretty / Beautiful", "Vs", "She is very pretty."},
  {"Novice 2", "知道", "zhidao", "To know / Be aware", "Vst", "Do you know who he is?"},
  {"Novice 2", "臺灣", "Taiwan", "Taiwan", "N", "I like Taiwan very much."},
  {"Novice 2", "日本", "Riben", "Japan", "N", "She is Japanese."},
  {"Novice 2", "美國", "Meiguo", "The USA (America)", "N", "He is American."},
  {"Novice 2", "印尼", "Yinni", "Indonesia", "N", "Zhongming is Indonesian."},

  // A1 (Numbers & People)
  {"A1", "一", "yi", "One", "Num", "I have one book."},
  {"A1", "二", "er", "Two", "Num", "Number two."},
  {"A1", "三", "san", "Three", "Num", "Three apples."},
  {"A1", "四", "si", "Four", "Num", "Four seasons in a year."},
  {"A1", "五", "wu", "Five", "Num", "Five fingers on a hand."},
  {"A1", "六", "liu", "Six", "Num", "It is six o'clock."},
  {"A1", "七", "qi", "Seven", "Num", "Seven days in a week."},
  {"A1", "八", "ba", "Eight", "Num", "Eight is a lucky number."},
  {"A1", "九", "jiu", "Nine", "Num", "Nine students are here."},
  {"A1", "十", "shi", "Ten", "Num", "Count from one to ten."},
  {"A1", "人", "ren", "Person", "N", "He is a kind person."},
  {"A1", "我", "wo", "I / Me", "Pron", "I am a student."},
  {"A1", "他", "ta", "He / Him", "Pron", "He is my friend."},
  {"A1", "她", "ta", "She / Her", "Pron", "She is very kind."},

  // A2 (Body, Nature & Weather)
  {"A2", "女", "nu", "Female / Girl", "N", "That girl is my sister."},
  {"A2", "男", "nan", "Male / Boy", "N", "That boy likes soccer."},
  {"A2", "口", "kou", "Mouth", "N", "Open your mouth."},
  {"A2", "手", "shou", "Hand", "N", "Wash your hands."},
  {"A2", "心", "xin", "Heart", "N", "I am happy in my heart."},
  {"A2", "生", "sheng", "Life / Student", "N", "Happy birthday!"},
  {"A2", "天", "tian", "Sky / Day", "N", "The sky is blue today."},
  {"A2", "月", "yue", "Moon / Month", "N", "The moon is bright."},
  {"A2", "山", "shan", "Mountain", "N", "Let's climb the mountain."},
  {"A2", "水", "shui", "Water", "N", "Drink more water."},
  {"A2", "火", "huo", "Fire", "N", "Be careful with fire."},
  {"A2", "木", "mu", "Wood / Tree", "N", "This table is made of wood."},

  // B1 (Nature, Directions & Time)
  {"B1", "花", "hua", "Flower", "N", "The flower is beautiful."},
  {"B1", "草", "cao", "Grass", "N", "The grass is green."},
  {"B1", "雨", "yu", "Rain", "N", "It is raining outside."},
  {"B1", "風", "feng", "Wind", "N", "The wind is cool today."},
  {"B1", "上", "shang", "Up / On top", "N", "The book is on the desk."},
  {"B1", "下", "xia", "Down / Under", "N", "Class is over!"},
  {"B1", "中", "zhong", "Middle / Center", "N", "Stand in the middle."},
  {"B1", "小", "xiao", "Small / Little", "VS", "That cat is very small."},
  {"B1", "多", "duo", "Many / A lot", "VS", "There are many books."},
  {"B1", "少", "shao", "Few / Little", "VS", "Very few people are here."},
  {"B1", "早", "zao", "Early / Morning", "VS", "Good morning!"},
  {"B1", "年", "nian", "Year", "N", "Happy New Year!"},

  // B2 (Daily Actions & Objects)
  {"B2", "今", "jin", "Today / Now", "N", "Today is a sunny day."},
  {"B2", "明", "ming", "Bright / Tomorrow", "N", "See you tomorrow!"},
  {"B2", "來", "lai", "To come", "V", "Please come in."},
  {"B2", "去", "qu", "To go", "V", "I go to school every day."},
  {"B2", "看", "kan", "To look / Watch", "V", "Let's watch a movie."},
  {"B2", "吃", "chi", "To eat", "V", "I like to eat rice."},
  {"B2", "喝", "he", "To drink", "V", "I want to drink tea."},
  {"B2", "走", "zou", "To walk", "V", "Walk to the park."},
  {"B2", "坐", "zuo", "To sit", "V", "Please have a seat."},
  {"B2", "書", "shu", "Book", "N", "I am reading a book."},
  {"B2", "車", "che", "Car / Vehicle", "N", "Take the bus to school."},
  {"B2", "門", "men", "Door", "N", "Please open the door."}
};

const int TOTAL_WORDS = sizeof(CURRICULUM_WORDS) / sizeof(CURRICULUM_WORDS[0]);

#endif
