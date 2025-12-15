if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AllCuisines_Params {
    cuisines?: Cuisine[];
    isLoading?: boolean;
    dataService?: CuisineDataService;
    cuisineTypeOptions?: CuisineType[];
    ingredientOptions?: string[];
    sceneOptions?: string[];
}
import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Cuisine } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import { CuisineDataService } from "@normalized:N&&&entry/src/main/ets/service/CuisineDataService&";
import router from "@ohos:router";
class AllCuisines extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__cuisines = new ObservedPropertyObjectPU([], this, "cuisines");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.dataService = new CuisineDataService();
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
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AllCuisines_Params) {
        if (params.cuisines !== undefined) {
            this.cuisines = params.cuisines;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.dataService !== undefined) {
            this.dataService = params.dataService;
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
    }
    updateStateVars(params: AllCuisines_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__cuisines.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__cuisines.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __cuisines: ObservedPropertyObjectPU<Cuisine[]>;
    get cuisines() {
        return this.__cuisines.get();
    }
    set cuisines(newValue: Cuisine[]) {
        this.__cuisines.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private dataService: CuisineDataService;
    private cuisineTypeOptions: CuisineType[];
    private ingredientOptions: string[];
    private sceneOptions: string[];
    BottomNavItemImage(iconResName: string, label: string, active: boolean, onTap?: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AllCuisines.ets(26:5)", "entry");
            Column.padding({ left: 10, right: 10, top: 8, bottom: 6 });
            Column.backgroundColor(active ? '#E8F2FF' : '#00000000');
            Column.borderRadius(12);
            Column.border({ width: active ? 1 : 0, color: '#3b82f6' });
            Column.width(72);
            Column.height(64);
            Column.alignItems(HorizontalAlign.Center);
            Gesture.create(GesturePriority.Low);
            TapGesture.create();
            TapGesture.onAction((): void => { if (onTap) {
                onTap();
            } });
            TapGesture.pop();
            Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/AllCuisines.ets(27:7)", "entry");
            Stack.margin({ bottom: 4 });
            Stack.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/AllCuisines.ets(28:9)", "entry");
            Row.width(32);
            Row.height(32);
            Row.backgroundColor(active ? '#E8F2FF' : '#00000000');
            Row.borderRadius(16);
        }, Row);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": -1, "type": -1, params: ['app.media.' + iconResName], "bundleName": "com.caicai.recipe", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/AllCuisines.ets(33:9)", "entry");
            Image.objectFit(ImageFit.Contain);
            Image.width(24);
            Image.height(24);
            Image.opacity(active ? 1.0 : 0.65);
        }, Image);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(41:7)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(active ? '#3b82f6' : '#64748b');
            Text.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/AllCuisines.ets(46:7)", "entry");
            Row.width(24);
            Row.height(2);
            Row.backgroundColor(active ? '#3b82f6' : '#00000000');
            Row.margin({ top: 6 });
            Row.onClick((): void => { if (onTap) {
                onTap();
            } });
        }, Row);
        Row.pop();
        Column.pop();
    }
    aboutToAppear() {
        this.loadCuisines();
    }
    private async loadCuisines() {
        try {
            this.cuisines = await this.dataService.getAllCuisines();
        }
        catch (error) {
            console.error('Failed to load cuisines:', error);
        }
        finally {
            this.isLoading = false;
        }
    }
    private goBack() {
        try {
            router.back();
        }
        catch { }
    }
    private navigateToRecipeList(cuisine: Cuisine) {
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
    TagButton(label: string, onTap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AllCuisines.ets(97:5)", "entry");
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
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(98:7)", "entry");
            Text.fontSize(14);
            Text.fontColor('#334155');
            Text.fontWeight(FontWeight.Medium);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AllCuisines.ets(117:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f0f5ff');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AllCuisines.ets(118:7)", "entry");
            Column.width('100%');
            Column.padding({ top: 16 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('菜谱分类');
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(119:9)", "entry");
            Text.fontSize(20);
            Text.fontColor('#3b82f6');
            Text.textAlign(TextAlign.Center);
            Text.margin({ bottom: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('探索不同风味，发现烹饪新灵感。');
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(124:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#64748b');
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/AllCuisines.ets(132:7)", "entry");
            Scroll.layoutWeight(1);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AllCuisines.ets(133:9)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('按菜系');
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(134:11)", "entry");
            Text.fontSize(16);
            Text.fontColor('#3b82f6');
            Text.margin({ left: 16, right: 16, top: 12, bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Grid.create();
            Grid.debugLine("entry/src/main/ets/pages/AllCuisines.ets(139:11)", "entry");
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
                        GridItem.debugLine("entry/src/main/ets/pages/AllCuisines.ets(141:15)", "entry");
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
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(152:11)", "entry");
            Text.fontSize(16);
            Text.fontColor('#3b82f6');
            Text.margin({ left: 16, right: 16, top: 24, bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Grid.create();
            Grid.debugLine("entry/src/main/ets/pages/AllCuisines.ets(157:11)", "entry");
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
                        GridItem.debugLine("entry/src/main/ets/pages/AllCuisines.ets(159:15)", "entry");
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
            Text.debugLine("entry/src/main/ets/pages/AllCuisines.ets(170:11)", "entry");
            Text.fontSize(16);
            Text.fontColor('#3b82f6');
            Text.margin({ left: 16, right: 16, top: 24, bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Grid.create();
            Grid.debugLine("entry/src/main/ets/pages/AllCuisines.ets(175:11)", "entry");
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
                        GridItem.debugLine("entry/src/main/ets/pages/AllCuisines.ets(177:15)", "entry");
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
        Scroll.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/AllCuisines.ets(191:7)", "entry");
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
        this.BottomNavItemImage.bind(this)('nav_home', '主页', false, () => { try {
            router.pushUrl({ url: 'pages/Index', params: { tab: 'home' } });
        }
        catch { } });
        this.BottomNavItemImage.bind(this)('nav_category', '分类', true, () => { try {
            router.pushUrl({ url: 'pages/Index', params: { tab: 'category' } });
        }
        catch { } });
        this.BottomNavItemImage.bind(this)('nav_bookmark', '收藏', false, () => { try {
            router.pushUrl({ url: 'pages/Index', params: { tab: 'favorites' } });
        }
        catch { } });
        this.BottomNavItemImage.bind(this)('nav_ramen', '菜品', false, () => { try {
            router.pushUrl({ url: 'pages/Index', params: { tab: 'recipes' } });
        }
        catch { } });
        Row.pop();
        Column.pop();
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
    private navigateToSearchWithQuery(q: string) {
        try {
            router.pushUrl({ url: 'pages/Search', params: { q } });
        }
        catch { }
    }
    private handleCuisineTap(ct: CuisineType) {
        const cuisine = this.cuisines.find(c => c.type === ct);
        if (cuisine) {
            this.navigateToRecipeList(cuisine);
        }
    }
    private navigateToHome() {
        try {
            router.pushUrl({ url: 'pages/Index' });
        }
        catch { }
    }
    private navigateToFavorites() {
        try {
            router.pushUrl({ url: 'pages/Favorites' });
        }
        catch { }
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "AllCuisines";
    }
}
registerNamedRoute(() => new AllCuisines(undefined, {}), "", { bundleName: "com.caicai.recipe", moduleName: "entry", pagePath: "pages/AllCuisines", pageFullPath: "entry/src/main/ets/pages/AllCuisines", integratedHsp: "false", moduleType: "followWithHap" });
