if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface RecipeDetail_Params {
    recipe?: Recipe | null;
    isLoading?: boolean;
    currentStepIndex?: number;
    isFavorited?: boolean;
    dataService?: CuisineDataService;
}
import type { Recipe } from '../model/CuisineModel';
import { CuisineDataService } from "@normalized:N&&&entry/src/main/ets/service/CuisineDataService&";
import router from "@ohos:router";
class RecipeDetail extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__recipe = new ObservedPropertyObjectPU(null, this, "recipe");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__currentStepIndex = new ObservedPropertySimplePU(-1, this, "currentStepIndex");
        this.__isFavorited = new ObservedPropertySimplePU(false, this, "isFavorited");
        this.dataService = new CuisineDataService();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: RecipeDetail_Params) {
        if (params.recipe !== undefined) {
            this.recipe = params.recipe;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.currentStepIndex !== undefined) {
            this.currentStepIndex = params.currentStepIndex;
        }
        if (params.isFavorited !== undefined) {
            this.isFavorited = params.isFavorited;
        }
        if (params.dataService !== undefined) {
            this.dataService = params.dataService;
        }
    }
    updateStateVars(params: RecipeDetail_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__recipe.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__currentStepIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__isFavorited.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__recipe.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__currentStepIndex.aboutToBeDeleted();
        this.__isFavorited.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __recipe: ObservedPropertyObjectPU<Recipe | null>;
    get recipe() {
        return this.__recipe.get();
    }
    set recipe(newValue: Recipe | null) {
        this.__recipe.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private __currentStepIndex: ObservedPropertySimplePU<number>;
    get currentStepIndex() {
        return this.__currentStepIndex.get();
    }
    set currentStepIndex(newValue: number) {
        this.__currentStepIndex.set(newValue);
    }
    private __isFavorited: ObservedPropertySimplePU<boolean>;
    get isFavorited() {
        return this.__isFavorited.get();
    }
    set isFavorited(newValue: boolean) {
        this.__isFavorited.set(newValue);
    }
    private dataService: CuisineDataService;
    aboutToAppear() {
        this.loadPageData();
    }
    private loadPageData() {
        try {
            const params = router.getParams() as Record<string, any>;
            if (params && params.recipe) {
                this.recipe = params.recipe as Recipe;
                if (this.recipe) {
                    this.isFavorited = this.dataService.isFavorite(this.recipe.id);
                }
            }
        }
        catch (error) {
            console.error('Failed to load recipe data:', error);
        }
        finally {
            this.isLoading = false;
        }
    }
    private toggleFavorite() {
        if (!this.recipe) {
            return;
        }
        this.isFavorited = this.dataService.toggleFavorite(this.recipe.id);
    }
    private goBack() {
        router.back();
    }
    private getDifficultyText(difficulty: string): string {
        switch (difficulty) {
            case 'easy': return '简单';
            case 'medium': return '中等';
            case 'hard': return '困难';
            default: return difficulty;
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(53:5)", "entry");
            Column.height('100%');
            Column.width('100%');
            Column.backgroundColor('#f0f5ff');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 头部导航
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(55:7)", "entry");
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
            Button.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(56:9)", "entry");
            Button.fontSize(16);
            Button.backgroundColor(Color.Transparent);
            Button.fontColor('#333333');
            Button.onClick(() => {
                this.goBack();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.recipe?.name ?? '菜谱详情');
            Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(64:9)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#333333');
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.isFavorited ? '已收藏 🔖' : '收藏 🔖');
            Button.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(71:9)", "entry");
            Button.fontSize(14);
            Button.backgroundColor(Color.Transparent);
            Button.fontColor(this.isFavorited ? '#1e88e5' : '#64748b');
            Button.onClick(() => this.toggleFavorite());
            Button.width(100);
            Button.height(36);
        }, Button);
        Button.pop();
        // 头部导航
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isLoading || !this.recipe) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 加载状态
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(88:9)", "entry");
                        // 加载状态
                        Column.justifyContent(FlexAlign.Center);
                        // 加载状态
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('加载中...');
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(89:11)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#999999');
                    }, Text);
                    Text.pop();
                    // 加载状态
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(96:9)", "entry");
                        Scroll.layoutWeight(1);
                        Scroll.scrollBar(BarState.Auto);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(97:11)", "entry");
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(98:13)", "entry");
                        Column.width('100%');
                        Column.padding({ left: 16, right: 16, top: 12 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.recipe.name);
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(99:15)", "entry");
                        Text.fontSize(28);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor('#1f2937');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.recipe.description);
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(105:15)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#64748b');
                        Text.lineHeight(20);
                        Text.margin({ bottom: 12 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(111:15)", "entry");
                        Row.width('100%');
                        Row.padding(16);
                        Row.backgroundColor('#E9F2FF');
                        Row.borderRadius(20);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(112:17)", "entry");
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('烹饪时间');
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(113:19)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#6b7280');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.recipe.cookingTime}分钟`);
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(116:19)", "entry");
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor('#1f2937');
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(123:17)", "entry");
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('难度');
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(124:19)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#6b7280');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.getDifficultyText(this.recipe.difficulty));
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(127:19)", "entry");
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor('#1f2937');
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(134:17)", "entry");
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('份量');
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(135:19)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#6b7280');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('2-3人份');
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(138:19)", "entry");
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor('#1f2937');
                    }, Text);
                    Text.pop();
                    Column.pop();
                    Row.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(153:13)", "entry");
                        Column.width('100%');
                        Column.padding({ left: 16, right: 16, top: 12 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('准备食材');
                        Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(154:15)", "entry");
                        Text.fontSize(18);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor('#1f2937');
                        Text.alignSelf(ItemAlign.Start);
                        Text.margin({ bottom: 12 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const ingredient = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(162:17)", "entry");
                                Row.padding(16);
                                Row.backgroundColor('#ffffff');
                                Row.borderRadius(16);
                                Row.shadow({ radius: 6, color: '#12000000', offsetX: 0, offsetY: 2 });
                                Row.margin({ bottom: 10 });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(ingredient);
                                Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(163:19)", "entry");
                                Text.fontSize(14);
                                Text.fontColor('#1f2937');
                                Text.layoutWeight(1);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('');
                                Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(167:19)", "entry");
                                Text.fontSize(14);
                                Text.fontColor('#64748b');
                            }, Text);
                            Text.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.recipe.ingredients, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.recipe.steps.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(182:15)", "entry");
                                    Column.width('100%');
                                    Column.padding({ left: 16, right: 16, top: 12, bottom: 24 });
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('烹饪步骤');
                                    Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(183:17)", "entry");
                                    Text.fontSize(18);
                                    Text.fontWeight(FontWeight.Bold);
                                    Text.fontColor('#1f2937');
                                    Text.alignSelf(ItemAlign.Start);
                                    Text.margin({ bottom: 12 });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    ForEach.create();
                                    const forEachItemGenFunction = (_item, index: number) => {
                                        const step = _item;
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(191:19)", "entry");
                                            Row.width('100%');
                                            Row.margin({ bottom: 12 });
                                            Row.alignItems(VerticalAlign.Center);
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(192:21)", "entry");
                                            Row.width(28);
                                            Row.height(28);
                                            Row.borderRadius(14);
                                            Row.backgroundColor('#3b82f6');
                                            Row.margin({ right: 12 });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(`${index + 1}`);
                                            Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(193:23)", "entry");
                                            Text.fontSize(14);
                                            Text.fontColor('#ffffff');
                                            Text.textAlign(TextAlign.Center);
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(step);
                                            Text.debugLine("entry/src/main/ets/pages/RecipeDetail.ets(204:21)", "entry");
                                            Text.fontSize(14);
                                            Text.fontColor('#64748b');
                                            Text.layoutWeight(1);
                                            Text.lineHeight(20);
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                    };
                                    this.forEachUpdateFunction(elmtId, this.recipe.steps, forEachItemGenFunction, undefined, true, false);
                                }, ForEach);
                                ForEach.pop();
                                Column.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                    Scroll.pop();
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
        return "RecipeDetail";
    }
}
registerNamedRoute(() => new RecipeDetail(undefined, {}), "", { bundleName: "com.caicai.recipe", moduleName: "entry", pagePath: "pages/RecipeDetail", pageFullPath: "entry/src/main/ets/pages/RecipeDetail", integratedHsp: "false", moduleType: "followWithHap" });
