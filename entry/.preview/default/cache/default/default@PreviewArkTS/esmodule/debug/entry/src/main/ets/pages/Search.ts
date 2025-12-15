if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SearchPage_Params {
    searchText?: string;
    searchResults?: Recipe[];
    isLoading?: boolean;
    hasSearched?: boolean;
    dataService?: CuisineDataService;
}
import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Recipe } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import { CuisineDataService } from "@normalized:N&&&entry/src/main/ets/service/CuisineDataService&";
import router from "@ohos:router";
class SearchPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__searchText = new ObservedPropertySimplePU('', this, "searchText");
        this.__searchResults = new ObservedPropertyObjectPU([], this, "searchResults");
        this.__isLoading = new ObservedPropertySimplePU(false, this, "isLoading");
        this.__hasSearched = new ObservedPropertySimplePU(false, this, "hasSearched");
        this.dataService = new CuisineDataService();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SearchPage_Params) {
        if (params.searchText !== undefined) {
            this.searchText = params.searchText;
        }
        if (params.searchResults !== undefined) {
            this.searchResults = params.searchResults;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.hasSearched !== undefined) {
            this.hasSearched = params.hasSearched;
        }
        if (params.dataService !== undefined) {
            this.dataService = params.dataService;
        }
    }
    updateStateVars(params: SearchPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__searchText.purgeDependencyOnElmtId(rmElmtId);
        this.__searchResults.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__hasSearched.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__searchText.aboutToBeDeleted();
        this.__searchResults.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__hasSearched.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __searchText: ObservedPropertySimplePU<string>;
    get searchText() {
        return this.__searchText.get();
    }
    set searchText(newValue: string) {
        this.__searchText.set(newValue);
    }
    private __searchResults: ObservedPropertyObjectPU<Recipe[]>;
    get searchResults() {
        return this.__searchResults.get();
    }
    set searchResults(newValue: Recipe[]) {
        this.__searchResults.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private __hasSearched: ObservedPropertySimplePU<boolean>;
    get hasSearched() {
        return this.__hasSearched.get();
    }
    set hasSearched(newValue: boolean) {
        this.__hasSearched.set(newValue);
    }
    private dataService: CuisineDataService;
    aboutToAppear() {
        try {
            const params = router.getParams() as Record<string, any>;
            if (params && params.q) {
                this.searchText = String(params.q);
                this.performSearch();
            }
        }
        catch (e) { }
    }
    private goBack() {
        try {
            router.back();
        }
        catch { }
    }
    private async performSearch() {
        if (!this.searchText.trim()) {
            return;
        }
        this.isLoading = true;
        this.hasSearched = true;
        try {
            this.searchResults = await this.dataService.searchRecipes(this.searchText.trim());
        }
        catch (error) {
            console.error('Search failed:', error);
            this.searchResults = [];
        }
        finally {
            this.isLoading = false;
        }
    }
    private navigateToRecipeDetail(recipe: Recipe) {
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
    private getCuisineTypeName(type: CuisineType): string {
        switch (type) {
            case CuisineType.SICHUAN: return '川菜';
            case CuisineType.CANTONESE: return '粤菜';
            case CuisineType.SHANDONG: return '鲁菜';
            case CuisineType.JIANGSU: return '苏菜';
            case CuisineType.ZHEJIANG: return '浙菜';
            case CuisineType.FUJIAN: return '闽菜';
            case CuisineType.HUNAN: return '湘菜';
            case CuisineType.ANHUI: return '徽菜';
            case CuisineType.SNACKS: return '零食小吃';
            case CuisineType.DRINKS: return '奶茶饮品';
            default: return '其他';
        }
    }
    private getDifficultyText(difficulty: string): string {
        switch (difficulty) {
            case 'easy': return '简单';
            case 'medium': return '中等';
            case 'hard': return '困难';
            default: return difficulty;
        }
    }
    RecipeCard(recipe: Recipe, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Search.ets(84:5)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.backgroundColor('#FFFFFF');
            Row.borderRadius(8);
            Row.margin({ bottom: 12 });
            Row.onClick(() => {
                this.navigateToRecipeDetail(recipe);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 菜谱图标
            Text.create(recipe.image);
            Text.debugLine("entry/src/main/ets/pages/Search.ets(86:7)", "entry");
            // 菜谱图标
            Text.fontSize(40);
            // 菜谱图标
            Text.width(60);
            // 菜谱图标
            Text.height(60);
            // 菜谱图标
            Text.textAlign(TextAlign.Center);
            // 菜谱图标
            Text.backgroundColor('#F0F0F0');
            // 菜谱图标
            Text.borderRadius(8);
            // 菜谱图标
            Text.margin({ right: 12 });
        }, Text);
        // 菜谱图标
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 菜谱信息
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Search.ets(96:7)", "entry");
            // 菜谱信息
            Column.layoutWeight(1);
            // 菜谱信息
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(recipe.name);
            Text.debugLine("entry/src/main/ets/pages/Search.ets(97:9)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#333333');
            Text.alignSelf(ItemAlign.Start);
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(recipe.description);
            Text.debugLine("entry/src/main/ets/pages/Search.ets(104:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#666666');
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.alignSelf(ItemAlign.Start);
            Text.margin({ bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Search.ets(112:9)", "entry");
            Row.alignSelf(ItemAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getCuisineTypeName(recipe.cuisineType));
            Text.debugLine("entry/src/main/ets/pages/Search.ets(113:11)", "entry");
            Text.fontSize(10);
            Text.fontColor('#4CAF50');
            Text.backgroundColor('#E8F5E8');
            Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
            Text.borderRadius(4);
            Text.margin({ right: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${recipe.cookingTime}分钟`);
            Text.debugLine("entry/src/main/ets/pages/Search.ets(121:11)", "entry");
            Text.fontSize(10);
            Text.fontColor('#FF9800');
            Text.backgroundColor('#FFF3E0');
            Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
            Text.borderRadius(4);
            Text.margin({ right: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getDifficultyText(recipe.difficulty));
            Text.debugLine("entry/src/main/ets/pages/Search.ets(129:11)", "entry");
            Text.fontSize(10);
            Text.fontColor('#2196F3');
            Text.backgroundColor('#E3F2FD');
            Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
            Text.borderRadius(4);
        }, Text);
        Text.pop();
        Row.pop();
        // 菜谱信息
        Column.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Search.ets(152:5)", "entry");
            Column.height('100%');
            Column.width('100%');
            Column.backgroundColor('#F5F5F5');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 头部导航
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Search.ets(154:7)", "entry");
            // 头部导航
            Row.width('100%');
            // 头部导航
            Row.height(56);
            // 头部导航
            Row.padding({ left: 16, right: 16 });
            // 头部导航
            Row.backgroundColor('#FFFFFF');
            // 头部导航
            Row.justifyContent(FlexAlign.SpaceBetween);
            // 头部导航
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('← 返回');
            Button.debugLine("entry/src/main/ets/pages/Search.ets(155:9)", "entry");
            Button.fontSize(16);
            Button.backgroundColor(Color.Transparent);
            Button.fontColor('#333333');
            Button.onClick(() => {
                this.goBack();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('搜索菜谱');
            Text.debugLine("entry/src/main/ets/pages/Search.ets(163:9)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#333333');
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 占位，保持标题居中
            Text.create('');
            Text.debugLine("entry/src/main/ets/pages/Search.ets(171:9)", "entry");
            // 占位，保持标题居中
            Text.width(60);
        }, Text);
        // 占位，保持标题居中
        Text.pop();
        // 头部导航
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 搜索框
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Search.ets(182:7)", "entry");
            // 搜索框
            Row.width('100%');
            // 搜索框
            Row.padding(16);
            // 搜索框
            Row.backgroundColor('#FFFFFF');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '搜索菜谱名称或食材...' });
            TextInput.debugLine("entry/src/main/ets/pages/Search.ets(183:9)", "entry");
            TextInput.layoutWeight(1);
            TextInput.height(40);
            TextInput.backgroundColor('#F5F5F5');
            TextInput.borderRadius(20);
            TextInput.padding({ left: 16, right: 16 });
            TextInput.onChange((value: string) => {
                this.searchText = value;
            });
            TextInput.onSubmit(() => {
                this.performSearch();
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('搜索');
            Button.debugLine("entry/src/main/ets/pages/Search.ets(196:9)", "entry");
            Button.fontSize(14);
            Button.backgroundColor('#4CAF50');
            Button.fontColor('#FFFFFF');
            Button.height(40);
            Button.padding({ left: 16, right: 16 });
            Button.borderRadius(20);
            Button.margin({ left: 12 });
            Button.onClick(() => {
                this.performSearch();
            });
        }, Button);
        Button.pop();
        // 搜索框
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 搜索结果
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 加载状态
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Search.ets(215:9)", "entry");
                        // 加载状态
                        Column.justifyContent(FlexAlign.Center);
                        // 加载状态
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('搜索中...');
                        Text.debugLine("entry/src/main/ets/pages/Search.ets(216:11)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#999999');
                    }, Text);
                    Text.pop();
                    // 加载状态
                    Column.pop();
                });
            }
            else if (this.hasSearched) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.searchResults.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    // 搜索结果列表
                                    Scroll.create();
                                    Scroll.debugLine("entry/src/main/ets/pages/Search.ets(225:11)", "entry");
                                    // 搜索结果列表
                                    Scroll.layoutWeight(1);
                                    // 搜索结果列表
                                    Scroll.scrollBar(BarState.Auto);
                                }, Scroll);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/Search.ets(226:13)", "entry");
                                    Column.width('100%');
                                    Column.padding(16);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(`找到 ${this.searchResults.length} 个相关菜谱`);
                                    Text.debugLine("entry/src/main/ets/pages/Search.ets(227:15)", "entry");
                                    Text.fontSize(14);
                                    Text.fontColor('#666666');
                                    Text.alignSelf(ItemAlign.Start);
                                    Text.margin({ bottom: 16 });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    ForEach.create();
                                    const forEachItemGenFunction = _item => {
                                        const recipe = _item;
                                        this.RecipeCard.bind(this)(recipe);
                                    };
                                    this.forEachUpdateFunction(elmtId, this.searchResults, forEachItemGenFunction);
                                }, ForEach);
                                ForEach.pop();
                                Column.pop();
                                // 搜索结果列表
                                Scroll.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    // 无搜索结果
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/Search.ets(244:11)", "entry");
                                    // 无搜索结果
                                    Column.justifyContent(FlexAlign.Center);
                                    // 无搜索结果
                                    Column.layoutWeight(1);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('🔍');
                                    Text.debugLine("entry/src/main/ets/pages/Search.ets(245:13)", "entry");
                                    Text.fontSize(48);
                                    Text.margin({ bottom: 16 });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('没有找到相关菜谱');
                                    Text.debugLine("entry/src/main/ets/pages/Search.ets(249:13)", "entry");
                                    Text.fontSize(16);
                                    Text.fontColor('#666666');
                                    Text.margin({ bottom: 8 });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('试试其他关键词吧');
                                    Text.debugLine("entry/src/main/ets/pages/Search.ets(254:13)", "entry");
                                    Text.fontSize(14);
                                    Text.fontColor('#999999');
                                }, Text);
                                Text.pop();
                                // 无搜索结果
                                Column.pop();
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 初始状态
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Search.ets(263:9)", "entry");
                        // 初始状态
                        Column.justifyContent(FlexAlign.Center);
                        // 初始状态
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🍳');
                        Text.debugLine("entry/src/main/ets/pages/Search.ets(264:11)", "entry");
                        Text.fontSize(48);
                        Text.margin({ bottom: 16 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('搜索你想要的菜谱');
                        Text.debugLine("entry/src/main/ets/pages/Search.ets(268:11)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#666666');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('输入菜名或食材开始搜索');
                        Text.debugLine("entry/src/main/ets/pages/Search.ets(273:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#999999');
                    }, Text);
                    Text.pop();
                    // 初始状态
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "SearchPage";
    }
}
registerNamedRoute(() => new SearchPage(undefined, {}), "", { bundleName: "com.caicai.recipe", moduleName: "entry", pagePath: "pages/Search", pageFullPath: "entry/src/main/ets/pages/Search", integratedHsp: "false", moduleType: "followWithHap" });
