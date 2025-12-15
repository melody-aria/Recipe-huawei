if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface EnhancedRecipeCard_Params {
    recipe?: Recipe;
    index?: number;
    onTap?: () => void;
}
import type { Recipe } from '../model/CuisineModel';
import { GlyphBadge } from "@normalized:N&&&entry/src/main/ets/components/GlyphBadge&";
import { LetterAvatar } from "@normalized:N&&&entry/src/main/ets/components/LetterAvatar&";
export class EnhancedRecipeCard extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__recipe = new SynchedPropertyObjectOneWayPU(params.recipe, this, "recipe");
        this.__index = new SynchedPropertySimpleOneWayPU(params.index, this, "index");
        this.onTap = undefined;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: EnhancedRecipeCard_Params) {
        if (params.index === undefined) {
            this.__index.set(0);
        }
        if (params.onTap !== undefined) {
            this.onTap = params.onTap;
        }
    }
    updateStateVars(params: EnhancedRecipeCard_Params) {
        this.__recipe.reset(params.recipe);
        this.__index.reset(params.index);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__recipe.purgeDependencyOnElmtId(rmElmtId);
        this.__index.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__recipe.aboutToBeDeleted();
        this.__index.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __recipe: SynchedPropertySimpleOneWayPU<Recipe>;
    get recipe() {
        return this.__recipe.get();
    }
    set recipe(newValue: Recipe) {
        this.__recipe.set(newValue);
    }
    private __index: SynchedPropertySimpleOneWayPU<number>;
    get index() {
        return this.__index.get();
    }
    set index(newValue: number) {
        this.__index.set(newValue);
    }
    private onTap?: () => void;
    private getRecipeGradient(): string[] {
        // 根据菜谱类型返回不同的渐变色
        const gradients = [
            ['#FF9A9E', '#FECFEF'],
            ['#A8EDEA', '#FED6E3'],
            ['#D299C2', '#FEF9D7'],
            ['#89F7FE', '#66A6FF'],
            ['#FFE53B', '#FF2525'],
            ['#21D4FD', '#B721FF'],
            ['#FDBB2D', '#22C1C3'],
            ['#FF8A80', '#EA80FC'] // 红色到紫色
        ];
        return gradients[this.index % gradients.length];
    }
    private getDifficultyColor(difficulty: string): string {
        switch (difficulty) {
            case 'easy': return '#4CAF50';
            case 'medium': return '#FF9800';
            case 'hard': return '#F44336';
            default: return '#9E9E9E';
        }
    }
    private getDifficultyText(difficulty: string): string {
        switch (difficulty) {
            case 'easy': return '简单';
            case 'medium': return '中等';
            case 'hard': return '困难';
            default: return '未知';
        }
    }
    private getCornerLabel(): string {
        const tags = this.recipe?.tags ?? [];
        if (tags.length > 0) {
            return tags[0];
        }
        return this.getDifficultyText(this.recipe.difficulty);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/RecipeCard.ets(56:5)", "entry");
            Column.width('100%');
            Column.onClick(() => {
                if (this.onTap) {
                    this.onTap();
                }
            });
            Gesture.create(GesturePriority.Low);
            TapGesture.create();
            TapGesture.onAction(() => {
                // 保持轻量点击反馈，无额外动画
            });
            TapGesture.pop();
            Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 主要内容区域
            Column.create();
            Column.debugLine("entry/src/main/ets/components/RecipeCard.ets(58:7)", "entry");
            Context.animation({
                duration: 300,
                delay: this.index * 50,
                curve: Curve.EaseOut
            });
            // 主要内容区域
            Column.width('100%');
            // 主要内容区域
            Column.padding(16);
            // 主要内容区域
            Column.backgroundColor('#FFFFFF');
            // 主要内容区域
            Column.borderRadius(16);
            // 主要内容区域
            Column.shadow({
                radius: 12,
                color: '#15000000',
                offsetX: 0,
                offsetY: 4
            });
            Context.animation(null);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部图标和标题区域
            Row.create();
            Row.debugLine("entry/src/main/ets/components/RecipeCard.ets(60:9)", "entry");
            // 顶部图标和标题区域
            Row.width('100%');
            // 顶部图标和标题区域
            Row.alignItems(VerticalAlign.Top);
            // 顶部图标和标题区域
            Row.margin({ bottom: 12 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 紧凑模式：徽章与角标并排展示，避免空白占位与溢出
            Row.create();
            Row.debugLine("entry/src/main/ets/components/RecipeCard.ets(62:11)", "entry");
            // 紧凑模式：徽章与角标并排展示，避免空白占位与溢出
            Row.margin({ right: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.recipe.image && this.recipe.image.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new GlyphBadge(this, {
                                    glyph: this.recipe.image,
                                    colors: this.getRecipeGradient(),
                                    badgeSize: 60,
                                    showBackground: false
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/components/RecipeCard.ets", line: 64, col: 15 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        glyph: this.recipe.image,
                                        colors: this.getRecipeGradient(),
                                        badgeSize: 60,
                                        showBackground: false
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    glyph: this.recipe.image,
                                    colors: this.getRecipeGradient(),
                                    badgeSize: 60,
                                    showBackground: false
                                });
                            }
                        }, { name: "GlyphBadge" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new LetterAvatar(this, {
                                    name: this.recipe.name,
                                    colors: this.getRecipeGradient(),
                                    badgeSize: 60,
                                    showBackground: false
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/components/RecipeCard.ets", line: 71, col: 15 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        name: this.recipe.name,
                                        colors: this.getRecipeGradient(),
                                        badgeSize: 60,
                                        showBackground: false
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    name: this.recipe.name,
                                    colors: this.getRecipeGradient(),
                                    badgeSize: 60,
                                    showBackground: false
                                });
                            }
                        }, { name: "LetterAvatar" });
                    }
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 小标签作为角标并排显示
            Row.create();
            Row.debugLine("entry/src/main/ets/components/RecipeCard.ets(80:13)", "entry");
            // 小标签作为角标并排显示
            Row.padding({ left: 6, right: 6, top: 2, bottom: 2 });
            // 小标签作为角标并排显示
            Row.backgroundColor('#FF6B6B');
            // 小标签作为角标并排显示
            Row.borderRadius(10);
            // 小标签作为角标并排显示
            Row.margin({ left: 6 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getCornerLabel());
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(81:15)", "entry");
            Text.fontSize(10);
            Text.fontColor('#FFFFFF');
            Text.fontWeight(FontWeight.Medium);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        // 小标签作为角标并排显示
        Row.pop();
        // 紧凑模式：徽章与角标并排展示，避免空白占位与溢出
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 菜谱信息
            Column.create();
            Column.debugLine("entry/src/main/ets/components/RecipeCard.ets(96:11)", "entry");
            // 菜谱信息
            Column.alignItems(HorizontalAlign.Start);
            // 菜谱信息
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.recipe.name);
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(97:13)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#333333');
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.alignSelf(ItemAlign.Start);
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.recipe.description);
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(106:13)", "entry");
            Text.fontSize(12);
            Text.fontColor('#666666');
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.lineHeight(16);
            Text.alignSelf(ItemAlign.Start);
        }, Text);
        Text.pop();
        // 菜谱信息
        Column.pop();
        // 顶部图标和标题区域
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 信息标签行（可换行，避免在双列卡片中溢出）
            Flex.create({ wrap: FlexWrap.Wrap });
            Flex.debugLine("entry/src/main/ets/components/RecipeCard.ets(122:9)", "entry");
            // 信息标签行（可换行，避免在双列卡片中溢出）
            Flex.width('100%');
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 时间标签
            Row.create();
            Row.debugLine("entry/src/main/ets/components/RecipeCard.ets(124:11)", "entry");
            // 时间标签
            Row.padding({ left: 8, right: 8, top: 4, bottom: 4 });
            // 时间标签
            Row.backgroundColor('#F5F5F5');
            // 时间标签
            Row.borderRadius(12);
            // 时间标签
            Row.margin({ right: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('⏱️');
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(125:13)", "entry");
            Text.fontSize(12);
            Text.margin({ right: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.recipe.cookingTime}分钟`);
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(128:13)", "entry");
            Text.fontSize(11);
            Text.fontColor('#666666');
        }, Text);
        Text.pop();
        // 时间标签
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 难度标签
            Row.create();
            Row.debugLine("entry/src/main/ets/components/RecipeCard.ets(138:11)", "entry");
            // 难度标签
            Row.padding({ left: 8, right: 8, top: 4, bottom: 4 });
            // 难度标签
            Row.backgroundColor('#F5F5F5');
            // 难度标签
            Row.borderRadius(12);
            // 难度标签
            Row.margin({ right: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('📊');
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(139:13)", "entry");
            Text.fontSize(12);
            Text.margin({ right: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getDifficultyText(this.recipe.difficulty));
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(142:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(this.getDifficultyColor(this.recipe.difficulty));
            Text.fontWeight(FontWeight.Medium);
        }, Text);
        Text.pop();
        // 难度标签
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 卡路里标签
            Row.create();
            Row.debugLine("entry/src/main/ets/components/RecipeCard.ets(153:11)", "entry");
            // 卡路里标签
            Row.padding({ left: 8, right: 8, top: 4, bottom: 4 });
            // 卡路里标签
            Row.backgroundColor('#F5F5F5');
            // 卡路里标签
            Row.borderRadius(12);
            // 卡路里标签
            Row.margin({ right: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🔥');
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(154:13)", "entry");
            Text.fontSize(12);
            Text.margin({ right: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.recipe.nutrition.calories}卡`);
            Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(157:13)", "entry");
            Text.fontSize(11);
            Text.fontColor('#666666');
        }, Text);
        Text.pop();
        // 卡路里标签
        Row.pop();
        // 信息标签行（可换行，避免在双列卡片中溢出）
        Flex.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 标签区域
            if (this.recipe.tags.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Flex.create({ wrap: FlexWrap.Wrap });
                        Flex.debugLine("entry/src/main/ets/components/RecipeCard.ets(170:11)", "entry");
                        Flex.width('100%');
                        Flex.margin({ top: 8 });
                    }, Flex);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, tagIndex: number) => {
                            const tag = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(`#${tag}`);
                                Text.debugLine("entry/src/main/ets/components/RecipeCard.ets(172:15)", "entry");
                                Text.fontSize(10);
                                Text.fontColor('#888888');
                                Text.backgroundColor('#F0F0F0');
                                Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
                                Text.borderRadius(8);
                                Text.margin({ right: 6, bottom: 6 });
                                Text.maxLines(1);
                                Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.recipe.tags.slice(0, 3), forEachItemGenFunction, undefined, true, false);
                    }, ForEach);
                    ForEach.pop();
                    Flex.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        // 主要内容区域
        Column.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
