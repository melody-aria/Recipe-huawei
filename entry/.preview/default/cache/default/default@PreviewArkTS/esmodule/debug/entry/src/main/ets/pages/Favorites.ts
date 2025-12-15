if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Favorites_Params {
    favorites?: Recipe[];
    isLoading?: boolean;
}
import type { Recipe } from '../model/CuisineModel';
import { EnhancedRecipeCard } from "@normalized:N&&&entry/src/main/ets/components/RecipeCard&";
import router from "@ohos:router";
class Favorites extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__favorites = new ObservedPropertyObjectPU([], this, "favorites");
        this.__isLoading = new ObservedPropertySimplePU(false, this, "isLoading");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Favorites_Params) {
        if (params.favorites !== undefined) {
            this.favorites = params.favorites;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
    }
    updateStateVars(params: Favorites_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__favorites.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__favorites.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __favorites: ObservedPropertyObjectPU<Recipe[]>;
    get favorites() {
        return this.__favorites.get();
    }
    set favorites(newValue: Recipe[]) {
        this.__favorites.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    aboutToAppear(): void {
        // 目前未接入真实收藏数据，展示占位空态
        this.isLoading = false;
    }
    private goBack(): void {
        try {
            router.back();
        }
        catch { }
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
    initialRender(): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Favorites.ets(32:5)", "entry");
            Column.backgroundColor('#F6F7F8');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 头部导航
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Favorites.ets(34:7)", "entry");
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
            Button.debugLine("entry/src/main/ets/pages/Favorites.ets(35:9)", "entry");
            Button.fontSize(16);
            Button.backgroundColor(Color.Transparent);
            Button.fontColor('#333333');
            Button.onClick(() => this.goBack());
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('收藏');
            Text.debugLine("entry/src/main/ets/pages/Favorites.ets(41:9)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#333333');
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('');
            Text.debugLine("entry/src/main/ets/pages/Favorites.ets(48:9)", "entry");
            Text.width(60);
        }, Text);
        Text.pop();
        // 头部导航
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Favorites.ets(58:9)", "entry");
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('加载中...');
                        Text.debugLine("entry/src/main/ets/pages/Favorites.ets(59:11)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#999999');
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.favorites.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 空态占位
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Favorites.ets(67:9)", "entry");
                        // 空态占位
                        Column.layoutWeight(1);
                        // 空态占位
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无收藏');
                        Text.debugLine("entry/src/main/ets/pages/Favorites.ets(68:11)", "entry");
                        Text.fontSize(18);
                        Text.fontColor('#666666');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('去菜谱详情页点击收藏即可加入');
                        Text.debugLine("entry/src/main/ets/pages/Favorites.ets(72:11)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#999999');
                    }, Text);
                    Text.pop();
                    // 空态占位
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 收藏列表
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/Favorites.ets(80:9)", "entry");
                        // 收藏列表
                        Scroll.layoutWeight(1);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Favorites.ets(81:11)", "entry");
                        Column.padding(16);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const recipe = _item;
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new EnhancedRecipeCard(this, {
                                            recipe: recipe,
                                            index: index,
                                            onTap: () => this.navigateToRecipeDetail(recipe)
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Favorites.ets", line: 83, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                recipe: recipe,
                                                index: index,
                                                onTap: () => this.navigateToRecipeDetail(recipe)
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
                        };
                        this.forEachUpdateFunction(elmtId, this.favorites, forEachItemGenFunction, undefined, true, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                    // 收藏列表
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
        return "Favorites";
    }
}
registerNamedRoute(() => new Favorites(undefined, {}), "", { bundleName: "com.caicai.recipe", moduleName: "entry", pagePath: "pages/Favorites", pageFullPath: "entry/src/main/ets/pages/Favorites", integratedHsp: "false", moduleType: "followWithHap" });
