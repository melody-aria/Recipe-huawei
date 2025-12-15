import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Cuisine, Recipe, Nutrition } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import { ALL_RECIPES } from "@normalized:N&&&entry/src/main/ets/data/RecipeData&";
import { ExternalRecipeImportService } from "@normalized:N&&&entry/src/main/ets/service/ExternalRecipeImportService&";
import { DRINK_CHANNELS } from "@normalized:N&&&entry/src/main/ets/config/ExternalChannels&";
/**
 * 菜系和菜谱数据服务
 */
export class CuisineDataService {
    private cuisines: Cuisine[] = [];
    private recipes: Recipe[] = [];
    private initialized: boolean = false;
    private externalLoaded: boolean = false;
    private externalImporter: ExternalRecipeImportService = new ExternalRecipeImportService();
    private static favorites: Set<string> = new Set<string>();
    constructor() {
        // 延迟初始化，首次访问数据时再构建，避免启动开销
    }
    private ensureInitialized(): void {
        if (!this.initialized) {
            this.initializeCuisines();
            this.initializeRecipes();
            this.initialized = true;
        }
    }
    /**
     * 初始化菜系数据
     */
    private initializeCuisines(): void {
        this.cuisines = [
            {
                id: '1',
                name: '川菜',
                type: CuisineType.SICHUAN,
                description: '以麻辣鲜香著称，口味浓重',
                icon: '🌶️',
                color: '#FFE0E0',
                recommendedTimes: [12, 13, 18, 19]
            } as Cuisine,
            {
                id: '2',
                name: '粤菜',
                type: CuisineType.CANTONESE,
                description: '清淡鲜美，注重食材本味',
                icon: '🦐',
                color: '#E0F7FA',
                recommendedTimes: [7, 8, 11, 12]
            } as Cuisine,
            {
                id: '3',
                name: '鲁菜',
                type: CuisineType.SHANDONG,
                description: '咸鲜为主，突出本味',
                icon: '🐟',
                color: '#F3E5F5',
                recommendedTimes: [11, 12, 17, 18]
            } as Cuisine,
            {
                id: '4',
                name: '苏菜',
                type: CuisineType.JIANGSU,
                description: '清淡微甜，制作精细',
                icon: '🦆',
                color: '#E8F5E8',
                recommendedTimes: [8, 9, 17, 18]
            } as Cuisine,
            {
                id: '5',
                name: '浙菜',
                type: CuisineType.ZHEJIANG,
                description: '清鲜脆嫩，保持原味',
                icon: '🐠',
                color: '#FFF8E1',
                recommendedTimes: [9, 10, 16, 17]
            } as Cuisine,
            {
                id: '6',
                name: '闽菜',
                type: CuisineType.FUJIAN,
                description: '清鲜淡雅，汤菜居多',
                icon: '🍲',
                color: '#F1F8E9',
                recommendedTimes: [10, 11, 15, 16]
            } as Cuisine,
            {
                id: '7',
                name: '湘菜',
                type: CuisineType.HUNAN,
                description: '香辣浓鲜，口味厚重',
                icon: '🔥',
                color: '#FFEBEE',
                recommendedTimes: [12, 13, 19, 20]
            } as Cuisine,
            {
                id: '8',
                name: '徽菜',
                type: CuisineType.ANHUI,
                description: '重油重色，朴实厚重',
                icon: '🥘',
                color: '#FFF3E0',
                recommendedTimes: [11, 12, 18, 19]
            } as Cuisine,
            {
                id: '9',
                name: '零食小吃',
                type: CuisineType.SNACKS,
                description: '快速解馋的小零食与街头小吃',
                icon: '🍪',
                color: '#FFF9C4',
                recommendedTimes: [10, 11, 15, 16, 21, 22]
            } as Cuisine,
            {
                id: '10',
                name: '奶茶饮品',
                type: CuisineType.DRINKS,
                description: '香浓奶茶与清爽饮品，佐餐或休闲皆宜',
                icon: '🧋',
                color: '#E1F5FE',
                recommendedTimes: [10, 11, 15, 16]
            } as Cuisine
        ];
        // 新增：全球风味菜系
        this.cuisines.push({
            id: '11',
            name: '全球风味',
            type: CuisineType.INTERNATIONAL,
            description: '跨国经典与特色风味',
            icon: '🌍',
            color: '#E8EAF6',
            recommendedTimes: [12, 19]
        } as Cuisine);
    }
    /**
     * 初始化菜谱数据
     */
    private initializeRecipes(): void {
        this.recipes = ALL_RECIPES.slice();
        return;
        this.recipes = [
            // 川菜
            {
                id: '1',
                name: '麻婆豆腐',
                cuisineType: CuisineType.SICHUAN,
                description: '经典川菜，麻辣鲜香',
                image: '🧈',
                cookingTime: 20,
                difficulty: 'easy',
                ingredients: ['豆腐', '牛肉末', '豆瓣酱', '花椒', '葱花'],
                steps: [
                    '豆腐切块，用开水焯一下',
                    '热锅下油，爆炒牛肉末',
                    '加入豆瓣酱炒香',
                    '下豆腐块，加调料炖煮',
                    '撒花椒粉和葱花即可'
                ],
                nutrition: { calories: 280, protein: 15, carbs: 12, fat: 18 } as Nutrition,
                tags: ['麻辣', '下饭', '经典']
            } as Recipe,
            {
                id: '2',
                name: '宫保鸡丁',
                cuisineType: CuisineType.SICHUAN,
                description: '酸甜微辣，口感丰富',
                image: '🍗',
                cookingTime: 25,
                difficulty: 'medium',
                ingredients: ['鸡胸肉', '花生米', '干辣椒', '花椒', '葱段'],
                steps: [
                    '鸡肉切丁，用料酒腌制',
                    '花生米炸至金黄',
                    '热锅爆炒鸡丁',
                    '加入调料和花生米',
                    '快速翻炒即可'
                ],
                nutrition: { calories: 320, protein: 25, carbs: 15, fat: 20 } as Nutrition,
                tags: ['酸甜', '下酒', '经典']
            } as Recipe,
            {
                id: '11',
                name: '水煮鱼',
                cuisineType: CuisineType.SICHUAN,
                description: '鱼肉嫩滑，汤汁麻辣鲜香',
                image: '🐟',
                cookingTime: 35,
                difficulty: 'medium',
                ingredients: ['草鱼', '豆芽', '白菜', '豆瓣酱', '花椒', '干辣椒', '蒜', '姜'],
                steps: [
                    '草鱼片成薄片，用蛋清和淀粉腌制',
                    '豆芽和白菜焯水铺在盆底',
                    '热锅爆炒豆瓣酱出红油',
                    '加水煮开，下鱼片煮2分钟',
                    '倒入盆中，撒辣椒花椒，浇热油'
                ],
                nutrition: { calories: 350, protein: 30, carbs: 8, fat: 22 } as Nutrition,
                tags: ['麻辣', '鲜嫩', '下饭']
            } as Recipe,
            {
                id: '12',
                name: '回锅肉',
                cuisineType: CuisineType.SICHUAN,
                description: '肥而不腻，香辣下饭',
                image: '🥓',
                cookingTime: 30,
                difficulty: 'medium',
                ingredients: ['五花肉', '青椒', '蒜苗', '豆瓣酱', '甜面酱', '蒜', '姜'],
                steps: [
                    '五花肉整块煮至八成熟',
                    '晾凉后切成薄片',
                    '青椒切块，蒜苗切段',
                    '热锅下肉片炒出油',
                    '加豆瓣酱和甜面酱炒匀，下蔬菜炒熟'
                ],
                nutrition: { calories: 420, protein: 18, carbs: 10, fat: 35 } as Nutrition,
                tags: ['香辣', '下饭', '经典']
            } as Recipe,
            {
                id: '13',
                name: '夫妻肺片',
                cuisineType: CuisineType.SICHUAN,
                description: '麻辣鲜香，口感丰富',
                image: '🥩',
                cookingTime: 40,
                difficulty: 'medium',
                ingredients: ['牛肉', '牛舌', '牛肚', '花椒油', '辣椒油', '芝麻', '花生米'],
                steps: [
                    '牛肉牛舌牛肚分别卤制',
                    '晾凉后切成薄片',
                    '调制红油汁料',
                    '将肉片摆盘',
                    '浇上调料，撒花生米和芝麻'
                ],
                nutrition: { calories: 380, protein: 28, carbs: 5, fat: 28 } as Nutrition,
                tags: ['麻辣', '凉菜', '下酒']
            } as Recipe,
            {
                id: '14',
                name: '鱼香肉丝',
                cuisineType: CuisineType.SICHUAN,
                description: '酸甜咸辣，鱼香浓郁',
                image: '🍖',
                cookingTime: 25,
                difficulty: 'medium',
                ingredients: ['猪肉丝', '冬笋丝', '木耳丝', '泡椒', '蒜', '姜', '葱'],
                steps: [
                    '肉丝用淀粉和料酒腌制',
                    '调制鱼香汁',
                    '热锅滑炒肉丝盛起',
                    '爆炒泡椒出香味',
                    '下配菜和肉丝，倒入鱼香汁炒匀'
                ],
                nutrition: { calories: 300, protein: 22, carbs: 12, fat: 18 } as Nutrition,
                tags: ['鱼香', '下饭', '经典']
            } as Recipe,
            {
                id: '15',
                name: '口水鸡',
                cuisineType: CuisineType.SICHUAN,
                description: '麻辣鲜香，口感嫩滑',
                image: '🐔',
                cookingTime: 35,
                difficulty: 'easy',
                ingredients: ['土鸡', '花椒油', '辣椒油', '蒜泥', '生抽', '香醋', '白糖'],
                steps: [
                    '整鸡煮熟晾凉',
                    '撕成条状摆盘',
                    '调制口水鸡汁',
                    '浇在鸡肉上',
                    '撒花生米和香菜'
                ],
                nutrition: { calories: 250, protein: 28, carbs: 3, fat: 14 } as Nutrition,
                tags: ['麻辣', '凉菜', '开胃']
            } as Recipe,
            // 粤菜
            {
                id: '3',
                name: '白切鸡',
                cuisineType: CuisineType.CANTONESE,
                description: '清淡鲜美，保持鸡肉原味',
                image: '🐔',
                cookingTime: 30,
                difficulty: 'easy',
                ingredients: ['土鸡', '生姜', '葱', '料酒', '盐'],
                steps: [
                    '整鸡洗净，放入冷水锅中',
                    '加入姜片和料酒',
                    '大火煮开后转小火',
                    '煮20分钟后关火焖10分钟',
                    '取出晾凉切块即可'
                ],
                nutrition: { calories: 200, protein: 30, carbs: 2, fat: 8 } as Nutrition,
                tags: ['清淡', '营养', '传统']
            } as Recipe,
            {
                id: '4',
                name: '蒸蛋羹',
                cuisineType: CuisineType.CANTONESE,
                description: '嫩滑如丝，营养丰富',
                image: '🥚',
                cookingTime: 15,
                difficulty: 'easy',
                ingredients: ['鸡蛋', '温水', '盐', '香油', '葱花'],
                steps: [
                    '鸡蛋打散，加入温水',
                    '过筛去泡沫',
                    '蒸锅水开后放入',
                    '中火蒸10分钟',
                    '出锅撒葱花淋香油'
                ],
                nutrition: { calories: 150, protein: 12, carbs: 2, fat: 10 } as Nutrition,
                tags: ['嫩滑', '营养', '简单']
            } as Recipe,
            {
                id: '16',
                name: '广式烧鹅',
                cuisineType: CuisineType.CANTONESE,
                description: '皮脆肉嫩，香味浓郁',
                image: '🦆',
                cookingTime: 90,
                difficulty: 'hard',
                ingredients: ['鹅', '五香粉', '生抽', '老抽', '蜂蜜', '白醋', '料酒'],
                steps: [
                    '鹅洗净，用调料腌制2小时',
                    '烤箱预热至200度',
                    '鹅身刷蜂蜜水',
                    '烤制60分钟，中途翻面',
                    '出炉晾凉切块装盘'
                ],
                nutrition: { calories: 450, protein: 35, carbs: 5, fat: 32 } as Nutrition,
                tags: ['香脆', '宴客', '经典']
            } as Recipe,
            {
                id: '17',
                name: '蒜蓉粉丝蒸扇贝',
                cuisineType: CuisineType.CANTONESE,
                description: '鲜美嫩滑，蒜香浓郁',
                image: '🦪',
                cookingTime: 20,
                difficulty: 'medium',
                ingredients: ['扇贝', '粉丝', '蒜', '生抽', '蒸鱼豉油', '葱花', '红椒'],
                steps: [
                    '扇贝洗净，粉丝泡软',
                    '蒜剁成蓉，爆香一半',
                    '粉丝铺在扇贝上',
                    '撒蒜蓉，淋调料',
                    '蒸锅大火蒸8分钟'
                ],
                nutrition: { calories: 180, protein: 20, carbs: 8, fat: 8 } as Nutrition,
                tags: ['鲜美', '蒸菜', '海鲜']
            } as Recipe,
            {
                id: '18',
                name: '白灼虾',
                cuisineType: CuisineType.CANTONESE,
                description: '保持虾的鲜甜，简单美味',
                image: '🦐',
                cookingTime: 10,
                difficulty: 'easy',
                ingredients: ['基围虾', '生姜', '葱', '料酒', '生抽', '香油'],
                steps: [
                    '虾洗净去虾线',
                    '水开后放入姜片和料酒',
                    '下虾煮2分钟变红',
                    '捞起过冰水',
                    '调蘸料即可享用'
                ],
                nutrition: { calories: 120, protein: 25, carbs: 1, fat: 2 } as Nutrition,
                tags: ['鲜甜', '简单', '海鲜']
            } as Recipe,
            {
                id: '19',
                name: '叉烧包',
                cuisineType: CuisineType.CANTONESE,
                description: '皮薄馅多，甜香可口',
                image: '🥟',
                cookingTime: 45,
                difficulty: 'medium',
                ingredients: ['面粉', '叉烧肉', '洋葱', '生抽', '老抽', '糖', '淀粉'],
                steps: [
                    '面粉发酵制成包子皮',
                    '叉烧肉切丁，洋葱炒香',
                    '调制叉烧馅料',
                    '包成包子形状',
                    '蒸锅大火蒸15分钟'
                ],
                nutrition: { calories: 280, protein: 15, carbs: 35, fat: 10 } as Nutrition,
                tags: ['甜香', '点心', '传统']
            } as Recipe,
            {
                id: '20',
                name: '煲仔饭',
                cuisineType: CuisineType.CANTONESE,
                description: '米饭香糯，配菜丰富',
                image: '🍚',
                cookingTime: 40,
                difficulty: 'medium',
                ingredients: ['大米', '腊肠', '青菜', '鸡蛋', '生抽', '老抽', '香油'],
                steps: [
                    '大米洗净，砂锅煮至半熟',
                    '铺上腊肠片继续煮',
                    '青菜焯水摆盘',
                    '打入鸡蛋，小火焖煮',
                    '淋调料汁即可'
                ],
                nutrition: { calories: 380, protein: 18, carbs: 45, fat: 15 } as Nutrition,
                tags: ['香糯', '一锅煮', '经典']
            } as Recipe,
            // 鲁菜
            {
                id: '5',
                name: '糖醋鲤鱼',
                cuisineType: CuisineType.SHANDONG,
                description: '酸甜可口，造型美观',
                image: '🐟',
                cookingTime: 35,
                difficulty: 'hard',
                ingredients: ['鲤鱼', '糖', '醋', '番茄酱', '淀粉'],
                steps: [
                    '鲤鱼去鳞洗净，打花刀',
                    '裹淀粉下锅炸至金黄',
                    '调制糖醋汁',
                    '将糖醋汁浇在鱼身上',
                    '装盘即可'
                ],
                nutrition: { calories: 350, protein: 28, carbs: 25, fat: 15 } as Nutrition,
                tags: ['酸甜', '宴客', '经典']
            } as Recipe,
            {
                id: '26',
                name: '九转大肠',
                cuisineType: CuisineType.SHANDONG,
                description: '酸甜咸辣，口感丰富',
                image: '🌭',
                cookingTime: 45,
                difficulty: 'hard',
                ingredients: ['猪大肠', '糖', '醋', '生抽', '料酒', '桂皮', '八角'],
                steps: [
                    '大肠洗净焯水',
                    '切段过油炸制',
                    '调制糖醋汁',
                    '下大肠炒制',
                    '收汁装盘撒葱花'
                ],
                nutrition: { calories: 380, protein: 18, carbs: 20, fat: 28 } as Nutrition,
                tags: ['酸甜', '传统', '名菜']
            } as Recipe,
            {
                id: '27',
                name: '德州扒鸡',
                cuisineType: CuisineType.SHANDONG,
                description: '肉烂脱骨，香味浓郁',
                image: '🐔',
                cookingTime: 120,
                difficulty: 'medium',
                ingredients: ['土鸡', '生抽', '老抽', '冰糖', '八角', '桂皮', '丁香'],
                steps: [
                    '整鸡洗净，用调料腌制',
                    '下锅炸至金黄',
                    '加卤汁小火炖煮',
                    '炖制2小时至软烂',
                    '出锅晾凉即可'
                ],
                nutrition: { calories: 320, protein: 35, carbs: 8, fat: 18 } as Nutrition,
                tags: ['香嫩', '传统', '名菜']
            } as Recipe,
            // 苏菜
            {
                id: '6',
                name: '红烧狮子头',
                cuisineType: CuisineType.JIANGSU,
                description: '肉质鲜嫩，汤汁浓郁',
                image: '🥩',
                cookingTime: 45,
                difficulty: 'medium',
                ingredients: ['猪肉馅', '荸荠', '鸡蛋', '生抽', '老抽'],
                steps: [
                    '肉馅加荸荠丁调味',
                    '做成大肉丸',
                    '先煎后炖',
                    '加调料炖煮30分钟',
                    '收汁装盘'
                ],
                nutrition: { calories: 400, protein: 22, carbs: 8, fat: 30 } as Nutrition,
                tags: ['鲜嫩', '下饭', '传统']
            } as Recipe,
            {
                id: '28',
                name: '松鼠桂鱼',
                cuisineType: CuisineType.JIANGSU,
                description: '造型美观，酸甜可口',
                image: '🐠',
                cookingTime: 40,
                difficulty: 'hard',
                ingredients: ['桂鱼', '淀粉', '糖', '醋', '番茄酱', '松子'],
                steps: [
                    '桂鱼去骨打花刀',
                    '裹淀粉炸成松鼠形',
                    '调制糖醋汁',
                    '浇汁撒松子',
                    '趁热上桌'
                ],
                nutrition: { calories: 380, protein: 30, carbs: 28, fat: 18 } as Nutrition,
                tags: ['酸甜', '宴客', '精美']
            } as Recipe,
            {
                id: '29',
                name: '蟹粉小笼包',
                cuisineType: CuisineType.JIANGSU,
                description: '皮薄汁多，鲜美无比',
                image: '🥟',
                cookingTime: 60,
                difficulty: 'hard',
                ingredients: ['面粉', '猪肉馅', '蟹粉', '皮冻', '生抽', '香油'],
                steps: [
                    '面粉和成光滑面团',
                    '肉馅调味加蟹粉',
                    '包成小笼包形状',
                    '蒸笼大火蒸12分钟',
                    '出锅蘸醋食用'
                ],
                nutrition: { calories: 280, protein: 18, carbs: 25, fat: 15 } as Nutrition,
                tags: ['鲜美', '精致', '点心']
            } as Recipe,
            // 浙菜
            {
                id: '7',
                name: '西湖醋鱼',
                cuisineType: CuisineType.ZHEJIANG,
                description: '鱼肉鲜嫩，酸甜适口',
                image: '🐠',
                cookingTime: 25,
                difficulty: 'medium',
                ingredients: ['草鱼', '糖', '醋', '生抽', '淀粉'],
                steps: [
                    '草鱼洗净切段',
                    '水开后下鱼煮3分钟',
                    '调制糖醋汁',
                    '将汁浇在鱼上',
                    '撒葱丝即可'
                ],
                nutrition: { calories: 250, protein: 25, carbs: 15, fat: 10 } as Nutrition,
                tags: ['酸甜', '清淡', '经典']
            } as Recipe,
            {
                id: '30',
                name: '东坡肉',
                cuisineType: CuisineType.ZHEJIANG,
                description: '肥而不腻，入口即化',
                image: '🥩',
                cookingTime: 90,
                difficulty: 'medium',
                ingredients: ['五花肉', '绍兴酒', '生抽', '老抽', '冰糖', '葱', '姜'],
                steps: [
                    '五花肉切大块焯水',
                    '砂锅铺葱姜垫底',
                    '肉块皮朝下放入',
                    '加调料小火炖煮',
                    '炖制1.5小时至软糯'
                ],
                nutrition: { calories: 520, protein: 25, carbs: 12, fat: 42 } as Nutrition,
                tags: ['香糯', '传统', '名菜']
            } as Recipe,
            {
                id: '31',
                name: '龙井虾仁',
                cuisineType: CuisineType.ZHEJIANG,
                description: '清香淡雅，虾仁鲜嫩',
                image: '🦐',
                cookingTime: 15,
                difficulty: 'medium',
                ingredients: ['河虾仁', '龙井茶叶', '蛋清', '淀粉', '料酒', '盐'],
                steps: [
                    '虾仁用蛋清淀粉上浆',
                    '龙井茶叶泡开取汁',
                    '热锅滑炒虾仁',
                    '加茶汁调味',
                    '撒茶叶装盘'
                ],
                nutrition: { calories: 180, protein: 28, carbs: 3, fat: 6 } as Nutrition,
                tags: ['清香', '精致', '特色']
            } as Recipe,
            // 闽菜
            {
                id: '8',
                name: '佛跳墙',
                cuisineType: CuisineType.FUJIAN,
                description: '汤汁浓郁，营养丰富',
                image: '🍲',
                cookingTime: 120,
                difficulty: 'hard',
                ingredients: ['海参', '鲍鱼', '花胶', '瑶柱', '老母鸡'],
                steps: [
                    '各种食材分别处理',
                    '分层装入坛中',
                    '加高汤密封',
                    '文火炖煮2小时',
                    '开坛即可享用'
                ],
                nutrition: { calories: 500, protein: 40, carbs: 10, fat: 25 } as Nutrition,
                tags: ['滋补', '名菜', '宴客']
            } as Recipe,
            {
                id: '32',
                name: '荔枝肉',
                cuisineType: CuisineType.FUJIAN,
                description: '酸甜可口，形似荔枝',
                image: '🍖',
                cookingTime: 30,
                difficulty: 'medium',
                ingredients: ['猪肉', '荸荠', '糖', '醋', '番茄酱', '淀粉'],
                steps: [
                    '猪肉切块打花刀',
                    '裹淀粉炸至金黄',
                    '调制糖醋汁',
                    '下肉块炒制',
                    '收汁装盘即可'
                ],
                nutrition: { calories: 350, protein: 22, carbs: 25, fat: 20 } as Nutrition,
                tags: ['酸甜', '精美', '传统']
            } as Recipe,
            {
                id: '33',
                name: '沙茶面',
                cuisineType: CuisineType.FUJIAN,
                description: '汤汁浓郁，配菜丰富',
                image: '🍜',
                cookingTime: 25,
                difficulty: 'easy',
                ingredients: ['面条', '沙茶酱', '猪肉片', '虾', '豆芽', '韭菜'],
                steps: [
                    '面条煮熟盛碗',
                    '热锅爆炒沙茶酱',
                    '加高汤煮开',
                    '下配菜煮熟',
                    '浇在面条上即可'
                ],
                nutrition: { calories: 420, protein: 25, carbs: 45, fat: 18 } as Nutrition,
                tags: ['香浓', '面食', '特色']
            } as Recipe,
            // 湘菜
            {
                id: '9',
                name: '剁椒鱼头',
                cuisineType: CuisineType.HUNAN,
                description: '香辣鲜美，开胃下饭',
                image: '🌶️',
                cookingTime: 30,
                difficulty: 'medium',
                ingredients: ['鱼头', '剁椒', '蒸鱼豉油', '葱', '姜'],
                steps: [
                    '鱼头洗净对半切开',
                    '铺上剁椒和调料',
                    '蒸锅水开后放入',
                    '大火蒸15分钟',
                    '出锅撒葱花即可'
                ],
                nutrition: { calories: 300, protein: 28, carbs: 8, fat: 18 } as Nutrition,
                tags: ['香辣', '下饭', '经典']
            } as Recipe,
            {
                id: '21',
                name: '毛氏红烧肉',
                cuisineType: CuisineType.HUNAN,
                description: '色泽红亮，肥而不腻',
                image: '🥩',
                cookingTime: 50,
                difficulty: 'medium',
                ingredients: ['五花肉', '冰糖', '生抽', '老抽', '料酒', '八角', '桂皮'],
                steps: [
                    '五花肉切块，焯水去腥',
                    '锅内炒糖色至焦糖色',
                    '下肉块炒至上色',
                    '加调料和香料',
                    '小火炖煮40分钟至软糯'
                ],
                nutrition: { calories: 480, protein: 22, carbs: 15, fat: 38 } as Nutrition,
                tags: ['香甜', '下饭', '名菜']
            } as Recipe,
            {
                id: '22',
                name: '口味虾',
                cuisineType: CuisineType.HUNAN,
                description: '麻辣鲜香，越吃越想吃',
                image: '🦐',
                cookingTime: 25,
                difficulty: 'medium',
                ingredients: ['小龙虾', '干辣椒', '花椒', '蒜', '姜', '啤酒', '豆瓣酱'],
                steps: [
                    '小龙虾洗净去虾线',
                    '热锅爆炒香料出香味',
                    '下虾炒至变红',
                    '加啤酒和调料焖煮',
                    '大火收汁撒葱花'
                ],
                nutrition: { calories: 220, protein: 28, carbs: 5, fat: 10 } as Nutrition,
                tags: ['麻辣', '下酒', '夜宵']
            } as Recipe,
            {
                id: '23',
                name: '湘式小炒肉',
                cuisineType: CuisineType.HUNAN,
                description: '香辣下饭，家常美味',
                image: '🥓',
                cookingTime: 20,
                difficulty: 'easy',
                ingredients: ['五花肉', '青椒', '红椒', '豆豉', '蒜', '生抽', '老抽'],
                steps: [
                    '五花肉切片，青红椒切块',
                    '热锅下肉片炒出油',
                    '加豆豉和蒜爆香',
                    '下青红椒炒断生',
                    '调味炒匀即可'
                ],
                nutrition: { calories: 350, protein: 20, carbs: 8, fat: 28 } as Nutrition,
                tags: ['香辣', '下饭', '家常']
            } as Recipe,
            {
                id: '24',
                name: '糖油粑粑',
                cuisineType: CuisineType.HUNAN,
                description: '外酥内糯，甜而不腻',
                image: '🍡',
                cookingTime: 30,
                difficulty: 'medium',
                ingredients: ['糯米粉', '红糖', '油', '芝麻'],
                steps: [
                    '糯米粉加水和成团',
                    '搓成小圆球压扁',
                    '热油炸至金黄',
                    '另起锅熬红糖浆',
                    '粑粑裹糖浆撒芝麻'
                ],
                nutrition: { calories: 320, protein: 4, carbs: 55, fat: 12 } as Nutrition,
                tags: ['甜品', '传统', '小吃']
            } as Recipe,
            {
                id: '25',
                name: '臭豆腐',
                cuisineType: CuisineType.HUNAN,
                description: '外焦内嫩，香辣开胃',
                image: '🧈',
                cookingTime: 15,
                difficulty: 'easy',
                ingredients: ['臭豆腐', '辣椒粉', '蒜泥', '香菜', '生抽', '香醋'],
                steps: [
                    '臭豆腐洗净沥干',
                    '热油炸至外皮金黄',
                    '用筷子戳几个洞',
                    '调制蘸料',
                    '淋上蘸料撒香菜'
                ],
                nutrition: { calories: 250, protein: 12, carbs: 8, fat: 20 } as Nutrition,
                tags: ['香辣', '小吃', '特色']
            } as Recipe,
            // 徽菜
            {
                id: '10',
                name: '红烧肉',
                cuisineType: CuisineType.ANHUI,
                description: '肥而不腻，入口即化',
                image: '🥘',
                cookingTime: 60,
                difficulty: 'medium',
                ingredients: ['五花肉', '冰糖', '生抽', '老抽', '料酒'],
                steps: [
                    '五花肉切块焯水',
                    '炒糖色至焦糖色',
                    '下肉块炒匀',
                    '加调料和水炖煮',
                    '大火收汁即可'
                ],
                nutrition: { calories: 450, protein: 20, carbs: 12, fat: 35 } as Nutrition,
                tags: ['香甜', '下饭', '传统']
            } as Recipe,
            {
                id: '34',
                name: '臭鳜鱼',
                cuisineType: CuisineType.ANHUI,
                description: '闻起来臭，吃起来香',
                image: '🐟',
                cookingTime: 40,
                difficulty: 'medium',
                ingredients: ['鳜鱼', '生抽', '老抽', '糖', '料酒', '蒜', '姜'],
                steps: [
                    '鳜鱼腌制发酵',
                    '洗净切块',
                    '热锅煎至两面金黄',
                    '加调料焖煮',
                    '收汁撒葱花'
                ],
                nutrition: { calories: 280, protein: 32, carbs: 8, fat: 14 } as Nutrition,
                tags: ['特色', '鲜香', '传统']
            } as Recipe,
            {
                id: '35',
                name: '毛豆腐',
                cuisineType: CuisineType.ANHUI,
                description: '外焦内嫩，鲜美可口',
                image: '🧈',
                cookingTime: 20,
                difficulty: 'easy',
                ingredients: ['毛豆腐', '生抽', '辣椒酱', '蒜泥', '香菜'],
                steps: [
                    '毛豆腐洗净沥干',
                    '平底锅煎至两面金黄',
                    '调制蘸料',
                    '装盘配蘸料',
                    '撒香菜即可'
                ],
                nutrition: { calories: 220, protein: 15, carbs: 8, fat: 16 } as Nutrition,
                tags: ['特色', '小吃', '传统']
            } as Recipe
        ];
        // 批量新增：用户提供的家常菜、健康趋势、全球风味、特殊场景菜谱
        const newRecipes: Recipe[] = [
            // 快手硬菜（偏粤菜）
            {
                id: '100',
                name: '南乳五花肉',
                cuisineType: CuisineType.CANTONESE,
                description: '色泽红亮、肥而不腻，配米饭一绝',
                image: '🥓',
                cookingTime: 60,
                difficulty: 'medium',
                ingredients: ['五花肉', '南乳', '冰糖', '料酒', '生抽'],
                steps: ['五花肉焯水切块', '炒糖色上色', '加入南乳与调料焖煮40分钟'],
                nutrition: { calories: 520, protein: 20, carbs: 18, fat: 36 } as Nutrition,
                tags: ['硬菜', '家常', '粤菜']
            } as Recipe,
            {
                id: '101',
                name: '南瓜蒸排骨',
                cuisineType: CuisineType.CANTONESE,
                description: '清甜融合豆豉香，蒸制原汁原味',
                image: '🍖',
                cookingTime: 35,
                difficulty: 'easy',
                ingredients: ['排骨', '南瓜', '豆豉', '葱姜', '盐'],
                steps: ['排骨腌制10分钟', '南瓜片垫底', '上锅大火蒸25分钟'],
                nutrition: { calories: 380, protein: 24, carbs: 22, fat: 18 } as Nutrition,
                tags: ['蒸菜', '家常', '清甜']
            } as Recipe,
            {
                id: '102',
                name: '番茄牛腩',
                cuisineType: CuisineType.CANTONESE,
                description: '牛腩软烂、汤汁酸甜，泡饭超满足',
                image: '🥩',
                cookingTime: 90,
                difficulty: 'medium',
                ingredients: ['牛腩', '番茄', '洋葱', '番茄酱', '盐'],
                steps: ['牛腩焯水', '炒香番茄与洋葱', '加水炖煮1.5小时至软烂'],
                nutrition: { calories: 420, protein: 28, carbs: 20, fat: 22 } as Nutrition,
                tags: ['炖菜', '家常', '番茄']
            } as Recipe,
            // 清爽汤品（汤品）
            {
                id: '103',
                name: '口蘑丝瓜牛肉汤',
                cuisineType: CuisineType.SOUP,
                description: '奶白清淡、暖胃鲜美',
                image: '🍲',
                cookingTime: 25,
                difficulty: 'easy',
                ingredients: ['口蘑', '丝瓜', '牛肉片', '姜', '盐'],
                steps: ['口蘑煎出香味', '下牛肉片滑散', '加丝瓜煮至奶白汤色'],
                nutrition: { calories: 220, protein: 16, carbs: 10, fat: 10 } as Nutrition,
                tags: ['汤品', '清淡', '暖胃']
            } as Recipe,
            {
                id: '104',
                name: '蛤蜊酿虾滑',
                cuisineType: CuisineType.SOUP,
                description: '蒸制后淋勾芡酱汁，创意家宴菜',
                image: '🦪',
                cookingTime: 30,
                difficulty: 'medium',
                ingredients: ['蛤蜊', '虾滑', '葱姜', '淀粉', '高汤'],
                steps: ['蛤蜊开口取壳肉', '填入虾滑蒸8分钟', '勾芡淋汁出锅'],
                nutrition: { calories: 240, protein: 20, carbs: 8, fat: 12 } as Nutrition,
                tags: ['海鲜', '蒸菜', '汤汁']
            } as Recipe,
            // 下酒小菜（零食/小食）
            {
                id: '105',
                name: '酸辣炒豆芽',
                cuisineType: CuisineType.SNACKS,
                description: '脆嫩解腻，5分钟快炒',
                image: '🌱',
                cookingTime: 5,
                difficulty: 'easy',
                ingredients: ['豆芽', '米醋', '辣椒', '蒜', '盐'],
                steps: ['大火热锅', '下豆芽猛炒调味', '出锅脆嫩爽口'],
                nutrition: { calories: 80, protein: 3, carbs: 8, fat: 3 } as Nutrition,
                tags: ['下酒', '快手', '酸辣']
            } as Recipe,
            {
                id: '106',
                name: '凉拌木耳',
                cuisineType: CuisineType.SNACKS,
                description: '低卡又爽口，清爽开胃',
                image: '🍄',
                cookingTime: 10,
                difficulty: 'easy',
                ingredients: ['木耳', '胡萝卜', '蒜末', '辣椒油', '生抽', '醋'],
                steps: ['木耳与胡萝卜焯水', '调拌汁拌匀', '冷藏入味'],
                nutrition: { calories: 90, protein: 2, carbs: 12, fat: 3 } as Nutrition,
                tags: ['凉拌', '低卡', '开胃']
            } as Recipe,
            // 低脂低卡网红餐（清淡）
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
            // 懒人快手食谱
            {
                id: '110',
                name: '奶香麻辣烫',
                cuisineType: CuisineType.SOUP,
                description: '牛奶与火锅底料融合，分层煮料',
                image: '🍜',
                cookingTime: 20,
                difficulty: 'easy',
                ingredients: ['牛奶', '火锅底料', '蔬菜拼盘', '丸子拼盘'],
                steps: ['牛奶与底料入锅', '耐煮食材先下', '速熟食材后下'],
                nutrition: { calories: 380, protein: 18, carbs: 30, fat: 18 } as Nutrition,
                tags: ['麻辣', '快手', '创意']
            } as Recipe,
            {
                id: '111',
                name: '银耳玫瑰苹果冻',
                cuisineType: CuisineType.SNACKS,
                description: '免烤甜品，冷藏Q弹',
                image: '🍮',
                cookingTime: 180,
                difficulty: 'easy',
                ingredients: ['银耳', '苹果', '玫瑰', '冰糖', '吉利丁'],
                steps: ['煮银耳胶质', '加入苹果与玫瑰', '加凝固剂冷藏成冻'],
                nutrition: { calories: 160, protein: 2, carbs: 38, fat: 0 } as Nutrition,
                tags: ['甜品', '免烤', '清甜']
            } as Recipe,
            // 全球风味（INTERNATIONAL）
            {
                id: '112',
                name: '墨西哥鸡肉卷',
                cuisineType: CuisineType.INTERNATIONAL,
                description: '全麦饼包烤鸡、牛油果与莎莎酱',
                image: '🌮',
                cookingTime: 20,
                difficulty: 'easy',
                ingredients: ['全麦饼', '鸡胸肉', '牛油果', '莎莎酱', '生菜'],
                steps: ['煎烤鸡胸切片', '卷入配料淋莎莎'],
                nutrition: { calories: 360, protein: 28, carbs: 32, fat: 12 } as Nutrition,
                tags: ['低脂', '墨西哥', '卷饼']
            } as Recipe,
            {
                id: '113',
                name: '日式照烧鸡排饭',
                cuisineType: CuisineType.INTERNATIONAL,
                description: '鸡腿煎至金黄，浇照烧汁配米饭',
                image: '🍱',
                cookingTime: 30,
                difficulty: 'easy',
                ingredients: ['鸡腿肉', '照烧汁', '米饭', '味增汤', '渍物'],
                steps: ['煎鸡腿出油', '收照烧汁', '配米饭与汤品'],
                nutrition: { calories: 520, protein: 28, carbs: 62, fat: 16 } as Nutrition,
                tags: ['日式', '照烧', '套餐']
            } as Recipe,
            {
                id: '114',
                name: '意大利肉酱面',
                cuisineType: CuisineType.INTERNATIONAL,
                description: '牛肉末与番茄熬煮，配全麦意面',
                image: '🍝',
                cookingTime: 60,
                difficulty: 'medium',
                ingredients: ['牛肉末', '番茄', '洋葱', '大蒜', '全麦意面'],
                steps: ['炒香牛肉与洋葱', '加入番茄慢熬', '拌熟面出锅'],
                nutrition: { calories: 480, protein: 26, carbs: 68, fat: 12 } as Nutrition,
                tags: ['意式', '面食', '番茄']
            } as Recipe,
            {
                id: '115',
                name: '肯尼亚木薯粥（Uji wa Muhogo）',
                cuisineType: CuisineType.INTERNATIONAL,
                description: '木薯与牛奶熬煮，早餐补能',
                image: '🥣',
                cookingTime: 25,
                difficulty: 'easy',
                ingredients: ['木薯粉', '牛奶', '糖', '水'],
                steps: ['木薯粉入锅搅匀', '加牛奶与水煮至粥稠'],
                nutrition: { calories: 260, protein: 8, carbs: 48, fat: 6 } as Nutrition,
                tags: ['早餐', '非洲', '粥品']
            } as Recipe,
            {
                id: '116',
                name: '尼泊尔克瓦提汤（Kwati）',
                cuisineType: CuisineType.INTERNATIONAL,
                description: '久姆拉豆混合而成的传统节庆汤',
                image: '🥣',
                cookingTime: 60,
                difficulty: 'medium',
                ingredients: ['混合豆类', '洋葱', '香料', '盐'],
                steps: ['豆类浸泡煮软', '加入香料熬煮入味'],
                nutrition: { calories: 320, protein: 18, carbs: 52, fat: 6 } as Nutrition,
                tags: ['节庆', '尼泊尔', '豆汤']
            } as Recipe,
            // 特殊人群与场景（清淡/健康）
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
        this.recipes.push(...newRecipes);
        // 本地兜底：补充部分零食/饮品，确保首页模块可展示
        const fallbackSnacks: Recipe[] = [
            {
                id: '9001',
                name: '香脆薯条',
                cuisineType: CuisineType.SNACKS,
                description: '外酥里嫩，简单快手小吃',
                image: '🍟',
                cookingTime: 15,
                difficulty: 'easy',
                ingredients: ['土豆', '油', '盐'],
                steps: [],
                nutrition: { calories: 220, protein: 4, carbs: 30, fat: 10 } as Nutrition,
                tags: ['零食', '快手']
            } as Recipe,
            {
                id: '9002',
                name: '香煎年糕',
                cuisineType: CuisineType.SNACKS,
                description: '外焦内糯，甜咸皆可',
                image: '🍘',
                cookingTime: 10,
                difficulty: 'easy',
                ingredients: ['年糕', '油', '酱油'],
                steps: [],
                nutrition: { calories: 180, protein: 3, carbs: 32, fat: 4 } as Nutrition,
                tags: ['小吃', '家常']
            } as Recipe,
            {
                id: '9003',
                name: '鸡米花',
                cuisineType: CuisineType.SNACKS,
                description: '嫩滑多汁，佐餐小食',
                image: '🍗',
                cookingTime: 20,
                difficulty: 'easy',
                ingredients: ['鸡胸肉', '淀粉', '鸡蛋', '盐'],
                steps: [],
                nutrition: { calories: 260, protein: 20, carbs: 14, fat: 12 } as Nutrition,
                tags: ['零食', '炸物']
            } as Recipe
        ];
        const fallbackDrinks: Recipe[] = [
            {
                id: '9101',
                name: '原味奶茶',
                cuisineType: CuisineType.DRINKS,
                description: '香浓顺滑，经典口味',
                image: '🧋',
                cookingTime: 8,
                difficulty: 'easy',
                ingredients: ['红茶', '牛奶', '糖'],
                steps: [],
                nutrition: { calories: 180, protein: 6, carbs: 20, fat: 6 } as Nutrition,
                tags: ['饮品', '奶茶']
            } as Recipe,
            {
                id: '9102',
                name: '珍珠奶茶',
                cuisineType: CuisineType.DRINKS,
                description: 'Q弹珍珠，口感丰富',
                image: '🥤',
                cookingTime: 15,
                difficulty: 'medium',
                ingredients: ['红茶', '牛奶', '珍珠', '糖'],
                steps: [],
                nutrition: { calories: 220, protein: 6, carbs: 35, fat: 5 } as Nutrition,
                tags: ['饮品', '奶茶']
            } as Recipe,
            {
                id: '9103',
                name: '蜜桃气泡水',
                cuisineType: CuisineType.DRINKS,
                description: '清爽果味，低负担',
                image: '🍑',
                cookingTime: 5,
                difficulty: 'easy',
                ingredients: ['气泡水', '蜜桃', '冰块'],
                steps: [],
                nutrition: { calories: 60, protein: 0, carbs: 15, fat: 0 } as Nutrition,
                tags: ['饮品', '清爽']
            } as Recipe
        ];
        const existingNameSet = new Set(this.recipes.map(r => r.name));
        for (const r of [...fallbackSnacks, ...fallbackDrinks]) {
            if (!existingNameSet.has(r.name)) {
                this.recipes.push(r);
            }
        }
    }
    /**
     * 额外加载外部菜谱（零食/奶茶）
     * 仅加载一次，避免重复
     */
    async loadExternalRecipes(): Promise<void> {
        if (this.externalLoaded) {
            return;
        }
        try {
            const snacks = await this.externalImporter.fetchSnacksFromMeishichina(12);
            // 抓取饮品/奶茶的多个子频道（若存在），使用配置文件的 DRINK_CHANNELS
            const drinksFromChannels = await this.externalImporter.fetchDrinksFromChannels(DRINK_CHANNELS, 12);
            const drinks = drinksFromChannels.length > 0
                ? drinksFromChannels
                : await this.externalImporter.fetchDrinksFromMeishichina(12);
            // 去重：按名称去重，避免重复添加
            const externalExistingNameSet = new Set(this.recipes.map(r => r.name));
            for (const r of [...snacks, ...drinks]) {
                if (!externalExistingNameSet.has(r.name)) {
                    this.recipes.push(r);
                }
            }
            this.externalLoaded = true;
        }
        catch (e) {
            console.error('loadExternalRecipes failed:', e);
        }
    }
    addFavorite(id: string): void {
        if (!id) {
            return;
        }
        CuisineDataService.favorites.add(String(id));
    }
    removeFavorite(id: string): void {
        if (!id) {
            return;
        }
        CuisineDataService.favorites.delete(String(id));
    }
    isFavorite(id: string): boolean {
        if (!id) {
            return false;
        }
        return CuisineDataService.favorites.has(String(id));
    }
    toggleFavorite(id: string): boolean {
        if (this.isFavorite(id)) {
            this.removeFavorite(id);
            return false;
        }
        this.addFavorite(id);
        return true;
    }
    getFavorites(): Recipe[] {
        this.ensureInitialized();
        const ids = CuisineDataService.favorites;
        const list: Recipe[] = [];
        for (const r of this.recipes) {
            if (ids.has(r.id)) {
                list.push(r);
            }
        }
        return list;
    }
    /**
     * 获取所有菜系
     */
    async getAllCuisines(): Promise<Cuisine[]> {
        this.ensureInitialized();
        return Promise.resolve(this.cuisines);
    }
    /**
     * 根据类型获取菜系
     */
    async getCuisineByType(type: CuisineType): Promise<Cuisine | null> {
        this.ensureInitialized();
        const cuisine = this.cuisines.find(c => c.type === type);
        return Promise.resolve(cuisine || null);
    }
    /**
     * 获取所有菜谱
     */
    async getAllRecipes(): Promise<Recipe[]> {
        this.ensureInitialized();
        return Promise.resolve(this.recipes);
    }
    /**
     * 根据菜系类型获取菜谱
     */
    async getRecipesByCuisineType(cuisineType: CuisineType): Promise<Recipe[]> {
        this.ensureInitialized();
        const recipes = this.recipes.filter(r => r.cuisineType === cuisineType);
        return Promise.resolve(recipes);
    }
    /**
     * 根据ID获取菜谱
     */
    async getRecipeById(id: string): Promise<Recipe | null> {
        this.ensureInitialized();
        const recipe = this.recipes.find(r => r.id === id);
        return Promise.resolve(recipe || null);
    }
    /**
     * 搜索菜谱
     */
    async searchRecipes(keyword: string): Promise<Recipe[]> {
        this.ensureInitialized();
        const lowerKeyword = keyword.toLowerCase();
        const results = this.recipes.filter(recipe => recipe.name.toLowerCase().includes(lowerKeyword) ||
            recipe.description.toLowerCase().includes(lowerKeyword) ||
            recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(lowerKeyword)) ||
            recipe.tags.some(tag => tag.toLowerCase().includes(lowerKeyword)));
        return Promise.resolve(results);
    }
}
