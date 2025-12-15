if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Index_Params {
    recommendedCuisines?: Cuisine[];
    recommendedRecipes?: Recipe[];
    snackDrinkRecipes?: Recipe[];
    healthPairings?: Recipe[];
    activeTab?: string;
    cuisineTypeOptions?: CuisineType[];
    ingredientOptions?: string[];
    sceneOptions?: string[];
    snackDrinkSectionSize?: number;
    browseRecipes?: Recipe[];
    currentTime?: string;
    recommendationReason?: string;
    isLoading?: boolean;
    currentHour?: number;
    favoriteRecipes?: Recipe[];
    timeIntervalId?: number;
    horizontalScroller?: Scroller;
    dataService?: CuisineDataService;
    timeService?: TimeRecommendationService;
}
import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Cuisine, Recipe } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import { CuisineDataService } from "@normalized:N&&&entry/src/main/ets/service/CuisineDataService&";
import { TimeRecommendationService } from "@normalized:N&&&entry/src/main/ets/service/TimeRecommendationService&";
import { CuisineIcon } from "@normalized:N&&&entry/src/main/ets/components/CuisineIcon&";
import { EnhancedRecipeCard } from "@normalized:N&&&entry/src/main/ets/components/RecipeCard&";
import router from "@ohos:router";
interface CuisineIntro {
    feature: string;
    signature: string;
}
interface FavoriteItem {
    title: string;
    subtitle: string;
}
class Index extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__recommendedCuisines = new ObservedPropertyObjectPU([], this, "recommendedCuisines");
        this.__recommendedRecipes = new ObservedPropertyObjectPU([], this, "recommendedRecipes");
        this.__snackDrinkRecipes = new ObservedPropertyObjectPU([], this, "snackDrinkRecipes");
        this.__healthPairings = new ObservedPropertyObjectPU([], this, "healthPairings");
        this.__activeTab = new ObservedPropertySimplePU('home', this, "activeTab");
        this.cuisineTypeOptions = [
            CuisineType.SICHUAN,
            CuisineType.CANTONESE,
            CuisineType.HUNAN,
            CuisineType.SHANDONG,
            CuisineType.JIANGSU,
            CuisineType.ZHEJIANG
        ];
        this.ingredientOptions = ['猪肉', '鸡肉', '牛肉', '鱼', '蔬菜', '鸡蛋'];
        this.sceneOptions = ['家常菜', '快手菜', '下饭菜', '早餐', '午餐', '晚餐'];
        this.snackDrinkSectionSize = 8;
        this.__browseRecipes = new ObservedPropertyObjectPU([], this, "browseRecipes");
        this.__currentTime = new ObservedPropertySimplePU('', this, "currentTime");
        this.__recommendationReason = new ObservedPropertySimplePU('', this, "recommendationReason");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__currentHour = new ObservedPropertySimplePU(new Date().getHours(), this, "currentHour");
        this.__favoriteRecipes = new ObservedPropertyObjectPU([], this, "favoriteRecipes");
        this.timeIntervalId = undefined;
        this.horizontalScroller = new Scroller();
        this.dataService = new CuisineDataService();
        this.timeService = TimeRecommendationService.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Index_Params) {
        if (params.recommendedCuisines !== undefined) {
            this.recommendedCuisines = params.recommendedCuisines;
        }
        if (params.recommendedRecipes !== undefined) {
            this.recommendedRecipes = params.recommendedRecipes;
        }
        if (params.snackDrinkRecipes !== undefined) {
            this.snackDrinkRecipes = params.snackDrinkRecipes;
        }
        if (params.healthPairings !== undefined) {
            this.healthPairings = params.healthPairings;
        }
        if (params.activeTab !== undefined) {
            this.activeTab = params.activeTab;
        }
        if (params.cuisineTypeOptions !== undefined) {
            this.cuisineTypeOptions = params.cuisineTypeOptions;
        }
        if (params.ingredientOptions !== undefined) {
            this.ingredientOptions = params.ingredientOptions;
        }
        if (params.sceneOptions !== undefined) {
            this.sceneOptions = params.sceneOptions;
        }
        if (params.snackDrinkSectionSize !== undefined) {
            this.snackDrinkSectionSize = params.snackDrinkSectionSize;
        }
        if (params.browseRecipes !== undefined) {
            this.browseRecipes = params.browseRecipes;
        }
        if (params.currentTime !== undefined) {
            this.currentTime = params.currentTime;
        }
        if (params.recommendationReason !== undefined) {
            this.recommendationReason = params.recommendationReason;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.currentHour !== undefined) {
            this.currentHour = params.currentHour;
        }
        if (params.favoriteRecipes !== undefined) {
            this.favoriteRecipes = params.favoriteRecipes;
        }
        if (params.timeIntervalId !== undefined) {
            this.timeIntervalId = params.timeIntervalId;
        }
        if (params.horizontalScroller !== undefined) {
            this.horizontalScroller = params.horizontalScroller;
        }
        if (params.dataService !== undefined) {
            this.dataService = params.dataService;
        }
        if (params.timeService !== undefined) {
            this.timeService = params.timeService;
        }
    }
    updateStateVars(params: Index_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__recommendedCuisines.purgeDependencyOnElmtId(rmElmtId);
        this.__recommendedRecipes.purgeDependencyOnElmtId(rmElmtId);
        this.__snackDrinkRecipes.purgeDependencyOnElmtId(rmElmtId);
        this.__healthPairings.purgeDependencyOnElmtId(rmElmtId);
        this.__activeTab.purgeDependencyOnElmtId(rmElmtId);
        this.__browseRecipes.purgeDependencyOnElmtId(rmElmtId);
        this.__currentTime.purgeDependencyOnElmtId(rmElmtId);
        this.__recommendationReason.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__currentHour.purgeDependencyOnElmtId(rmElmtId);
        this.__favoriteRecipes.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__recommendedCuisines.aboutToBeDeleted();
        this.__recommendedRecipes.aboutToBeDeleted();
        this.__snackDrinkRecipes.aboutToBeDeleted();
        this.__healthPairings.aboutToBeDeleted();
        this.__activeTab.aboutToBeDeleted();
        this.__browseRecipes.aboutToBeDeleted();
        this.__currentTime.aboutToBeDeleted();
        this.__recommendationReason.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__currentHour.aboutToBeDeleted();
        this.__favoriteRecipes.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __recommendedCuisines: ObservedPropertyObjectPU<Cuisine[]>;
    get recommendedCuisines() {
        return this.__recommendedCuisines.get();
    }
    set recommendedCuisines(newValue: Cuisine[]) {
        this.__recommendedCuisines.set(newValue);
    }
    private __recommendedRecipes: ObservedPropertyObjectPU<Recipe[]>;
    get recommendedRecipes() {
        return this.__recommendedRecipes.get();
    }
    set recommendedRecipes(newValue: Recipe[]) {
        this.__recommendedRecipes.set(newValue);
    }
    private __snackDrinkRecipes: ObservedPropertyObjectPU<Recipe[]>;
    get snackDrinkRecipes() {
        return this.__snackDrinkRecipes.get();
    }
    set snackDrinkRecipes(newValue: Recipe[]) {
        this.__snackDrinkRecipes.set(newValue);
    }
    private __healthPairings: ObservedPropertyObjectPU<Recipe[]>;
    get healthPairings() {
        return this.__healthPairings.get();
    }
    set healthPairings(newValue: Recipe[]) {
        this.__healthPairings.set(newValue);
    }
    private __activeTab: ObservedPropertySimplePU<string>;
    get activeTab() {
        return this.__activeTab.get();
    }
    set activeTab(newValue: string) {
        this.__activeTab.set(newValue);
    }
    private cuisineTypeOptions: CuisineType[];
    private ingredientOptions: string[];
    private sceneOptions: string[];
    // 小吃饮品专区显示数量（可调整）
    private snackDrinkSectionSize: number;
    private __browseRecipes: ObservedPropertyObjectPU<Recipe[]>;
    get browseRecipes() {
        return this.__browseRecipes.get();
    }
    set browseRecipes(newValue: Recipe[]) {
        this.__browseRecipes.set(newValue);
    }
    private __currentTime: ObservedPropertySimplePU<string>;
    get currentTime() {
        return this.__currentTime.get();
    }
    set currentTime(newValue: string) {
        this.__currentTime.set(newValue);
    }
    private __recommendationReason: ObservedPropertySimplePU<string>;
    get recommendationReason() {
        return this.__recommendationReason.get();
    }
    set recommendationReason(newValue: string) {
        this.__recommendationReason.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private __currentHour: ObservedPropertySimplePU<number>;
    get currentHour() {
        return this.__currentHour.get();
    }
    set currentHour(newValue: number) {
        this.__currentHour.set(newValue);
    }
    private __favoriteRecipes: ObservedPropertyObjectPU<Recipe[]>;
    get favoriteRecipes() {
        return this.__favoriteRecipes.get();
    }
    set favoriteRecipes(newValue: Recipe[]) {
        this.__favoriteRecipes.set(newValue);
    }
    private timeIntervalId?: number;
    // 水平滚动用 Scroller
    private horizontalScroller: Scroller;
    private dataService: CuisineDataService;
    private timeService: TimeRecommendationService;
    aboutToAppear(): void {
        const params = router.getParams() as Record<string, any>;
        if (params && params.tab) {
            const t = String(params.tab);
            this.activeTab = (t === 'home' || t === 'category' || t === 'favorites' || t === 'recipes') ? t : 'home';
        }
        else {
            if (!(this.activeTab === 'home' || this.activeTab === 'category' || this.activeTab === 'favorites' || this.activeTab === 'recipes')) {
                this.activeTab = 'home';
            }
        }
        this.refreshFavorites();
        this.loadRecommendations();
        this.updateTime();
        // 每分钟更新一次时间（记录并在页面隐藏时清理定时器）
        this.timeIntervalId = setInterval(() => {
            this.updateTime();
        }, 60000);
    }
    aboutToDisappear(): void {
        if (this.timeIntervalId) {
            clearInterval(this.timeIntervalId);
            this.timeIntervalId = undefined;
        }
    }
    private async loadRecommendations() {
        try {
            // 先加载外部菜谱（一次性），确保推荐包含零食/奶茶
            await this.dataService.loadExternalRecipes();
            const recommendedCuisines = await this.timeService.getRecommendedCuisines();
            this.recommendedCuisines = recommendedCuisines;
            // 获取推荐菜品
            const allRecipes: Recipe[] = [];
            for (const cuisine of recommendedCuisines) {
                const recipes = await this.dataService.getRecipesByCuisineType(cuisine.type);
                allRecipes.push(...recipes);
            }
            // 随机选择3-4个菜品作为推荐（Fisher-Yates 洗牌）
            const shuffled = this.shuffle(allRecipes);
            this.recommendedRecipes = shuffled.slice(0, Math.min(4, shuffled.length));
            // 小吃/饮品推荐（从全库筛选后随机挑选）
            const snacks = await this.dataService.getRecipesByCuisineType(CuisineType.SNACKS);
            const drinks = await this.dataService.getRecipesByCuisineType(CuisineType.DRINKS);
            const snackDrinkPool = [...snacks, ...drinks];
            const snackDrinkShuffled = this.shuffle(snackDrinkPool);
            this.snackDrinkRecipes = snackDrinkShuffled.slice(0, Math.min(this.snackDrinkSectionSize, snackDrinkShuffled.length));
            const lightRecipes = await this.dataService.getRecipesByCuisineType(CuisineType.LIGHT);
            const lightShuffled = this.shuffle(lightRecipes);
            this.healthPairings = lightShuffled.slice(0, Math.min(2, lightShuffled.length));
            this.recommendationReason = this.timeService.getRecommendationReason();
        }
        catch (error) {
            console.error('Failed to load recommendations:', error);
        }
        finally {
            this.isLoading = false;
        }
    }
    private refreshFavorites(): void {
        try {
            this.favoriteRecipes = this.dataService.getFavorites();
        }
        catch { }
    }
    private getFavoriteSubtitle(r: Recipe): string {
        const cuisine = this.getCuisineLabel(r.cuisineType);
        const ing = (r.ingredients || []).slice(0, 3).join(', ');
        return `${cuisine} / ${ing}`;
    }
    private async loadRandomRecommendations() {
        try {
            this.isLoading = true;
            // 获取所有菜系
            const allCuisines = await this.dataService.getAllCuisines();
            // 随机选择2-3个菜系（Fisher-Yates 洗牌）
            const shuffledCuisines = this.shuffle(allCuisines);
            const randomCuisines = shuffledCuisines.slice(0, Math.min(3, shuffledCuisines.length));
            this.recommendedCuisines = randomCuisines;
            // 获取所有菜品
            const allRecipes: Recipe[] = [];
            for (const cuisine of allCuisines) {
                const recipes = await this.dataService.getRecipesByCuisineType(cuisine.type);
                allRecipes.push(...recipes);
            }
            // 随机选择4-6个菜品作为推荐（Fisher-Yates 洗牌）
            const shuffledRecipes = this.shuffle(allRecipes);
            this.recommendedRecipes = shuffledRecipes.slice(0, Math.min(6, shuffledRecipes.length));
            this.recommendationReason = '为您随机推荐美味菜品，每次都有新发现！';
        }
        catch (error) {
            console.error('Failed to load random recommendations:', error);
        }
        finally {
            this.isLoading = false;
        }
    }
    private shuffle<T>(arr: T[]): T[] {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = a[i];
            a[i] = a[j];
            a[j] = tmp;
        }
        return a;
    }
    private updateTime(): void {
        const now = new Date();
        this.currentHour = now.getHours();
        this.currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    }
    private navigateToRecipeDetail(recipe: Recipe): void {
        try {
            router.pushUrl({
                url: 'pages/RecipeDetail',
                params: {
                    recipe: recipe
                }
            });
        }
        catch { }
    }
    private navigateToRecipeList(cuisine: Cuisine): void {
        try {
            router.pushUrl({
                url: 'pages/RecipeList',
                params: {
                    cuisine: cuisine
                }
            });
        }
        catch { }
    }
    private navigateToAllCuisines(): void {
        try {
            router.pushUrl({
                url: 'pages/AllCuisines'
            });
        }
        catch { }
    }
    private navigateToSearch(): void {
        try {
            router.pushUrl({
                url: 'pages/Search'
            });
        }
        catch { }
    }
    private navigateToFavorites(): void {
        try {
            router.pushUrl({
                url: 'pages/Favorites'
            });
        }
        catch { }
    }
    private getCuisineLabel(ct: CuisineType): string {
        switch (ct) {
            case CuisineType.SICHUAN: return '川菜';
            case CuisineType.CANTONESE: return '粤菜';
            case CuisineType.HUNAN: return '湘菜';
            case CuisineType.SHANDONG: return '鲁菜';
            case CuisineType.JIANGSU: return '苏菜';
            case CuisineType.ZHEJIANG: return '浙菜';
            default: return '其他';
        }
    }
    private async handleCuisineTap(ct: CuisineType) {
        try {
            const recipes = await this.dataService.getRecipesByCuisineType(ct);
            this.browseRecipes = recipes;
            this.activeTab = 'recipes';
        }
        catch { }
    }
    private navigateToSearchWithQuery(q: string) {
        const keyword = String(q || '').toLowerCase();
        this.dataService.getAllRecipes().then(all => {
            this.browseRecipes = all.filter(r => (r.name || '').toLowerCase().includes(keyword) ||
                (r.description || '').toLowerCase().includes(keyword) ||
                (r.ingredients || []).some(i => i.toLowerCase().includes(keyword)) ||
                (r.tags || []).some(t => t.toLowerCase().includes(keyword)));
            this.activeTab = 'recipes';
        });
    }
    private getGridRecipes(): Recipe[] {
        const base = this.browseRecipes.length > 0
            ? this.browseRecipes
            : this.recommendedRecipes.concat(this.snackDrinkRecipes);
        return base.slice(0, 12);
    }
    private getGreeting(): string {
        if (this.currentHour < 6)
            return '夜深了';
        if (this.currentHour < 9)
            return '早上好';
        if (this.currentHour < 12)
            return '上午好';
        if (this.currentHour < 14)
            return '中午好';
        if (this.currentHour < 18)
            return '下午好';
        if (this.currentHour < 22)
            return '晚上好';
        return '夜深了';
    }
    private getPeriodLabel(): string {
        const h = this.currentHour;
        if (h >= 5 && h < 9)
            return '清晨';
        if (h >= 9 && h < 12)
            return '上午';
        if (h >= 12 && h < 14)
            return '中午';
        if (h >= 14 && h < 18)
            return '下午';
        if (h >= 18 && h < 22)
            return '傍晚';
        return '夜间';
    }
    private getPeriodPhrase(): string {
        const h = this.currentHour;
        if (h >= 5 && h < 9)
            return '一日之计在于晨，用一碗热粥温暖你的胃吧。';
        if (h >= 9 && h < 12)
            return '精神饱满迎接一天，从清爽小食开始。';
        if (h >= 12 && h < 14)
            return '午间小憩后，来一顿营养均衡的正餐。';
        if (h >= 14 && h < 18)
            return '下午茶时光，轻负担更惬意。';
        if (h >= 18 && h < 22)
            return '晚餐时间，丰盛与温暖同在。';
        return '夜色温柔，清淡易消化更舒服。';
    }
    private isUrl(src: string | undefined): boolean {
        const s = String(src || '');
        return s.startsWith('http://') || s.startsWith('https://');
    }
    private getDifficultyText(diff: string | undefined): string {
        switch ((diff || '').toLowerCase()) {
            case 'easy': return '简单';
            case 'medium': return '中等';
            case 'hard': return '较难';
            default: return '适中';
        }
    }
    // 顶部日期字符串（示例：4月18日，星期四）
    private getDateString(): string {
        const now = new Date();
        const month = now.getMonth() + 1;
        const day = now.getDate();
        const weekday = getWeekdayName(now.getDay());
        return `${month}月${day}日，${weekday}`;
    }
    RecipeCard(recipe: Recipe, index: number, parent = null) {
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new EnhancedRecipeCard(this, {
                        recipe: recipe,
                        index: index,
                        onTap: () => {
                            this.navigateToRecipeDetail(recipe);
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 316, col: 5 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            recipe: recipe,
                            index: index,
                            onTap: () => {
                                this.navigateToRecipeDetail(recipe);
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        recipe: recipe,
                        index: index
                    });
                }
            }, { name: "EnhancedRecipeCard" });
        }
    }
    CuisineCard(cuisine: Cuisine, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(327:5)", "entry");
            Column.width('100%');
            Column.padding(16);
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius(16);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.shadow({
                radius: 12,
                color: '#15000000',
                offsetX: 0,
                offsetY: 4
            });
            Column.onClick((): void => {
                this.navigateToRecipeList(cuisine);
            });
            Gesture.create(GesturePriority.Low);
            TapGesture.create();
            TapGesture.onAction((): void => {
                // 添加点击反馈动画
                Context.animateTo({
                    duration: 150,
                    curve: Curve.Sharp
                }, () => {
                    // 可以添加缩放效果
                });
            });
            TapGesture.pop();
            Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            __Common__.create();
            Context.animation({
                duration: 300,
                delay: index * 100,
                curve: Curve.EaseOut
            });
            __Common__.margin({ bottom: 12 });
            Context.animation(null);
        }, __Common__);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new 
                    // 使用新的CuisineIcon组件
                    CuisineIcon(this, {
                        cuisineType: cuisine.type,
                        iconSize: 64
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 329, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            cuisineType: cuisine.type,
                            iconSize: 64
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        cuisineType: cuisine.type,
                        iconSize: 64
                    });
                }
            }, { name: "CuisineIcon" });
        }
        __Common__.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(cuisine.name);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(340:7)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#333333');
            Text.margin({ bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getCuisineBrief(cuisine));
            Text.debugLine("entry/src/main/ets/pages/Index.ets(346:7)", "entry");
            Text.fontSize(12);
            Text.fontColor('#666666');
            Text.textAlign(TextAlign.Center);
            Text.maxLines(3);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.lineHeight(16);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 特色与代表菜简介，填充原留白区域
            Flex.create({ wrap: FlexWrap.Wrap });
            Flex.debugLine("entry/src/main/ets/pages/Index.ets(355:7)", "entry");
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 特色
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(357:9)", "entry");
            // 特色
            Row.padding({ left: 8, right: 8, top: 4, bottom: 4 });
            // 特色
            Row.backgroundColor('#E3F2FD');
            // 特色
            Row.borderRadius(12);
            // 特色
            Row.margin({ right: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('特色');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(358:11)", "entry");
            Text.fontSize(11);
            Text.fontColor('#2196F3');
            Text.margin({ right: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getCuisineIntro(cuisine).feature);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(363:11)", "entry");
            Text.fontSize(11);
            Text.fontColor('#666666');
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        // 特色
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 代表菜
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(375:9)", "entry");
            // 代表菜
            Row.padding({ left: 8, right: 8, top: 4, bottom: 4 });
            // 代表菜
            Row.backgroundColor('#FFF3E0');
            // 代表菜
            Row.borderRadius(12);
            // 代表菜
            Row.margin({ right: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('代表');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(376:11)", "entry");
            Text.fontSize(11);
            Text.fontColor('#FF9800');
            Text.margin({ right: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getCuisineIntro(cuisine).signature);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(381:11)", "entry");
            Text.fontSize(11);
            Text.fontColor('#666666');
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        // 代表菜
        Row.pop();
        // 特色与代表菜简介，填充原留白区域
        Flex.pop();
        Column.pop();
    }
    // 特色卡片（横向滑动项）支持点击
    FeatureCard(title: string, timeText: string, img: string, onTap?: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(425:5)", "entry");
            Column.onClick((): void => { if (onTap) {
                onTap();
            } });
            Column.margin({ right: 12 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(img);
            Image.debugLine("entry/src/main/ets/pages/Index.ets(426:7)", "entry");
            Image.objectFit(ImageFit.Cover);
            Image.width(160);
            Image.height(160);
            Image.borderRadius({ topLeft: 12, topRight: 12 });
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(431:7)", "entry");
            Column.padding(12);
            Column.width(160);
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius({ bottomLeft: 12, bottomRight: 12 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(432:9)", "entry");
            Text.fontWeight(FontWeight.Bold);
            Text.fontSize(14);
            Text.fontColor('#333333');
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(timeText);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(437:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#888888');
        }, Text);
        Text.pop();
        Column.pop();
        Column.pop();
    }
    SnackDrinkCard(recipe: Recipe, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(452:5)", "entry");
            Row.padding(12);
            Row.backgroundColor('#ffffff');
            Row.borderRadius(12);
            Row.shadow({ radius: 8, color: '#10000000', offsetX: 0, offsetY: 2 });
            Row.onClick(() => this.navigateToRecipeDetail(recipe));
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isUrl(recipe.image)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(recipe.image);
                        Image.debugLine("entry/src/main/ets/pages/Index.ets(454:9)", "entry");
                        Image.objectFit(ImageFit.Cover);
                        Image.width(40);
                        Image.height(40);
                        Image.borderRadius(8);
                        Image.margin({ right: 12 });
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(recipe.image || '🍪');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(461:9)", "entry");
                        Text.fontSize(24);
                        Text.width(40);
                        Text.height(40);
                        Text.textAlign(TextAlign.Center);
                        Text.backgroundColor('#F0F4FF');
                        Text.borderRadius(8);
                        Text.margin({ right: 12 });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(470:7)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(recipe.name);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(471:9)", "entry");
            Text.fontSize(14);
            Text.fontColor('#334155');
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(recipe.description);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(476:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#64748b');
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.lineHeight(18);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    HealthCard(recipe: Recipe, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(494:5)", "entry");
            Row.padding(12);
            Row.backgroundColor('#ffffff');
            Row.borderRadius(12);
            Row.shadow({ radius: 8, color: '#12000000', offsetX: 0, offsetY: 2 });
            Row.border({ width: 1, color: '#E6F0FF' });
            Row.onClick(() => this.navigateToRecipeDetail(recipe));
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(495:7)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(recipe.name);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(496:9)", "entry");
            Text.fontSize(14);
            Text.fontColor('#334155');
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(recipe.description);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(501:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#64748b');
            Text.margin({ top: 4 });
            Text.lineHeight(18);
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    // 快手晚餐列表项
    QuickDinnerItem(title: string, sub: string, rating: string, img: string, onTap?: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(522:5)", "entry");
            Row.padding(12);
            Row.backgroundColor('#FFFFFF');
            Row.borderRadius(12);
            Row.margin({ bottom: 12 });
            Row.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(img);
            Image.debugLine("entry/src/main/ets/pages/Index.ets(523:7)", "entry");
            Image.objectFit(ImageFit.Cover);
            Image.width(80);
            Image.height(80);
            Image.borderRadius(10);
            Image.margin({ right: 12 });
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(530:7)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(531:9)", "entry");
            Text.fontWeight(FontWeight.Bold);
            Text.fontSize(16);
            Text.fontColor('#333333');
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(sub);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(536:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#888888');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(542:7)", "entry");
            Row.padding({ left: 10, right: 10, top: 6, bottom: 6 });
            Row.backgroundColor('#FFF1D6');
            Row.borderRadius(20);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('⭐');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(543:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#F5A623');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(rating);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(546:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#F5A623');
        }, Text);
        Text.pop();
        Row.pop();
        Row.pop();
    }
    // 底部导航按钮（更新样式：图标+标签，统一色彩）
    BottomNavItem(icon: string, label: string, active: boolean, onTap?: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(564:5)", "entry");
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick((): void => {
                if (onTap) {
                    onTap();
                }
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(icon);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(565:7)", "entry");
            Text.fontSize(20);
            Text.fontColor(active ? '#3b82f6' : '#64748b');
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(569:7)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(active ? '#3b82f6' : '#64748b');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(573:7)", "entry");
            Row.width(18);
            Row.height(2);
            Row.backgroundColor(active ? '#3b82f6' : '#00000000');
            Row.margin({ top: 6 });
        }, Row);
        Row.pop();
        Column.pop();
    }
    BottomNavItemImage(iconResName: string, label: string, tabKey: string, onTap?: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(589:5)", "entry");
            Column.padding({ left: 10, right: 10, top: 8, bottom: 6 });
            Column.backgroundColor(this.activeTab === tabKey ? '#E8F2FF' : '#00000000');
            Column.borderRadius(12);
            Column.border({ width: this.activeTab === tabKey ? 1 : 0, color: '#3b82f6' });
            Column.width(72);
            Column.height(64);
            Column.alignItems(HorizontalAlign.Center);
            Gesture.create(GesturePriority.Low);
            TapGesture.create();
            TapGesture.onAction((): void => {
                if (onTap) {
                    onTap();
                }
            });
            TapGesture.pop();
            Gesture.pop();
            Column.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/Index.ets(590:7)", "entry");
            Stack.margin({ bottom: 4 });
            Stack.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(591:9)", "entry");
            Row.width(32);
            Row.height(32);
            Row.backgroundColor(this.activeTab === tabKey ? '#E8F2FF' : '#00000000');
            Row.borderRadius(16);
        }, Row);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": -1, "type": -1, params: ['app.media.' + iconResName], "bundleName": "com.caicai.recipe", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/Index.ets(596:9)", "entry");
            Image.objectFit(ImageFit.Contain);
            Image.width(24);
            Image.height(24);
            Image.opacity(this.activeTab === tabKey ? 1.0 : 0.65);
        }, Image);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(604:7)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(this.activeTab === tabKey ? '#3b82f6' : '#64748b');
            Text.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(609:7)", "entry");
            Row.width(24);
            Row.height(2);
            Row.backgroundColor(this.activeTab === tabKey ? '#3b82f6' : '#00000000');
            Row.margin({ top: 6 });
            Row.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Row);
        Row.pop();
        Column.pop();
    }
    TagButton(label: string, onTap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(634:5)", "entry");
            Column.width('100%');
            Column.height(64);
            Column.padding(12);
            Column.backgroundColor('#ffffff');
            Column.borderRadius(12);
            Column.border({ width: 1, color: '#333b82f6' });
            Column.shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 });
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(onTap);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(635:7)", "entry");
            Text.fontSize(14);
            Text.fontColor('#334155');
            Text.fontWeight(FontWeight.Medium);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        Column.pop();
    }
    private getCuisineBrief(cuisine: Cuisine): string {
        const text = (cuisine.description ?? '').trim();
        if (text.length > 0)
            return text;
        switch (cuisine.type) {
            case CuisineType.SICHUAN:
                return '麻辣鲜香，重油重辣，代表菜：宫保鸡丁、麻婆豆腐';
            case CuisineType.CANTONESE:
                return '清淡鲜甜，强调食材原味，代表菜：白切鸡、叉烧';
            case CuisineType.SHANDONG:
                return '咸鲜浓郁，汤汁见长，代表菜：葱烧海参、糖醋鲤鱼';
            case CuisineType.JIANGSU:
                return '清鲜平和，刀工精细，代表菜：清炖狮子头、盐水鸭';
            case CuisineType.ZHEJIANG:
                return '清淡鲜美，注重时令，代表菜：西湖醋鱼、东坡肉';
            case CuisineType.FUJIAN:
                return '清鲜微甜，汤功见长，代表菜：佛跳墙、荔枝肉';
            case CuisineType.ANHUI:
                return '火功到位，咸鲜浓香，代表菜：红烧臭鳜鱼、毛豆腐';
            default:
                return '家常风味，口味多样，适合家庭日常烹饪';
        }
    }
    private getCuisineIntro(cuisine: Cuisine): CuisineIntro {
        switch (cuisine.type) {
            case CuisineType.SICHUAN:
                return { feature: '麻辣鲜香、重油重辣', signature: '宫保鸡丁、麻婆豆腐' };
            case CuisineType.CANTONESE:
                return { feature: '清淡鲜甜、注重原味', signature: '白切鸡、叉烧' };
            case CuisineType.SHANDONG:
                return { feature: '咸鲜浓郁、汤汁见长', signature: '葱烧海参、糖醋鲤鱼' };
            case CuisineType.JIANGSU:
                return { feature: '清鲜平和、刀工精细', signature: '清炖狮子头、盐水鸭' };
            case CuisineType.ZHEJIANG:
                return { feature: '清淡鲜美、注重时令', signature: '西湖醋鱼、东坡肉' };
            case CuisineType.FUJIAN:
                return { feature: '清鲜微甜、汤功见长', signature: '佛跳墙、荔枝肉' };
            case CuisineType.ANHUI:
                return { feature: '火功到位、咸鲜浓香', signature: '红烧臭鳜鱼、毛豆腐' };
            default:
                return { feature: '家常风味、口味多样', signature: '红烧肉、青椒土豆丝' };
        }
    }
    QuickActionButton(icon: string, text: string, color: string, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(699:5)", "entry");
            Column.width(80);
            Column.height(80);
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius(16);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.shadow({
                radius: 8,
                color: '#15000000',
                offsetX: 0,
                offsetY: 3
            });
            Column.onClick(action);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 图标背景圆形
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/Index.ets(701:7)", "entry");
            // 图标背景圆形
            Stack.margin({ bottom: 8 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.debugLine("entry/src/main/ets/pages/Index.ets(702:9)", "entry");
            Circle.width(44);
            Circle.height(44);
            Circle.fill(color);
            Circle.shadow({
                radius: 6,
                color: '#20000000',
                offsetX: 0,
                offsetY: 2
            });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(icon);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(713:9)", "entry");
            Text.fontSize(22);
            Text.fontColor('#333333');
        }, Text);
        Text.pop();
        // 图标背景圆形
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(719:7)", "entry");
            Text.fontSize(12);
            Text.fontColor('#666666');
            Text.fontWeight(FontWeight.Medium);
        }, Text);
        Text.pop();
        Column.pop();
    }
    private lightenColor(color: string): string {
        // 简单的颜色变亮函数
        const colorMap = new Map<string, string>();
        colorMap.set('#FF6B6B', '#FF8E8E');
        colorMap.set('#4ECDC4', '#6EDDD6');
        colorMap.set('#45B7D1', '#67C5D9');
        colorMap.set('#96CEB4', '#B0D6C4');
        colorMap.set('#FFEAA7', '#FFEFB7');
        return colorMap.get(color) || color;
    }
    initialRender(): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(752:5)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(753:7)", "entry");
            Row.height(64);
            Row.padding({ left: 16, right: 16, top: 8 });
            Row.justifyContent(FlexAlign.SpaceBetween);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(754:9)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.getPeriodLabel()} ${this.currentTime}`);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(755:11)", "entry");
            Text.fontSize(16);
            Text.fontColor('#137fec');
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getPeriodPhrase());
            Text.debugLine("entry/src/main/ets/pages/Index.ets(759:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#64748b');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('🔍');
            Button.debugLine("entry/src/main/ets/pages/Index.ets(764:9)", "entry");
            Button.height(40);
            Button.width(40);
            Button.borderRadius(20);
            Button.backgroundColor('#FFFFFF');
            Button.onClick((): void => this.navigateToSearch());
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/Index.ets(776:3)", "entry");
            Scroll.layoutWeight(1);
            Scroll.backgroundColor('#f0f5ff');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(777:5)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.activeTab === 'home') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(779:13)", "entry");
                        Column.padding({ left: 16, right: 16 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/Index.ets(780:15)", "entry");
                        Row.margin({ bottom: 8 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.getPeriodLabel()}食光`);
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(781:17)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#137fec');
                        Text.layoutWeight(1);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/Index.ets(785:17)", "entry");
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🔄');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(786:19)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#64748b');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('换一换');
                        Button.debugLine("entry/src/main/ets/pages/Index.ets(789:19)", "entry");
                        Button.fontSize(12);
                        Button.backgroundColor(Color.Transparent);
                        Button.fontColor('#64748b');
                        Button.onClick(() => this.loadRandomRecommendations());
                    }, Button);
                    Button.pop();
                    Row.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(798:15)", "entry");
                        Column.padding(16);
                        Column.backgroundColor('#ffffff');
                        Column.borderRadius(12);
                        Column.shadow({ radius: 12, color: '#15000000', offsetX: 0, offsetY: 4 });
                        Column.onClick(() => {
                            if (this.recommendedRecipes.length > 0) {
                                this.navigateToRecipeDetail(this.recommendedRecipes[0]);
                            }
                        });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.recommendedRecipes.length > 0 ? this.recommendedRecipes[0].name : '暖心小米粥');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(799:17)", "entry");
                        Text.fontSize(22);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor('#334155');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.recommendedRecipes.length > 0 ? (this.recommendedRecipes[0].description || '') : '金黄的小米，经过慢火熬煮，口感软糯香甜。简单却不失营养，为你的一天带来温暖的开始。');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(804:17)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#64748b');
                        Text.lineHeight(18);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('精品零食小吃饮品推荐');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(819:15)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#137fec');
                        Text.textAlign(TextAlign.Center);
                        Text.margin({ top: 16, bottom: 12 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.debugLine("entry/src/main/ets/pages/Index.ets(825:15)", "entry");
                        Grid.columnsTemplate('1fr 1fr 1fr');
                        Grid.rowsGap(12);
                        Grid.columnsGap(12);
                        Grid.width('100%');
                        Grid.padding({ left: 16, right: 16 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const recipe = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                    GridItem.debugLine("entry/src/main/ets/pages/Index.ets(827:19)", "entry");
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.debugLine("entry/src/main/ets/pages/Index.ets(828:21)", "entry");
                                        Column.padding(16);
                                        Column.backgroundColor('#ffffff');
                                        Column.borderRadius(12);
                                        Column.border({ width: 1, color: '#333b82f6' });
                                        Column.shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 });
                                        Column.onClick(() => this.navigateToRecipeDetail(recipe));
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(recipe.name);
                                        Text.debugLine("entry/src/main/ets/pages/Index.ets(829:23)", "entry");
                                        Text.fontSize(16);
                                        Text.fontColor('#334155');
                                        Text.maxLines(1);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(recipe.description);
                                        Text.debugLine("entry/src/main/ets/pages/Index.ets(834:23)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#64748b');
                                        Text.margin({ top: 4 });
                                        Text.lineHeight(20);
                                        Text.maxLines(2);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.snackDrinkRecipes.slice(0, 9), forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('健康搭配');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(857:15)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#137fec');
                        Text.textAlign(TextAlign.Center);
                        Text.margin({ top: 8, bottom: 12 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.debugLine("entry/src/main/ets/pages/Index.ets(863:15)", "entry");
                        Grid.columnsTemplate('1fr 1fr 1fr');
                        Grid.rowsGap(12);
                        Grid.columnsGap(12);
                        Grid.width('100%');
                        Grid.padding({ left: 16, right: 16 });
                        Grid.margin({ bottom: 24 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const recipe = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                    GridItem.debugLine("entry/src/main/ets/pages/Index.ets(865:19)", "entry");
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.debugLine("entry/src/main/ets/pages/Index.ets(866:21)", "entry");
                                        Column.padding(16);
                                        Column.backgroundColor('#ffffff');
                                        Column.borderRadius(12);
                                        Column.border({ width: 1, color: '#333b82f6' });
                                        Column.shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 });
                                        Column.onClick(() => this.navigateToRecipeDetail(recipe));
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(recipe.name);
                                        Text.debugLine("entry/src/main/ets/pages/Index.ets(867:23)", "entry");
                                        Text.fontSize(16);
                                        Text.fontColor('#334155');
                                        Text.maxLines(1);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(recipe.description);
                                        Text.debugLine("entry/src/main/ets/pages/Index.ets(872:23)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#64748b');
                                        Text.margin({ top: 4 });
                                        Text.lineHeight(20);
                                        Text.maxLines(2);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.healthPairings, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    Column.pop();
                });
            }
            else if (this.activeTab === 'category') {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(898:13)", "entry");
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(899:15)", "entry");
                        Column.width('100%');
                        Column.padding({ top: 16 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('菜谱分类');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(900:17)", "entry");
                        Text.fontSize(20);
                        Text.fontColor('#3b82f6');
                        Text.textAlign(TextAlign.Center);
                        Text.margin({ bottom: 6 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('探索不同风味，发现烹饪新灵感。');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(905:17)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#64748b');
                        Text.textAlign(TextAlign.Center);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('按菜系');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(913:13)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#3b82f6');
                        Text.margin({ left: 16, right: 16, top: 12, bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.debugLine("entry/src/main/ets/pages/Index.ets(918:13)", "entry");
                        Grid.columnsTemplate('1fr 1fr 1fr');
                        Grid.rowsGap(12);
                        Grid.columnsGap(12);
                        Grid.width('100%');
                        Grid.padding({ left: 16, right: 16 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const ct = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                    GridItem.debugLine("entry/src/main/ets/pages/Index.ets(920:17)", "entry");
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.TagButton.bind(this)(this.getCuisineLabel(ct), () => { this.handleCuisineTap(ct); });
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.cuisineTypeOptions, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('按食材');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(931:13)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#3b82f6');
                        Text.margin({ left: 16, right: 16, top: 24, bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.debugLine("entry/src/main/ets/pages/Index.ets(936:13)", "entry");
                        Grid.columnsTemplate('1fr 1fr 1fr');
                        Grid.rowsGap(12);
                        Grid.columnsGap(12);
                        Grid.width('100%');
                        Grid.padding({ left: 16, right: 16 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const ing = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                    GridItem.debugLine("entry/src/main/ets/pages/Index.ets(938:17)", "entry");
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.TagButton.bind(this)(ing, () => { this.navigateToSearchWithQuery(ing); });
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.ingredientOptions, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('按场景');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(949:13)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#3b82f6');
                        Text.margin({ left: 16, right: 16, top: 24, bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.debugLine("entry/src/main/ets/pages/Index.ets(954:13)", "entry");
                        Grid.columnsTemplate('1fr 1fr 1fr');
                        Grid.rowsGap(12);
                        Grid.columnsGap(12);
                        Grid.width('100%');
                        Grid.padding({ left: 16, right: 16, bottom: 24 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const sc = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                    GridItem.debugLine("entry/src/main/ets/pages/Index.ets(956:17)", "entry");
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.TagButton.bind(this)(sc, () => { this.navigateToSearchWithQuery(sc); });
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.sceneOptions, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    Column.pop();
                });
            }
            else if (this.activeTab === 'favorites') {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if ((this.favoriteRecipes || []).length === 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/Index.ets(969:13)", "entry");
                                    Column.width('100%');
                                    Column.height('100%');
                                    Column.backgroundColor('#f0f5ff');
                                    Column.padding({ left: 16, right: 16, top: 16 });
                                    Column.layoutWeight(1);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('收藏');
                                    Text.debugLine("entry/src/main/ets/pages/Index.ets(970:15)", "entry");
                                    Text.fontSize(20);
                                    Text.fontColor('#334155');
                                    Text.textAlign(TextAlign.Center);
                                    Text.margin({ top: 16, bottom: 8 });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('暂无收藏');
                                    Text.debugLine("entry/src/main/ets/pages/Index.ets(975:15)", "entry");
                                    Text.fontSize(14);
                                    Text.fontColor('#64748b');
                                    Text.textAlign(TextAlign.Center);
                                }, Text);
                                Text.pop();
                                Column.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/Index.ets(986:13)", "entry");
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.debugLine("entry/src/main/ets/pages/Index.ets(987:15)", "entry");
                                    Row.height(56);
                                    Row.padding({ left: 16, right: 16 });
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('收藏');
                                    Text.debugLine("entry/src/main/ets/pages/Index.ets(988:17)", "entry");
                                    Text.fontSize(20);
                                    Text.fontColor('#334155');
                                    Text.textAlign(TextAlign.Center);
                                    Text.layoutWeight(1);
                                }, Text);
                                Text.pop();
                                Row.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Scroll.create();
                                    Scroll.debugLine("entry/src/main/ets/pages/Index.ets(997:15)", "entry");
                                    Scroll.width('100%');
                                    Scroll.layoutWeight(1);
                                    Scroll.backgroundColor('#f0f5ff');
                                }, Scroll);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/Index.ets(998:17)", "entry");
                                    Column.justifyContent(FlexAlign.Start);
                                    Column.padding({ left: 16, right: 16, bottom: 24 });
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    ForEach.create();
                                    const forEachItemGenFunction = _item => {
                                        const recipe = _item;
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.debugLine("entry/src/main/ets/pages/Index.ets(1000:21)", "entry");
                                            Row.padding(16);
                                            Row.backgroundColor('#ffffff');
                                            Row.borderRadius(16);
                                            Row.shadow({ radius: 6, color: '#12000000', offsetX: 0, offsetY: 2 });
                                            Row.margin({ bottom: 12 });
                                            Row.onClick(() => this.navigateToRecipeDetail(recipe));
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Column.create();
                                            Column.debugLine("entry/src/main/ets/pages/Index.ets(1001:23)", "entry");
                                            Column.layoutWeight(1);
                                        }, Column);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(recipe.name);
                                            Text.debugLine("entry/src/main/ets/pages/Index.ets(1002:25)", "entry");
                                            Text.fontSize(16);
                                            Text.fontWeight(FontWeight.Bold);
                                            Text.fontColor('#1f2937');
                                            Text.maxLines(1);
                                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                        }, Text);
                                        Text.pop();
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(this.getFavoriteSubtitle(recipe));
                                            Text.debugLine("entry/src/main/ets/pages/Index.ets(1008:25)", "entry");
                                            Text.fontSize(13);
                                            Text.fontColor('#6b7280');
                                            Text.maxLines(1);
                                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                        }, Text);
                                        Text.pop();
                                        Column.pop();
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Button.createWithLabel('🔖');
                                            Button.debugLine("entry/src/main/ets/pages/Index.ets(1016:23)", "entry");
                                            Button.fontSize(16);
                                            Button.backgroundColor('#ffffff');
                                            Button.fontColor('#1e88e5');
                                            Button.width(32);
                                            Button.height(32);
                                            Button.borderRadius(16);
                                            Button.onClick(() => { });
                                        }, Button);
                                        Button.pop();
                                        Row.pop();
                                    };
                                    this.forEachUpdateFunction(elmtId, this.favoriteRecipes, forEachItemGenFunction);
                                }, ForEach);
                                ForEach.pop();
                                Column.pop();
                                Scroll.pop();
                                Column.pop();
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
            else if (this.activeTab === 'recipes') {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(1042:13)", "entry");
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('全部菜谱');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(1043:15)", "entry");
                        Text.fontSize(20);
                        Text.fontColor('#3b82f6');
                        Text.textAlign(TextAlign.Center);
                        Text.margin({ top: 16, bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.debugLine("entry/src/main/ets/pages/Index.ets(1048:15)", "entry");
                        Grid.columnsTemplate('1fr 1fr 1fr');
                        Grid.rowsGap(12);
                        Grid.columnsGap(12);
                        Grid.width('100%');
                        Grid.padding({ left: 16, right: 16, bottom: 24 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const recipe = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                    GridItem.debugLine("entry/src/main/ets/pages/Index.ets(1050:19)", "entry");
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.debugLine("entry/src/main/ets/pages/Index.ets(1051:21)", "entry");
                                        Column.padding(16);
                                        Column.backgroundColor('#ffffff');
                                        Column.borderRadius(12);
                                        Column.border({ width: 1, color: '#333b82f6' });
                                        Column.shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 });
                                        Column.onClick(() => this.navigateToRecipeDetail(recipe));
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(recipe.name);
                                        Text.debugLine("entry/src/main/ets/pages/Index.ets(1052:23)", "entry");
                                        Text.fontSize(16);
                                        Text.fontColor('#334155');
                                        Text.maxLines(1);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(recipe.description);
                                        Text.debugLine("entry/src/main/ets/pages/Index.ets(1057:23)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#64748b');
                                        Text.margin({ top: 4 });
                                        Text.lineHeight(20);
                                        Text.maxLines(2);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.getGridRecipes(), forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(4, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(1086:7)", "entry");
            Row.width('100%');
            Row.height(80);
            Row.linearGradient({ angle: 180, colors: [['#FFFFFF', 0], ['#F8FBFF', 1]] });
            Row.opacity(0.92);
            Row.border({ width: 1, color: '#333b82f6' });
            Row.borderRadius({ topLeft: 16, topRight: 16 });
            Row.shadow({ radius: 12, color: '#14000000', offsetX: 0, offsetY: -2 });
            Row.padding({ left: 24, right: 24 });
            Row.justifyContent(FlexAlign.SpaceBetween);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.BottomNavItemImage.bind(this)('nav_home', '主页', 'home', () => { this.activeTab = 'home'; });
        this.BottomNavItemImage.bind(this)('nav_category', '分类', 'category', () => { this.activeTab = 'category'; });
        this.BottomNavItemImage.bind(this)('nav_bookmark', '收藏', 'favorites', () => { this.refreshFavorites(); this.activeTab = 'favorites'; });
        this.BottomNavItemImage.bind(this)('nav_ramen', '菜品', 'recipes', () => { this.activeTab = 'recipes'; });
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "Index";
    }
}
// 星期名称工具
function getWeekdayName(day: number): string {
    const names = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return names[day] || '';
}
registerNamedRoute(() => new Index(undefined, {}), "", { bundleName: "com.caicai.recipe", moduleName: "entry", pagePath: "pages/Index", pageFullPath: "entry/src/main/ets/pages/Index", integratedHsp: "false", moduleType: "followWithHap" });
