import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Recipe, Nutrition } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
// =============================================================================
// 1. 精选静态数据 (保留并优化原有高质量数据)
// =============================================================================
export const RECIPES_BASE: Recipe[] = [
    // 川菜
    {
        id: '1',
        name: '麻婆豆腐',
        cuisineType: CuisineType.SICHUAN,
        description: '经典川菜，麻辣鲜香，豆腐嫩滑入味。',
        image: '🧈',
        cookingTime: 20,
        difficulty: 'easy',
        ingredients: ['豆腐', '牛肉末', '豆瓣酱', '花椒', '葱花'],
        steps: [
            '豆腐切块，用开水焯一下去除豆腥味',
            '热锅下油，爆炒牛肉末至变色',
            '加入豆瓣酱炒出红油',
            '下豆腐块，加少量水和调料炖煮3分钟',
            '勾芡收汁，撒上花椒粉和葱花即可出锅'
        ],
        nutrition: { calories: 280, protein: 15, carbs: 12, fat: 18 } as Nutrition,
        tags: ['麻辣', '下饭', '经典', '家常菜']
    } as Recipe,
    {
        id: '2',
        name: '宫保鸡丁',
        cuisineType: CuisineType.SICHUAN,
        description: '酸甜微辣，花生酥脆，鸡肉嫩滑。',
        image: '🍗',
        cookingTime: 25,
        difficulty: 'medium',
        ingredients: ['鸡胸肉', '花生米', '干辣椒', '花椒', '葱段'],
        steps: [
            '鸡肉切丁，用料酒、淀粉腌制15分钟',
            '花生米炸至金黄酥脆备用',
            '热锅凉油，爆炒鸡丁至变色盛出',
            '锅留底油，炒香干辣椒和花椒',
            '倒入鸡丁和调好的宫保汁（糖醋盐酱油）',
            '最后加入花生米快速翻炒均匀'
        ],
        nutrition: { calories: 320, protein: 25, carbs: 15, fat: 20 } as Nutrition,
        tags: ['酸甜', '下酒', '经典']
    } as Recipe,
    {
        id: '11',
        name: '水煮鱼',
        cuisineType: CuisineType.SICHUAN,
        description: '鱼肉口感滑嫩，油而不腻，满目辣椒红亮养眼。',
        image: '🐟',
        cookingTime: 35,
        difficulty: 'hard',
        ingredients: ['草鱼', '豆芽', '白菜', '豆瓣酱', '花椒', '干辣椒'],
        steps: [
            '草鱼片成薄片，用蛋清和淀粉腌制',
            '豆芽和白菜焯水断生，铺在盆底',
            '热锅爆炒豆瓣酱出红油，加水煮开',
            '下鱼片煮2分钟至熟',
            '倒入盆中，撒大量辣椒花椒，淋上滚烫热油激发香味'
        ],
        nutrition: { calories: 350, protein: 30, carbs: 8, fat: 22 } as Nutrition,
        tags: ['麻辣', '鲜嫩', '聚餐硬菜']
    } as Recipe,
    {
        id: '12',
        name: '回锅肉',
        cuisineType: CuisineType.SICHUAN,
        description: '色泽红亮，肥而不腻，川菜之首。',
        image: '🥓',
        cookingTime: 30,
        difficulty: 'medium',
        ingredients: ['五花肉', '青椒', '蒜苗', '豆瓣酱', '甜面酱'],
        steps: [
            '五花肉整块冷水下锅，煮至八成熟',
            '晾凉后切成薄片（灯盏窝状）',
            '青椒切块，蒜苗切段',
            '热锅下肉片煸炒出油（起灯盏窝）',
            '加豆瓣酱和甜面酱炒匀，下蔬菜炒断生即可'
        ],
        nutrition: { calories: 420, protein: 18, carbs: 10, fat: 35 } as Nutrition,
        tags: ['香辣', '下饭', '经典']
    } as Recipe,
    {
        id: '13',
        name: '夫妻肺片',
        cuisineType: CuisineType.SICHUAN,
        description: '色泽红亮，质地软嫩，口味麻辣浓香。',
        image: '🥩',
        cookingTime: 40,
        difficulty: 'medium',
        ingredients: ['牛肉', '牛舌', '牛肚', '花椒油', '辣椒油', '花生碎'],
        steps: [
            '牛肉牛舌牛肚分别加香料卤制成熟',
            '晾凉后切成薄且大的片',
            '调制秘制红油汁料（红油、花椒粉、酱油等）',
            '将肉片摆盘，淋上汁料',
            '撒上花生碎、芝麻和香菜'
        ],
        nutrition: { calories: 380, protein: 28, carbs: 5, fat: 28 } as Nutrition,
        tags: ['麻辣', '凉菜', '下酒']
    } as Recipe,
    {
        id: '14',
        name: '鱼香肉丝',
        cuisineType: CuisineType.SICHUAN,
        description: '咸甜酸辣兼备，葱姜蒜味浓郁，没有鱼的鱼香菜。',
        image: '🍖',
        cookingTime: 25,
        difficulty: 'medium',
        ingredients: ['猪肉丝', '冬笋丝', '木耳丝', '泡椒', '糖', '醋'],
        steps: [
            '肉丝用淀粉和料酒腌制上浆',
            '调制鱼香汁（糖醋比例关键）',
            '热锅凉油滑炒肉丝盛起',
            '爆炒泡椒出红油和香味',
            '下配菜炒断生，回锅肉丝，倒入鱼香汁快速翻炒'
        ],
        nutrition: { calories: 300, protein: 22, carbs: 12, fat: 18 } as Nutrition,
        tags: ['鱼香', '下饭', '经典']
    } as Recipe
];
export const RECIPES_NEW: Recipe[] = [
    // 粤菜
    {
        id: '100',
        name: '南乳五花肉',
        cuisineType: CuisineType.CANTONESE,
        description: '色泽红亮、肥而不腻，南乳香气浓郁。',
        image: '🥓',
        cookingTime: 60,
        difficulty: 'medium',
        ingredients: ['五花肉', '南乳', '冰糖', '料酒', '生抽'],
        steps: ['五花肉焯水切块', '炒糖色上色', '加入南乳与调料焖煮40分钟至软烂'],
        nutrition: { calories: 520, protein: 20, carbs: 18, fat: 36 } as Nutrition,
        tags: ['硬菜', '家常', '粤菜']
    } as Recipe,
    {
        id: '101',
        name: '南瓜蒸排骨',
        cuisineType: CuisineType.CANTONESE,
        description: '清甜融合豆豉香，蒸制最大程度保留原汁原味。',
        image: '🍖',
        cookingTime: 35,
        difficulty: 'easy',
        ingredients: ['排骨', '南瓜', '豆豉', '葱姜', '盐'],
        steps: ['排骨用豆豉、生粉、油腌制10分钟', '南瓜切片垫在盘底', '摆上排骨，上锅大火蒸25分钟'],
        nutrition: { calories: 380, protein: 24, carbs: 22, fat: 18 } as Nutrition,
        tags: ['蒸菜', '家常', '清甜', '健康']
    } as Recipe,
    {
        id: '102',
        name: '番茄牛腩',
        cuisineType: CuisineType.CANTONESE,
        description: '牛腩软烂、汤汁酸甜开胃，拌饭一绝。',
        image: '🥩',
        cookingTime: 90,
        difficulty: 'medium',
        ingredients: ['牛腩', '番茄', '洋葱', '番茄酱', '盐'],
        steps: ['牛腩冷水焯水去腥', '炒香洋葱和番茄块', '加入牛腩和开水炖煮1.5小时', '出锅前加盐调味'],
        nutrition: { calories: 420, protein: 28, carbs: 20, fat: 22 } as Nutrition,
        tags: ['炖菜', '家常', '番茄']
    } as Recipe,
    {
        id: '107',
        name: '藜麦鸡胸沙拉',
        cuisineType: CuisineType.LIGHT,
        description: '彩虹营养碗，10分钟完成',
        image: '🥗',
        cookingTime: 10,
        difficulty: 'easy',
        ingredients: ['三色藜麦', '鸡胸肉', '西兰花', '彩椒', '油醋汁'],
        steps: ['煎鸡胸切片', '藜麦与蔬菜拌匀', '淋油醋汁'],
        nutrition: { calories: 320, protein: 28, carbs: 28, fat: 10 } as Nutrition,
        tags: ['低脂', '低卡', '沙拉']
    } as Recipe,
    {
        id: '108',
        name: '豆腐菌菇煲',
        cuisineType: CuisineType.LIGHT,
        description: '鲜味与嫩滑结合，无需鸡精也很鲜',
        image: '🍲',
        cookingTime: 25,
        difficulty: 'easy',
        ingredients: ['北豆腐', '香菇', '金针菇', '葱姜', '盐'],
        steps: ['煸香菌菇', '加入豆腐与高汤', '小火煮至入味'],
        nutrition: { calories: 260, protein: 18, carbs: 16, fat: 12 } as Nutrition,
        tags: ['清淡', '菌菇', '家常']
    } as Recipe,
    {
        id: '109',
        name: '燕麦鲜虾饼',
        cuisineType: CuisineType.LIGHT,
        description: '外脆里嫩，早餐优选',
        image: '🍤',
        cookingTime: 20,
        difficulty: 'easy',
        ingredients: ['虾仁', '燕麦', '鸡蛋', '盐', '黑胡椒'],
        steps: ['虾仁切碎与燕麦拌匀', '成型煎至两面金黄'],
        nutrition: { calories: 280, protein: 22, carbs: 22, fat: 8 } as Nutrition,
        tags: ['高蛋白', '早餐', '低脂']
    } as Recipe,
    {
        id: '117',
        name: '低GI套餐（清蒸鱼+糙米饭+凉拌鸡丝）',
        cuisineType: CuisineType.LIGHT,
        description: '低GI碳水搭配优质蛋白，血糖更稳定',
        image: '🥗',
        cookingTime: 40,
        difficulty: 'easy',
        ingredients: ['鱼', '糙米', '鸡胸肉', '蔬菜', '调味料'],
        steps: ['蒸鱼保留原味', '煮糙米饭', '鸡丝凉拌配蔬菜'],
        nutrition: { calories: 520, protein: 36, carbs: 60, fat: 10 } as Nutrition,
        tags: ['低GI', '糖尿病友好', '套餐']
    } as Recipe,
    {
        id: '118',
        name: '低GI套餐（荞麦面+番茄炒蛋）',
        cuisineType: CuisineType.LIGHT,
        description: '荞麦面升糖指数低，搭配番茄补维生素',
        image: '🥗',
        cookingTime: 20,
        difficulty: 'easy',
        ingredients: ['荞麦面', '番茄', '鸡蛋', '葱花', '盐'],
        steps: ['煮荞麦面', '番茄炒蛋', '搭配食用'],
        nutrition: { calories: 420, protein: 20, carbs: 62, fat: 10 } as Nutrition,
        tags: ['低GI', '轻食', '套餐']
    } as Recipe,
    {
        id: '119',
        name: '电脑操作员护眼餐',
        cuisineType: CuisineType.LIGHT,
        description: '核桃芹菜与枸杞牛肉，富含维A与抗氧化',
        image: '🥗',
        cookingTime: 30,
        difficulty: 'easy',
        ingredients: ['核桃', '芹菜', '牛肉', '枸杞', '调味料'],
        steps: ['核桃仁拌芹菜', '枸杞炖牛肉'],
        nutrition: { calories: 520, protein: 28, carbs: 30, fat: 24 } as Nutrition,
        tags: ['护眼', '抗氧化', '场景餐']
    } as Recipe,
    {
        id: '120',
        name: '高温作业者解暑餐',
        cuisineType: CuisineType.LIGHT,
        description: '赤小豆粥与凉拌海蜇头，清热利湿',
        image: '🥤',
        cookingTime: 40,
        difficulty: 'easy',
        ingredients: ['赤小豆', '海蜇头', '黄瓜', '蒜', '醋'],
        steps: ['煮赤小豆成粥', '海蜇头凉拌入味'],
        nutrition: { calories: 360, protein: 18, carbs: 52, fat: 6 } as Nutrition,
        tags: ['解暑', '利湿', '场景餐']
    } as Recipe
];
export const FALLBACK_SNACKS: Recipe[] = [
    {
        id: '9001',
        name: '香脆薯条',
        cuisineType: CuisineType.SNACKS,
        description: '外酥里嫩，金黄诱人，追剧必备。',
        image: '🍟',
        cookingTime: 15,
        difficulty: 'easy',
        ingredients: ['土豆', '油', '盐', '番茄酱'],
        steps: ['土豆切条，洗去淀粉', '油温六成热下锅炸至定型', '复炸一次至金黄酥脆'],
        nutrition: { calories: 220, protein: 4, carbs: 30, fat: 10 } as Nutrition,
        tags: ['零食', '快手', '炸物']
    } as Recipe,
    {
        id: '9002',
        name: '香煎年糕',
        cuisineType: CuisineType.SNACKS,
        description: '外焦内糯，可甜可咸。',
        image: '🍘',
        cookingTime: 10,
        difficulty: 'easy',
        ingredients: ['年糕', '油', '红糖/酱油'],
        steps: ['平底锅刷油', '放入年糕小火慢煎', '煎至两面金黄鼓起', '刷上喜欢的酱料'],
        nutrition: { calories: 180, protein: 3, carbs: 32, fat: 4 } as Nutrition,
        tags: ['小吃', '家常']
    } as Recipe,
    {
        id: '9003',
        name: '鸡米花',
        cuisineType: CuisineType.SNACKS,
        description: '一口一个，嫩滑多汁。',
        image: '🍗',
        cookingTime: 20,
        difficulty: 'easy',
        ingredients: ['鸡胸肉', '淀粉', '鸡蛋', '面包糠'],
        steps: ['鸡肉切小块腌制', '裹上淀粉、蛋液、面包糠', '油炸至金黄'],
        nutrition: { calories: 260, protein: 20, carbs: 14, fat: 12 } as Nutrition,
        tags: ['零食', '炸物', '儿童喜爱']
    } as Recipe
];
export const FALLBACK_DRINKS: Recipe[] = [
    {
        id: '9101',
        name: '原味奶茶',
        cuisineType: CuisineType.DRINKS,
        description: '茶香奶香完美融合，温暖午后。',
        image: '🧋',
        cookingTime: 8,
        difficulty: 'easy',
        ingredients: ['红茶包', '纯牛奶', '糖'],
        steps: ['煮沸红茶水', '加入牛奶小火煮热', '按口味加糖搅拌'],
        nutrition: { calories: 180, protein: 6, carbs: 20, fat: 6 } as Nutrition,
        tags: ['饮品', '奶茶', '下午茶']
    } as Recipe,
    {
        id: '9102',
        name: '珍珠奶茶',
        cuisineType: CuisineType.DRINKS,
        description: 'Q弹珍珠，经典台式风味。',
        image: '🥤',
        cookingTime: 15,
        difficulty: 'medium',
        ingredients: ['红茶', '牛奶', '珍珠（木薯粉圆）', '黑糖'],
        steps: ['煮熟珍珠并过凉水', '制作奶茶底', '杯底放入珍珠，倒入奶茶'],
        nutrition: { calories: 220, protein: 6, carbs: 35, fat: 5 } as Nutrition,
        tags: ['饮品', '奶茶']
    } as Recipe,
    {
        id: '9103',
        name: '蜜桃气泡水',
        cuisineType: CuisineType.DRINKS,
        description: '粉嫩高颜值，清爽解腻。',
        image: '🍑',
        cookingTime: 5,
        difficulty: 'easy',
        ingredients: ['气泡水', '蜜桃酱', '冰块', '薄荷叶'],
        steps: ['杯中加入蜜桃酱', '加满冰块', '缓缓倒入气泡水', '装饰薄荷叶'],
        nutrition: { calories: 60, protein: 0, carbs: 15, fat: 0 } as Nutrition,
        tags: ['饮品', '清爽', '夏日']
    } as Recipe
];
// =============================================================================
// 2. 自动化数据生成器 (用于补足 500+ 道菜品)
// =============================================================================
// 词库配置
const ADJECTIVES = ['秘制', '家常', '极品', '鲜香', '脆皮', '红烧', '清蒸', '爆炒', '香煎', '特式', '古法', '招牌'];
const MAIN_INGREDIENTS = ['牛肉', '猪肉', '羊肉', '鸡肉', '鸭肉', '豆腐', '土豆', '茄子', '白菜', '萝卜', '虾仁', '鲈鱼', '排骨'];
const SUFFIXES = ['煲', '锅', '汤', '面', '饭', '小炒', '大餐', '拼盘', '卷', '片', '丁', '丝'];
const IMAGES_POOL = ['🥘', '🥗', '🍲', '🍛', '🍜', '🍝', '🍱', '🍘', '🍙', '🍚', '🥟', '🍢', '🍣', '🍤'];
const TAGS_POOL = ['下饭', '快手', '健康', '减脂', '宴客', '早餐', '夜宵', '辣味', '清淡'];
/**
 * 随机获取数组中的一个元素
 */
function getRandomItem<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}
/**
 * 生成随机整数
 */
function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
/**
 * 批量生成虚拟菜谱数据
 * @param startId 起始ID
 * @param count 生成数量
 * @returns 菜谱数组
 */
function generateMockRecipes(startId: number, count: number): Recipe[] {
    const mockRecipes: Recipe[] = [];
    for (let i = 0; i < count; i++) {
        const id = (startId + i).toString();
        const adj = getRandomItem(ADJECTIVES);
        const main = getRandomItem(MAIN_INGREDIENTS);
        const suffix = getRandomItem(SUFFIXES);
        // 简单的逻辑来分配菜系类型，确保分布均匀
        let type: CuisineType;
        const typeIndex = i % 4;
        if (typeIndex === 0)
            type = CuisineType.SICHUAN;
        else if (typeIndex === 1)
            type = CuisineType.CANTONESE;
        else if (typeIndex === 2)
            type = CuisineType.SNACKS;
        else
            type = CuisineType.DRINKS;
        // 随机营养成分
        const cal = getRandomInt(100, 800);
        // 随机标签 (2-3个)
        const tags: string[] = [];
        const tagCount = getRandomInt(2, 3);
        for (let k = 0; k < tagCount; k++) {
            const t = getRandomItem(TAGS_POOL);
            if (!tags.includes(t))
                tags.push(t);
        }
        mockRecipes.push({
            id: id,
            name: `${adj}${main}${suffix}`,
            cuisineType: type,
            description: `这是一道生成的${adj}风味美食，主料选用上等${main}，口感丰富，值得一试。`,
            image: getRandomItem(IMAGES_POOL),
            cookingTime: getRandomInt(10, 120),
            difficulty: getRandomItem(['easy', 'medium', 'hard']),
            ingredients: [main, '葱姜蒜', '盐', '特制酱料'],
            steps: [
                `准备好${main}并清洗干净`,
                `热锅下油，放入${main}煸炒`,
                `加入调味料进行烹饪`,
                `大火收汁或慢火炖煮`,
                `出锅装盘，尽情享用`
            ],
            nutrition: {
                calories: cal,
                protein: getRandomInt(5, 40),
                carbs: getRandomInt(5, 50),
                fat: getRandomInt(5, 30)
            } as Nutrition,
            tags: tags
        } as Recipe);
    }
    return mockRecipes;
}
// =============================================================================
// 3. 最终导出数据 (静态数据 + 动态生成数据)
// =============================================================================
// 合并现有的静态数据
const STATIC_RECIPES = [
    ...RECIPES_BASE,
    ...RECIPES_NEW,
    ...FALLBACK_SNACKS,
    ...FALLBACK_DRINKS
];
// 计算需要生成的数量，确保总数至少 500
const TARGET_TOTAL = 500;
const ALREADY_HAVE = STATIC_RECIPES.length;
const NEED_TO_GENERATE = Math.max(0, TARGET_TOTAL - ALREADY_HAVE);
// 生成补充数据，ID 从 10000 开始，避免冲突
const GENERATED_RECIPES = generateMockRecipes(10000, NEED_TO_GENERATE);
// 导出所有数据
export const ALL_RECIPES: Recipe[] = [...STATIC_RECIPES, ...GENERATED_RECIPES];
