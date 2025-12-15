if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface RecipeList_Params {
    cuisine?: Cuisine | null;
    recipes?: Recipe[];
    isLoading?: boolean;
    cuisineDataService?: CuisineDataService;
}
import type { Cuisine, Recipe } from '../model/CuisineModel';
import { CuisineDataService } from "@normalized:N&&&entry/src/main/ets/service/CuisineDataService&";
import { EnhancedRecipeCard } from "@normalized:N&&&entry/src/main/ets/components/RecipeCard&";
import { GradientBackground, GradientThemes } from "@normalized:N&&&entry/src/main/ets/components/GradientBackground&";
import router from "@ohos:router";
class RecipeList extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__cuisine = new ObservedPropertyObjectPU(null, this, "cuisine");
        this.__recipes = new ObservedPropertyObjectPU([], this, "recipes");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.cuisineDataService = new CuisineDataService();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: RecipeList_Params) {
        if (params.cuisine !== undefined) {
            this.cuisine = params.cuisine;
        }
        if (params.recipes !== undefined) {
            this.recipes = params.recipes;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.cuisineDataService !== undefined) {
            this.cuisineDataService = params.cuisineDataService;
        }
    }
    updateStateVars(params: RecipeList_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__cuisine.purgeDependencyOnElmtId(rmElmtId);
        this.__recipes.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__cuisine.aboutToBeDeleted();
        this.__recipes.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __cuisine: ObservedPropertyObjectPU<Cuisine | null>;
    get cuisine() {
        return this.__cuisine.get();
    }
    set cuisine(newValue: Cuisine | null) {
        this.__cuisine.set(newValue);
    }
    private __recipes: ObservedPropertyObjectPU<Recipe[]>;
    get recipes() {
        return this.__recipes.get();
    }
    set recipes(newValue: Recipe[]) {
        this.__recipes.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private cuisineDataService: CuisineDataService;
    aboutToAppear() {
        this.loadPageData();
    }
    private async loadPageData() {
        try {
            const params = router.getParams() as Record<string, any>;
            if (params && params.cuisine) {
                this.cuisine = params.cuisine as Cuisine;
                this.recipes = await this.cuisineDataService.getRecipesByCuisineType(this.cuisine.type);
            }
        }
        catch (error) {
            console.error('Failed to load page data:', error);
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
    private goBack() {
        try {
            router.back();
        }
        catch { }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/RecipeList.ets(50:5)", "entry");
            Stack.height('100%');
            Stack.width('100%');
        }, Stack);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new 
                    // 渐变背景
                    GradientBackground(this, {
                        colors: GradientThemes.OCEAN,
                        angle: 135
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/RecipeList.ets", line: 52, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            colors: GradientThemes.OCEAN,
                            angle: 135
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        colors: GradientThemes.OCEAN,
                        angle: 135
                    });
                }
            }, { name: "GradientBackground" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/RecipeList.ets(57:7)", "entry");
            Column.height('100%');
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 头部导航
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/RecipeList.ets(59:9)", "entry");
            // 头部导航
            Row.width('100%');
            // 头部导航
            Row.height(56);
            // 头部导航
            Row.padding({ left: 16, right: 16 });
            // 头部导航
            Row.justifyContent(FlexAlign.SpaceBetween);
            // 头部导航
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('← 返回');
            Button.debugLine("entry/src/main/ets/pages/RecipeList.ets(60:11)", "entry");
            Button.fontSize(16);
            Button.backgroundColor(Color.Transparent);
            Button.fontColor('#FFFFFF');
            Button.onClick(() => {
                this.goBack();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.cuisine?.name ?? '菜谱列表');
            Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(68:11)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#FFFFFF');
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
            Text.shadow({
                radius: 4,
                color: '#40000000',
                offsetX: 0,
                offsetY: 1
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 占位，保持标题居中
            Text.create('');
            Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(82:11)", "entry");
            // 占位，保持标题居中
            Text.width(60);
        }, Text);
        // 占位，保持标题居中
        Text.pop();
        // 头部导航
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 加载状态
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeList.ets(93:11)", "entry");
                        // 加载状态
                        Column.justifyContent(FlexAlign.Center);
                        // 加载状态
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🍳');
                        Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(94:13)", "entry");
                        Context.animation({
                            duration: 1000,
                            iterations: -1,
                            curve: Curve.EaseInOut
                        });
                        Text.fontSize(48);
                        Text.margin({ bottom: 16 });
                        Context.animation(null);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('加载中...');
                        Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(103:13)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#FFFFFF');
                    }, Text);
                    Text.pop();
                    // 加载状态
                    Column.pop();
                });
            }
            else if (this.recipes.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 空状态
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeList.ets(111:11)", "entry");
                        // 空状态
                        Column.justifyContent(FlexAlign.Center);
                        // 空状态
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🍽️');
                        Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(112:13)", "entry");
                        Text.fontSize(48);
                        Text.margin({ bottom: 16 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无菜谱');
                        Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(116:13)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#FFFFFF');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('敬请期待更多美味菜谱');
                        Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(121:13)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#E0FFFFFF');
                    }, Text);
                    Text.pop();
                    // 空状态
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 菜谱列表
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/RecipeList.ets(129:11)", "entry");
                        // 菜谱列表
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // 菜系描述
                        if (this.cuisine) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.debugLine("entry/src/main/ets/pages/RecipeList.ets(132:15)", "entry");
                                    Row.width('100%');
                                    Row.padding(16);
                                    Row.backgroundColor('#FFFFFF');
                                    Row.borderRadius(16);
                                    Row.margin({ left: 16, right: 16, bottom: 8 });
                                    Row.shadow({
                                        radius: 8,
                                        color: '#15000000',
                                        offsetX: 0,
                                        offsetY: 2
                                    });
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.cuisine.icon);
                                    Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(133:17)", "entry");
                                    Text.fontSize(24);
                                    Text.margin({ right: 12 });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.debugLine("entry/src/main/ets/pages/RecipeList.ets(137:17)", "entry");
                                    Column.alignItems(HorizontalAlign.Start);
                                    Column.layoutWeight(1);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.cuisine.description);
                                    Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(138:19)", "entry");
                                    Text.fontSize(14);
                                    Text.fontColor('#333333');
                                    Text.alignSelf(ItemAlign.Start);
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(`共 ${this.recipes.length} 道菜谱`);
                                    Text.debugLine("entry/src/main/ets/pages/RecipeList.ets(143:19)", "entry");
                                    Text.fontSize(12);
                                    Text.fontColor('#666666');
                                    Text.alignSelf(ItemAlign.Start);
                                    Text.margin({ top: 4 });
                                }, Text);
                                Text.pop();
                                Column.pop();
                                Row.pop();
                            });
                        }
                        // 菜谱列表
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 菜谱列表
                        List.create();
                        List.debugLine("entry/src/main/ets/pages/RecipeList.ets(166:13)", "entry");
                        // 菜谱列表
                        List.scrollBar(BarState.Auto);
                        // 菜谱列表
                        List.padding({ left: 16, right: 16 });
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const recipe = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                    ListItem.margin({ bottom: 12 });
                                    ListItem.debugLine("entry/src/main/ets/pages/RecipeList.ets(168:17)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            if (isInitialRender) {
                                                let componentCall = new EnhancedRecipeCard(this, {
                                                    recipe: recipe,
                                                    index: index,
                                                    onTap: () => {
                                                        this.navigateToRecipeDetail(recipe);
                                                    }
                                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/RecipeList.ets", line: 169, col: 19 });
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
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.recipes, forEachItemGenFunction, undefined, true, false);
                    }, ForEach);
                    ForEach.pop();
                    // 菜谱列表
                    List.pop();
                    // 菜谱列表
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "RecipeList";
    }
}
registerNamedRoute(() => new RecipeList(undefined, {}), "", { bundleName: "com.caicai.recipe", moduleName: "entry", pagePath: "pages/RecipeList", pageFullPath: "entry/src/main/ets/pages/RecipeList", integratedHsp: "false", moduleType: "followWithHap" });
