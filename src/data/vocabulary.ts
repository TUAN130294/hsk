import type { Vocabulary } from '../types';

export const hsk3Vocabulary: Vocabulary[] = [
    {
        id: 1, character: "阿姨", pinyin: "āyí", meaning: "cô, dì", meaningEn: "aunt",
        hskLevel: 3, topic: "Gia đình", strokeCount: 13,
        radical: { character: "阝", name: "phụ", meaning: "đồi, gò", strokeCount: 2, examples: ["阿", "院", "阳"] },
        decomposition: "阝+ 可 + 女 + 夷", mnemonic: "Người phụ nữ ở bên đồi",
        exampleSentence: "阿姨，您好！", exampleSentencePinyin: "Āyí, nín hǎo!",
        exampleSentenceMeaning: "Chào cô ạ!"
    },
    {
        id: 2, character: "矮", pinyin: "ǎi", meaning: "thấp, lùn", meaningEn: "short",
        hskLevel: 3, topic: "Mô tả", strokeCount: 13,
        radical: { character: "矢", name: "thỉ", meaning: "mũi tên", strokeCount: 5, examples: ["矮", "知", "短"] },
        decomposition: "矢 + 女 + 禾", mnemonic: "Người phụ nữ ngồi dưới cây lúa trông thấp",
        exampleSentence: "他比我矮。", exampleSentencePinyin: "Tā bǐ wǒ ǎi.",
        exampleSentenceMeaning: "Anh ấy thấp hơn tôi."
    },
    {
        id: 3, character: "爱好", pinyin: "àihào", meaning: "sở thích", meaningEn: "hobby",
        hskLevel: 3, topic: "Sở thích", strokeCount: 16,
        radical: { character: "爫", name: "trảo", meaning: "móng vuốt", strokeCount: 4, examples: ["爱", "受", "采"] },
        decomposition: "爫 + 冖 + 心 + 友", mnemonic: "Trái tim yêu thích điều gì đó",
        exampleSentence: "你的爱好是什么？", exampleSentencePinyin: "Nǐ de àihào shì shénme?",
        exampleSentenceMeaning: "Sở thích của bạn là gì?"
    },
    {
        id: 4, character: "安静", pinyin: "ānjìng", meaning: "yên tĩnh", meaningEn: "quiet",
        hskLevel: 3, topic: "Mô tả", strokeCount: 20,
        radical: { character: "宀", name: "miên", meaning: "mái nhà", strokeCount: 3, examples: ["安", "家", "宝"] },
        decomposition: "宀 + 女 + 青 + 争", mnemonic: "Phụ nữ dưới mái nhà thì yên tĩnh",
        exampleSentence: "请安静！", exampleSentencePinyin: "Qǐng ānjìng!",
        exampleSentenceMeaning: "Xin hãy im lặng!"
    },
    {
        id: 5, character: "把", pinyin: "bǎ", meaning: "cầm, nắm", meaningEn: "to hold",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 7,
        radical: { character: "扌", name: "thủ", meaning: "tay", strokeCount: 3, examples: ["把", "打", "找"] },
        decomposition: "扌+ 巴", mnemonic: "Tay cầm nắm vật gì đó",
        exampleSentence: "把门关上。", exampleSentencePinyin: "Bǎ mén guānshang.",
        exampleSentenceMeaning: "Đóng cửa lại."
    },
    {
        id: 6, character: "班", pinyin: "bān", meaning: "lớp học", meaningEn: "class",
        hskLevel: 3, topic: "Giáo dục", strokeCount: 10,
        radical: { character: "王", name: "vương", meaning: "vua, ngọc", strokeCount: 4, examples: ["班", "玩", "现"] },
        decomposition: "王 + 王 + 刂", mnemonic: "Phân chia thành lớp",
        exampleSentence: "我们班有二十个学生。", exampleSentencePinyin: "Wǒmen bān yǒu èrshí ge xuésheng.",
        exampleSentenceMeaning: "Lớp chúng tôi có 20 học sinh."
    },
    {
        id: 7, character: "搬", pinyin: "bān", meaning: "di chuyển", meaningEn: "to move",
        hskLevel: 3, topic: "Hành động", strokeCount: 13,
        radical: { character: "扌", name: "thủ", meaning: "tay", strokeCount: 3, examples: ["搬", "找", "打"] },
        decomposition: "扌+ 般", mnemonic: "Dùng tay để di chuyển đồ vật",
        exampleSentence: "我要搬家。", exampleSentencePinyin: "Wǒ yào bānjiā.",
        exampleSentenceMeaning: "Tôi sắp chuyển nhà."
    },
    {
        id: 8, character: "办法", pinyin: "bànfǎ", meaning: "cách, phương pháp", meaningEn: "method",
        hskLevel: 3, topic: "Tư duy", strokeCount: 12,
        radical: { character: "力", name: "lực", meaning: "sức mạnh", strokeCount: 2, examples: ["办", "动", "加"] },
        decomposition: "力 + 八 + 氵+ 去", mnemonic: "Dùng sức và nước để giải quyết",
        exampleSentence: "我有一个好办法。", exampleSentencePinyin: "Wǒ yǒu yí ge hǎo bànfǎ.",
        exampleSentenceMeaning: "Tôi có một cách hay."
    },
    {
        id: 9, character: "半", pinyin: "bàn", meaning: "nửa", meaningEn: "half",
        hskLevel: 3, topic: "Số lượng", strokeCount: 5,
        radical: { character: "十", name: "thập", meaning: "mười", strokeCount: 2, examples: ["半", "十", "千"] },
        decomposition: "八 + 牛", mnemonic: "Con bò bị chia tám = một nửa",
        exampleSentence: "半个小时", exampleSentencePinyin: "Bàn ge xiǎoshí",
        exampleSentenceMeaning: "Nửa tiếng"
    },
    {
        id: 10, character: "帮忙", pinyin: "bāngmáng", meaning: "giúp đỡ", meaningEn: "to help",
        hskLevel: 3, topic: "Giao tiếp", strokeCount: 15,
        radical: { character: "巾", name: "cân", meaning: "khăn", strokeCount: 3, examples: ["帮", "帽", "带"] },
        decomposition: "帮 + 忙", mnemonic: "Giúp người bận rộn",
        exampleSentence: "请帮忙！", exampleSentencePinyin: "Qǐng bāngmáng!",
        exampleSentenceMeaning: "Xin giúp đỡ!"
    },
    {
        id: 11, character: "包", pinyin: "bāo", meaning: "túi, gói", meaningEn: "bag, package",
        hskLevel: 3, topic: "Đồ vật", strokeCount: 5,
        radical: { character: "勹", name: "bao", meaning: "bao bọc", strokeCount: 2, examples: ["包", "句", "勺"] },
        decomposition: "勹 + 巳", mnemonic: "Bao bọc vật gì đó bên trong",
        exampleSentence: "这个包很漂亮。", exampleSentencePinyin: "Zhège bāo hěn piàoliang.",
        exampleSentenceMeaning: "Cái túi này rất đẹp."
    },
    {
        id: 12, character: "饱", pinyin: "bǎo", meaning: "no", meaningEn: "full (after eating)",
        hskLevel: 3, topic: "Ẩm thực", strokeCount: 8,
        radical: { character: "饣", name: "thực", meaning: "thức ăn", strokeCount: 3, examples: ["饱", "饭", "饿"] },
        decomposition: "饣+ 包", mnemonic: "Ăn thức ăn đầy bụng",
        exampleSentence: "我吃饱了。", exampleSentencePinyin: "Wǒ chī bǎo le.",
        exampleSentenceMeaning: "Tôi ăn no rồi."
    },
    {
        id: 13, character: "北方", pinyin: "běifāng", meaning: "phương Bắc", meaningEn: "north",
        hskLevel: 3, topic: "Địa lý", strokeCount: 9,
        radical: { character: "匕", name: "chủy", meaning: "thìa", strokeCount: 2, examples: ["北", "比", "匙"] },
        decomposition: "北 + 方", mnemonic: "Hướng về phương Bắc",
        exampleSentence: "北方的冬天很冷。", exampleSentencePinyin: "Běifāng de dōngtiān hěn lěng.",
        exampleSentenceMeaning: "Mùa đông ở phương Bắc rất lạnh."
    },
    {
        id: 14, character: "被", pinyin: "bèi", meaning: "bị (bị động)", meaningEn: "by (passive)",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 10,
        radical: { character: "衤", name: "y", meaning: "áo quần", strokeCount: 5, examples: ["被", "衣", "裤"] },
        decomposition: "衤+ 皮", mnemonic: "Áo bị da phủ lên",
        exampleSentence: "他被老师批评了。", exampleSentencePinyin: "Tā bèi lǎoshī pīpíng le.",
        exampleSentenceMeaning: "Anh ấy bị thầy phê bình."
    },
    {
        id: 15, character: "鼻子", pinyin: "bízi", meaning: "cái mũi", meaningEn: "nose",
        hskLevel: 3, topic: "Cơ thể", strokeCount: 17,
        radical: { character: "鼻", name: "tị", meaning: "mũi", strokeCount: 14, examples: ["鼻", "嗅"] },
        decomposition: "自 + 田 + 廾", mnemonic: "Tự nhìn xuống ruộng qua mũi",
        exampleSentence: "他的鼻子很高。", exampleSentencePinyin: "Tā de bízi hěn gāo.",
        exampleSentenceMeaning: "Mũi anh ấy rất cao."
    },
    {
        id: 16, character: "比较", pinyin: "bǐjiào", meaning: "so sánh", meaningEn: "to compare",
        hskLevel: 3, topic: "Tư duy", strokeCount: 14,
        radical: { character: "比", name: "tỉ", meaning: "so sánh", strokeCount: 4, examples: ["比", "批", "毕"] },
        decomposition: "比 + 较", mnemonic: "Đặt hai thứ cạnh nhau để so sánh",
        exampleSentence: "这个比较便宜。", exampleSentencePinyin: "Zhège bǐjiào piányi.",
        exampleSentenceMeaning: "Cái này tương đối rẻ."
    },
    {
        id: 17, character: "比赛", pinyin: "bǐsài", meaning: "thi đấu", meaningEn: "competition",
        hskLevel: 3, topic: "Thể thao", strokeCount: 21,
        radical: { character: "比", name: "tỉ", meaning: "so sánh", strokeCount: 4, examples: ["比", "批", "毕"] },
        decomposition: "比 + 赛", mnemonic: "Thi đấu để so sánh ai giỏi hơn",
        exampleSentence: "明天有足球比赛。", exampleSentencePinyin: "Míngtiān yǒu zúqiú bǐsài.",
        exampleSentenceMeaning: "Ngày mai có trận bóng đá."
    },
    {
        id: 18, character: "必须", pinyin: "bìxū", meaning: "phải, cần phải", meaningEn: "must",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 14,
        radical: { character: "心", name: "tâm", meaning: "tim", strokeCount: 4, examples: ["必", "想", "思"] },
        decomposition: "必 + 须", mnemonic: "Trong lòng cần phải có",
        exampleSentence: "你必须努力学习。", exampleSentencePinyin: "Nǐ bìxū nǔlì xuéxí.",
        exampleSentenceMeaning: "Bạn phải cố gắng học tập."
    },
    {
        id: 19, character: "变化", pinyin: "biànhuà", meaning: "thay đổi", meaningEn: "change",
        hskLevel: 3, topic: "Tự nhiên", strokeCount: 12,
        radical: { character: "亠", name: "đầu", meaning: "nắp đậy", strokeCount: 2, examples: ["变", "京", "亭"] },
        decomposition: "变 + 化", mnemonic: "Sự biến đổi hình dạng",
        exampleSentence: "天气变化很大。", exampleSentencePinyin: "Tiānqì biànhuà hěn dà.",
        exampleSentenceMeaning: "Thời tiết thay đổi rất nhiều."
    },
    {
        id: 20, character: "表示", pinyin: "biǎoshì", meaning: "biểu thị", meaningEn: "to express",
        hskLevel: 3, topic: "Giao tiếp", strokeCount: 13,
        radical: { character: "衣", name: "y", meaning: "áo quần", strokeCount: 6, examples: ["表", "衣", "裳"] },
        decomposition: "表 + 示", mnemonic: "Bề ngoài thể hiện ý nghĩa",
        exampleSentence: "这表示什么意思？", exampleSentencePinyin: "Zhè biǎoshì shénme yìsi?",
        exampleSentenceMeaning: "Điều này có nghĩa là gì?"
    },
    {
        id: 21, character: "别人", pinyin: "biéren", meaning: "người khác", meaningEn: "others",
        hskLevel: 3, topic: "Xã hội", strokeCount: 9,
        radical: { character: "刂", name: "đao", meaning: "con dao", strokeCount: 2, examples: ["别", "利", "刘"] },
        decomposition: "别 + 人", mnemonic: "Tách ra thành người khác",
        exampleSentence: "别人的事我不管。", exampleSentencePinyin: "Biéren de shì wǒ bù guǎn.",
        exampleSentenceMeaning: "Việc của người khác tôi không quan tâm."
    },
    {
        id: 22, character: "冰箱", pinyin: "bīngxiāng", meaning: "tủ lạnh", meaningEn: "refrigerator",
        hskLevel: 3, topic: "Đồ vật", strokeCount: 21,
        radical: { character: "冫", name: "băng", meaning: "băng, đá", strokeCount: 2, examples: ["冰", "冷", "凉"] },
        decomposition: "冰 + 箱", mnemonic: "Hộp chứa đá lạnh",
        exampleSentence: "水果在冰箱里。", exampleSentencePinyin: "Shuǐguǒ zài bīngxiāng lǐ.",
        exampleSentenceMeaning: "Trái cây ở trong tủ lạnh."
    },
    {
        id: 23, character: "才", pinyin: "cái", meaning: "mới, chỉ", meaningEn: "only, just",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 3,
        radical: { character: "才", name: "tài", meaning: "tài năng", strokeCount: 3, examples: ["才", "材", "财"] },
        decomposition: "一 + 亅", mnemonic: "Một nét móc = mới bắt đầu",
        exampleSentence: "他才来。", exampleSentencePinyin: "Tā cái lái.",
        exampleSentenceMeaning: "Anh ấy mới đến."
    },
    {
        id: 24, character: "菜单", pinyin: "càidān", meaning: "thực đơn", meaningEn: "menu",
        hskLevel: 3, topic: "Ẩm thực", strokeCount: 15,
        radical: { character: "艹", name: "thảo", meaning: "cỏ", strokeCount: 3, examples: ["菜", "花", "草"] },
        decomposition: "菜 + 单", mnemonic: "Danh sách các món rau",
        exampleSentence: "请给我菜单。", exampleSentencePinyin: "Qǐng gěi wǒ càidān.",
        exampleSentenceMeaning: "Xin cho tôi thực đơn."
    },
    {
        id: 25, character: "参加", pinyin: "cānjiā", meaning: "tham gia", meaningEn: "to participate",
        hskLevel: 3, topic: "Hoạt động", strokeCount: 13,
        radical: { character: "厶", name: "tư", meaning: "riêng tư", strokeCount: 2, examples: ["参", "私", "公"] },
        decomposition: "参 + 加", mnemonic: "Thêm người vào cuộc",
        exampleSentence: "我想参加这个活动。", exampleSentencePinyin: "Wǒ xiǎng cānjiā zhège huódòng.",
        exampleSentenceMeaning: "Tôi muốn tham gia hoạt động này."
    },
    {
        id: 26, character: "草", pinyin: "cǎo", meaning: "cỏ", meaningEn: "grass",
        hskLevel: 3, topic: "Tự nhiên", strokeCount: 9,
        radical: { character: "艹", name: "thảo", meaning: "cỏ", strokeCount: 3, examples: ["草", "花", "菜"] },
        decomposition: "艹 + 早", mnemonic: "Cây cỏ mọc sớm",
        exampleSentence: "草地很绿。", exampleSentencePinyin: "Cǎodì hěn lǜ.",
        exampleSentenceMeaning: "Bãi cỏ rất xanh."
    },
    {
        id: 27, character: "层", pinyin: "céng", meaning: "tầng, lớp", meaningEn: "layer, floor",
        hskLevel: 3, topic: "Kiến trúc", strokeCount: 7,
        radical: { character: "尸", name: "thi", meaning: "xác", strokeCount: 3, examples: ["层", "居", "尾"] },
        decomposition: "尸 + 云", mnemonic: "Mây chồng lên nhau từng tầng",
        exampleSentence: "我住在三层。", exampleSentencePinyin: "Wǒ zhù zài sān céng.",
        exampleSentenceMeaning: "Tôi ở tầng 3."
    },
    {
        id: 28, character: "差", pinyin: "chà", meaning: "kém, thiếu", meaningEn: "poor, lack",
        hskLevel: 3, topic: "Mô tả", strokeCount: 9,
        radical: { character: "工", name: "công", meaning: "công việc", strokeCount: 3, examples: ["差", "左", "功"] },
        decomposition: "羊 + 工", mnemonic: "Công việc như con cừu = kém",
        exampleSentence: "还差五分钟。", exampleSentencePinyin: "Hái chà wǔ fēnzhōng.",
        exampleSentenceMeaning: "Còn thiếu 5 phút."
    },
    {
        id: 29, character: "超市", pinyin: "chāoshì", meaning: "siêu thị", meaningEn: "supermarket",
        hskLevel: 3, topic: "Địa điểm", strokeCount: 17,
        radical: { character: "走", name: "tẩu", meaning: "chạy", strokeCount: 7, examples: ["超", "起", "越"] },
        decomposition: "超 + 市", mnemonic: "Chợ vượt qua mọi thứ",
        exampleSentence: "我去超市买东西。", exampleSentencePinyin: "Wǒ qù chāoshì mǎi dōngxi.",
        exampleSentenceMeaning: "Tôi đi siêu thị mua đồ."
    },
    {
        id: 30, character: "衬衫", pinyin: "chènshān", meaning: "áo sơ mi", meaningEn: "shirt",
        hskLevel: 3, topic: "Quần áo", strokeCount: 17,
        radical: { character: "衤", name: "y", meaning: "áo quần", strokeCount: 5, examples: ["衬", "衣", "袜"] },
        decomposition: "衤+ 寸 + 衤+ 山", mnemonic: "Áo khoác bên trong",
        exampleSentence: "这件衬衫很好看。", exampleSentencePinyin: "Zhè jiàn chènshān hěn hǎokàn.",
        exampleSentenceMeaning: "Chiếc áo sơ mi này rất đẹp."
    },
    {
        id: 31, character: "成绩", pinyin: "chéngjì", meaning: "thành tích", meaningEn: "result, grade",
        hskLevel: 3, topic: "Giáo dục", strokeCount: 17,
        radical: { character: "戈", name: "qua", meaning: "giáo mác", strokeCount: 4, examples: ["成", "我", "战"] },
        decomposition: "成 + 绩", mnemonic: "Hoàn thành công việc = thành tích",
        exampleSentence: "他的成绩很好。", exampleSentencePinyin: "Tā de chéngjì hěn hǎo.",
        exampleSentenceMeaning: "Thành tích của anh ấy rất tốt."
    },
    {
        id: 32, character: "城市", pinyin: "chéngshì", meaning: "thành phố", meaningEn: "city",
        hskLevel: 3, topic: "Địa lý", strokeCount: 14,
        radical: { character: "土", name: "thổ", meaning: "đất", strokeCount: 3, examples: ["城", "地", "场"] },
        decomposition: "城 + 市", mnemonic: "Thành trì có chợ",
        exampleSentence: "这是一个大城市。", exampleSentencePinyin: "Zhè shì yí ge dà chéngshì.",
        exampleSentenceMeaning: "Đây là một thành phố lớn."
    },
    {
        id: 33, character: "迟到", pinyin: "chídào", meaning: "đến muộn", meaningEn: "to be late",
        hskLevel: 3, topic: "Thời gian", strokeCount: 13,
        radical: { character: "辶", name: "sước", meaning: "đi", strokeCount: 3, examples: ["迟", "这", "过"] },
        decomposition: "迟 + 到", mnemonic: "Đi chậm đến nơi",
        exampleSentence: "对不起，我迟到了。", exampleSentencePinyin: "Duìbuqǐ, wǒ chídào le.",
        exampleSentenceMeaning: "Xin lỗi, tôi đến muộn rồi."
    },
    {
        id: 34, character: "出现", pinyin: "chūxiàn", meaning: "xuất hiện", meaningEn: "to appear",
        hskLevel: 3, topic: "Hành động", strokeCount: 13,
        radical: { character: "凵", name: "khảm", meaning: "hố", strokeCount: 2, examples: ["出", "凶", "函"] },
        decomposition: "出 + 现", mnemonic: "Ra khỏi và hiện ra",
        exampleSentence: "太阳出现了。", exampleSentencePinyin: "Tàiyáng chūxiàn le.",
        exampleSentenceMeaning: "Mặt trời xuất hiện rồi."
    },
    {
        id: 35, character: "除了", pinyin: "chúle", meaning: "ngoại trừ", meaningEn: "except",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 12,
        radical: { character: "阝", name: "phụ", meaning: "đồi, gò", strokeCount: 2, examples: ["除", "院", "阳"] },
        decomposition: "除 + 了", mnemonic: "Loại bỏ xong rồi",
        exampleSentence: "除了他，大家都来了。", exampleSentencePinyin: "Chúle tā, dàjiā dōu lái le.",
        exampleSentenceMeaning: "Ngoài anh ấy ra, mọi người đều đến rồi."
    },
    {
        id: 36, character: "厨房", pinyin: "chúfáng", meaning: "nhà bếp", meaningEn: "kitchen",
        hskLevel: 3, topic: "Nhà cửa", strokeCount: 20,
        radical: { character: "厂", name: "xưởng", meaning: "xưởng", strokeCount: 2, examples: ["厨", "厅", "厕"] },
        decomposition: "厨 + 房", mnemonic: "Phòng nấu ăn",
        exampleSentence: "妈妈在厨房做饭。", exampleSentencePinyin: "Māma zài chúfáng zuòfàn.",
        exampleSentenceMeaning: "Mẹ đang nấu cơm trong bếp."
    },
    {
        id: 37, character: "春", pinyin: "chūn", meaning: "mùa xuân", meaningEn: "spring",
        hskLevel: 3, topic: "Thời tiết", strokeCount: 9,
        radical: { character: "日", name: "nhật", meaning: "mặt trời", strokeCount: 4, examples: ["春", "明", "早"] },
        decomposition: "三 + 人 + 日", mnemonic: "Ba người dưới mặt trời = mùa xuân",
        exampleSentence: "春天来了。", exampleSentencePinyin: "Chūntiān lái le.",
        exampleSentenceMeaning: "Mùa xuân đến rồi."
    },
    {
        id: 38, character: "词语", pinyin: "cíyǔ", meaning: "từ ngữ", meaningEn: "words, vocabulary",
        hskLevel: 3, topic: "Ngôn ngữ", strokeCount: 16,
        radical: { character: "讠", name: "ngôn", meaning: "lời nói", strokeCount: 2, examples: ["词", "语", "说"] },
        decomposition: "词 + 语", mnemonic: "Lời nói tạo thành từ ngữ",
        exampleSentence: "这个词语很难。", exampleSentencePinyin: "Zhège cíyǔ hěn nán.",
        exampleSentenceMeaning: "Từ ngữ này rất khó."
    },
    {
        id: 39, character: "聪明", pinyin: "cōngming", meaning: "thông minh", meaningEn: "clever",
        hskLevel: 3, topic: "Mô tả", strokeCount: 23,
        radical: { character: "耳", name: "nhĩ", meaning: "tai", strokeCount: 6, examples: ["聪", "听", "闻"] },
        decomposition: "耳 + 总 + 日 + 月", mnemonic: "Tai nghe, mắt thấy = thông minh",
        exampleSentence: "这个孩子很聪明。", exampleSentencePinyin: "Zhège háizi hěn cōngming.",
        exampleSentenceMeaning: "Đứa trẻ này rất thông minh."
    },
    {
        id: 40, character: "打扫", pinyin: "dǎsǎo", meaning: "quét dọn", meaningEn: "to clean",
        hskLevel: 3, topic: "Công việc", strokeCount: 16,
        radical: { character: "扌", name: "thủ", meaning: "tay", strokeCount: 3, examples: ["打", "扫", "找"] },
        decomposition: "打 + 扫", mnemonic: "Dùng tay để quét",
        exampleSentence: "我要打扫房间。", exampleSentencePinyin: "Wǒ yào dǎsǎo fángjiān.",
        exampleSentenceMeaning: "Tôi cần dọn phòng."
    },
    {
        id: 41, character: "打算", pinyin: "dǎsuàn", meaning: "dự định", meaningEn: "to plan",
        hskLevel: 3, topic: "Tư duy", strokeCount: 19,
        radical: { character: "扌", name: "thủ", meaning: "tay", strokeCount: 3, examples: ["打", "找", "把"] },
        decomposition: "打 + 算", mnemonic: "Bàn tay tính toán kế hoạch",
        exampleSentence: "你打算做什么？", exampleSentencePinyin: "Nǐ dǎsuàn zuò shénme?",
        exampleSentenceMeaning: "Bạn dự định làm gì?"
    },
    {
        id: 42, character: "带", pinyin: "dài", meaning: "mang theo", meaningEn: "to bring",
        hskLevel: 3, topic: "Hành động", strokeCount: 9,
        radical: { character: "巾", name: "cân", meaning: "khăn", strokeCount: 3, examples: ["带", "帮", "帽"] },
        decomposition: "一 + 冖 + 巾", mnemonic: "Khăn mang theo người",
        exampleSentence: "请带上你的护照。", exampleSentencePinyin: "Qǐng dàishang nǐ de hùzhào.",
        exampleSentenceMeaning: "Xin mang theo hộ chiếu của bạn."
    },
    {
        id: 43, character: "担心", pinyin: "dānxīn", meaning: "lo lắng", meaningEn: "to worry",
        hskLevel: 3, topic: "Cảm xúc", strokeCount: 12,
        radical: { character: "扌", name: "thủ", meaning: "tay", strokeCount: 3, examples: ["担", "找", "打"] },
        decomposition: "担 + 心", mnemonic: "Gánh nặng trong tim",
        exampleSentence: "别担心！", exampleSentencePinyin: "Bié dānxīn!",
        exampleSentenceMeaning: "Đừng lo lắng!"
    },
    {
        id: 44, character: "蛋糕", pinyin: "dàngāo", meaning: "bánh kem", meaningEn: "cake",
        hskLevel: 3, topic: "Ẩm thực", strokeCount: 27,
        radical: { character: "虫", name: "trùng", meaning: "côn trùng", strokeCount: 6, examples: ["蛋", "蚂", "蜜"] },
        decomposition: "蛋 + 糕", mnemonic: "Trứng làm thành bánh",
        exampleSentence: "生日蛋糕很好吃。", exampleSentencePinyin: "Shēngrì dàngāo hěn hǎochī.",
        exampleSentenceMeaning: "Bánh sinh nhật rất ngon."
    },
    {
        id: 45, character: "当然", pinyin: "dāngrán", meaning: "đương nhiên", meaningEn: "of course",
        hskLevel: 3, topic: "Giao tiếp", strokeCount: 18,
        radical: { character: "田", name: "điền", meaning: "ruộng", strokeCount: 5, examples: ["当", "男", "界"] },
        decomposition: "当 + 然", mnemonic: "Đúng như vậy tự nhiên",
        exampleSentence: "当然可以！", exampleSentencePinyin: "Dāngrán kěyǐ!",
        exampleSentenceMeaning: "Đương nhiên được!"
    },
    {
        id: 46, character: "地", pinyin: "de/dì", meaning: "đất, trợ từ", meaningEn: "ground, (adv marker)",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 6,
        radical: { character: "土", name: "thổ", meaning: "đất", strokeCount: 3, examples: ["地", "城", "场"] },
        decomposition: "土 + 也", mnemonic: "Đất cũng vậy",
        exampleSentence: "他高兴地笑了。", exampleSentencePinyin: "Tā gāoxìng de xiào le.",
        exampleSentenceMeaning: "Anh ấy vui vẻ cười."
    },
    {
        id: 47, character: "灯", pinyin: "dēng", meaning: "đèn", meaningEn: "lamp, light",
        hskLevel: 3, topic: "Đồ vật", strokeCount: 6,
        radical: { character: "火", name: "hỏa", meaning: "lửa", strokeCount: 4, examples: ["灯", "烧", "热"] },
        decomposition: "火 + 丁", mnemonic: "Lửa tạo thành đèn",
        exampleSentence: "请开灯。", exampleSentencePinyin: "Qǐng kāi dēng.",
        exampleSentenceMeaning: "Xin hãy bật đèn."
    },
    {
        id: 48, character: "地方", pinyin: "dìfang", meaning: "địa phương, nơi", meaningEn: "place",
        hskLevel: 3, topic: "Địa lý", strokeCount: 10,
        radical: { character: "土", name: "thổ", meaning: "đất", strokeCount: 3, examples: ["地", "城", "场"] },
        decomposition: "地 + 方", mnemonic: "Đất theo hướng nào đó",
        exampleSentence: "这个地方很漂亮。", exampleSentencePinyin: "Zhège dìfang hěn piàoliang.",
        exampleSentenceMeaning: "Nơi này rất đẹp."
    },
    {
        id: 49, character: "地铁", pinyin: "dìtiě", meaning: "tàu điện ngầm", meaningEn: "subway",
        hskLevel: 3, topic: "Giao thông", strokeCount: 16,
        radical: { character: "土", name: "thổ", meaning: "đất", strokeCount: 3, examples: ["地", "城", "场"] },
        decomposition: "地 + 铁", mnemonic: "Sắt chạy dưới đất",
        exampleSentence: "我坐地铁去上班。", exampleSentencePinyin: "Wǒ zuò dìtiě qù shàngbān.",
        exampleSentenceMeaning: "Tôi đi tàu điện ngầm đi làm."
    },
    {
        id: 50, character: "地图", pinyin: "dìtú", meaning: "bản đồ", meaningEn: "map",
        hskLevel: 3, topic: "Đồ vật", strokeCount: 14,
        radical: { character: "土", name: "thổ", meaning: "đất", strokeCount: 3, examples: ["地", "城", "场"] },
        decomposition: "地 + 图", mnemonic: "Hình vẽ về đất đai",
        exampleSentence: "请给我一张地图。", exampleSentencePinyin: "Qǐng gěi wǒ yì zhāng dìtú.",
        exampleSentenceMeaning: "Xin cho tôi một tấm bản đồ."
    },
    {
        id: 51, character: "电梯", pinyin: "diàntī", meaning: "thang máy", meaningEn: "elevator",
        hskLevel: 3, topic: "Kiến trúc", strokeCount: 16,
        radical: { character: "雨", name: "vũ", meaning: "mưa", strokeCount: 8, examples: ["电", "雪", "雷"] },
        decomposition: "电 + 梯", mnemonic: "Thang chạy bằng điện",
        exampleSentence: "电梯在那边。", exampleSentencePinyin: "Diàntī zài nàbiān.",
        exampleSentenceMeaning: "Thang máy ở đằng kia."
    },
    {
        id: 52, character: "电子邮件", pinyin: "diànzǐ yóujiàn", meaning: "email", meaningEn: "email",
        hskLevel: 3, topic: "Công nghệ", strokeCount: 27,
        radical: { character: "雨", name: "vũ", meaning: "mưa", strokeCount: 8, examples: ["电", "雪", "雷"] },
        decomposition: "电 + 子 + 邮 + 件", mnemonic: "Thư gửi bằng điện tử",
        exampleSentence: "请发电子邮件给我。", exampleSentencePinyin: "Qǐng fā diànzǐ yóujiàn gěi wǒ.",
        exampleSentenceMeaning: "Xin gửi email cho tôi."
    },
    {
        id: 53, character: "东", pinyin: "dōng", meaning: "phía đông", meaningEn: "east",
        hskLevel: 3, topic: "Phương hướng", strokeCount: 5,
        radical: { character: "木", name: "mộc", meaning: "cây", strokeCount: 4, examples: ["东", "林", "森"] },
        decomposition: "一 + 小", mnemonic: "Mặt trời nhỏ mọc ở phía đông",
        exampleSentence: "太阳从东边升起。", exampleSentencePinyin: "Tàiyáng cóng dōngbiān shēngqǐ.",
        exampleSentenceMeaning: "Mặt trời mọc từ phía đông."
    },
    {
        id: 54, character: "冬", pinyin: "dōng", meaning: "mùa đông", meaningEn: "winter",
        hskLevel: 3, topic: "Thời tiết", strokeCount: 5,
        radical: { character: "夂", name: "truy", meaning: "chân đi chậm", strokeCount: 3, examples: ["冬", "夏", "复"] },
        decomposition: "夂 + 冫", mnemonic: "Đi chậm trong băng giá",
        exampleSentence: "冬天很冷。", exampleSentencePinyin: "Dōngtiān hěn lěng.",
        exampleSentenceMeaning: "Mùa đông rất lạnh."
    },
    {
        id: 55, character: "动物", pinyin: "dòngwù", meaning: "động vật", meaningEn: "animal",
        hskLevel: 3, topic: "Tự nhiên", strokeCount: 14,
        radical: { character: "力", name: "lực", meaning: "sức mạnh", strokeCount: 2, examples: ["动", "办", "加"] },
        decomposition: "动 + 物", mnemonic: "Vật có thể di chuyển",
        exampleSentence: "我喜欢动物。", exampleSentencePinyin: "Wǒ xǐhuan dòngwù.",
        exampleSentenceMeaning: "Tôi thích động vật."
    },
    {
        id: 56, character: "短", pinyin: "duǎn", meaning: "ngắn", meaningEn: "short",
        hskLevel: 3, topic: "Mô tả", strokeCount: 12,
        radical: { character: "矢", name: "thỉ", meaning: "mũi tên", strokeCount: 5, examples: ["短", "矮", "知"] },
        decomposition: "矢 + 豆", mnemonic: "Mũi tên ngắn như hạt đậu",
        exampleSentence: "这条路很短。", exampleSentencePinyin: "Zhè tiáo lù hěn duǎn.",
        exampleSentenceMeaning: "Con đường này rất ngắn."
    },
    {
        id: 57, character: "段", pinyin: "duàn", meaning: "đoạn", meaningEn: "section, paragraph",
        hskLevel: 3, topic: "Ngôn ngữ", strokeCount: 9,
        radical: { character: "殳", name: "thù", meaning: "đánh", strokeCount: 4, examples: ["段", "般", "殴"] },
        decomposition: "殳 + 又", mnemonic: "Đánh thành từng đoạn",
        exampleSentence: "请读这一段。", exampleSentencePinyin: "Qǐng dú zhè yí duàn.",
        exampleSentenceMeaning: "Xin đọc đoạn này."
    },
    {
        id: 58, character: "锻炼", pinyin: "duànliàn", meaning: "tập luyện", meaningEn: "to exercise",
        hskLevel: 3, topic: "Thể thao", strokeCount: 23,
        radical: { character: "钅", name: "kim", meaning: "kim loại", strokeCount: 5, examples: ["锻", "银", "铁"] },
        decomposition: "锻 + 炼", mnemonic: "Rèn luyện kim loại = tập luyện",
        exampleSentence: "我每天锻炼身体。", exampleSentencePinyin: "Wǒ měitiān duànliàn shēntǐ.",
        exampleSentenceMeaning: "Tôi tập thể dục mỗi ngày."
    },
    {
        id: 59, character: "多么", pinyin: "duōme", meaning: "biết bao", meaningEn: "how (exclamatory)",
        hskLevel: 3, topic: "Ngữ pháp", strokeCount: 9,
        radical: { character: "夕", name: "tịch", meaning: "tối", strokeCount: 3, examples: ["多", "外", "夜"] },
        decomposition: "多 + 么", mnemonic: "Nhiều biết bao",
        exampleSentence: "天气多么好啊！", exampleSentencePinyin: "Tiānqì duōme hǎo a!",
        exampleSentenceMeaning: "Thời tiết tốt biết bao!"
    },
    {
        id: 60, character: "饿", pinyin: "è", meaning: "đói", meaningEn: "hungry",
        hskLevel: 3, topic: "Cảm xúc", strokeCount: 10,
        radical: { character: "饣", name: "thực", meaning: "thức ăn", strokeCount: 3, examples: ["饿", "饭", "饱"] },
        decomposition: "饣+ 我", mnemonic: "Tôi cần thức ăn = đói",
        exampleSentence: "我饿了。", exampleSentencePinyin: "Wǒ è le.",
        exampleSentenceMeaning: "Tôi đói rồi."
    },
];

export const topics = [
    "Gia đình", "Ngữ pháp", "Mô tả", "Sở thích", "Hành động",
    "Giáo dục", "Tư duy", "Số lượng", "Giao tiếp", "Đồ vật",
    "Ẩm thực", "Địa lý", "Cơ thể", "Thể thao", "Xã hội",
    "Nhà cửa", "Thời tiết", "Ngôn ngữ", "Công việc", "Cảm xúc",
    "Địa điểm", "Quần áo", "Kiến trúc", "Giao thông", "Công nghệ",
    "Thời gian", "Tự nhiên", "Phương hướng", "Hoạt động"
];
