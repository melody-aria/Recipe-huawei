if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface CuisineIcon_Params {
    cuisineType?: CuisineType;
    iconSize?: number;
}
import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import { GlyphBadge } from "@normalized:N&&&entry/src/main/ets/components/GlyphBadge&";
import { LetterAvatar } from "@normalized:N&&&entry/src/main/ets/components/LetterAvatar&";
class CuisineIconConfig {
    icon: string = '';
    colors: CuisineColors = new CuisineColors();
}
class CuisineColors {
    start: string = '';
    end: string = '';
}
class CuisineConfigMap {
    static getConfig(cuisine: string): CuisineIconConfig {
        const configs = new Map<string, CuisineIconConfig>();
        const chuanCai = new CuisineIconConfig();
        chuanCai.icon = '🌶️';
        chuanCai.colors.start = '#FF6B6B';
        chuanCai.colors.end = '#FF8E53';
        configs.set('川菜', chuanCai);
        const yueCai = new CuisineIconConfig();
        yueCai.icon = '🦐';
        yueCai.colors.start = '#4ECDC4';
        yueCai.colors.end = '#44A08D';
        configs.set('粤菜', yueCai);
        const luCai = new CuisineIconConfig();
        luCai.icon = '🥟';
        luCai.colors.start = '#A8E6CF';
        luCai.colors.end = '#7FCDCD';
        configs.set('鲁菜', luCai);
        const suCai = new CuisineIconConfig();
        suCai.icon = '🐟';
        suCai.colors.start = '#FFD93D';
        suCai.colors.end = '#FF6B6B';
        configs.set('苏菜', suCai);
        const zheCai = new CuisineIconConfig();
        zheCai.icon = '🦀';
        zheCai.colors.start = '#6C5CE7';
        zheCai.colors.end = '#A29BFE';
        configs.set('浙菜', zheCai);
        const minCai = new CuisineIconConfig();
        minCai.icon = '🐠';
        minCai.colors.start = '#FD79A8';
        minCai.colors.end = '#FDCB6E';
        configs.set('闽菜', minCai);
        const xiangCai = new CuisineIconConfig();
        xiangCai.icon = '🌶️';
        xiangCai.colors.start = '#E17055';
        xiangCai.colors.end = '#FDCB6E';
        configs.set('湘菜', xiangCai);
        const huiCai = new CuisineIconConfig();
        huiCai.icon = '🍄';
        huiCai.colors.start = '#00B894';
        huiCai.colors.end = '#00CEC9';
        configs.set('徽菜', huiCai);
        const other = new CuisineIconConfig();
        other.icon = '🍽️';
        other.colors.start = '#74B9FF';
        other.colors.end = '#0984E3';
        configs.set('其他', other);
        return configs.get(cuisine) || configs.get('其他')!;
    }
}
interface IconData {
    colors: string[];
}
export class CuisineIcon extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__cuisineType = new SynchedPropertySimpleOneWayPU(params.cuisineType, this, "cuisineType");
        this.__iconSize = new SynchedPropertySimpleOneWayPU(params.iconSize, this, "iconSize");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: CuisineIcon_Params) {
        if (params.iconSize === undefined) {
            this.__iconSize.set(48);
        }
    }
    updateStateVars(params: CuisineIcon_Params) {
        this.__cuisineType.reset(params.cuisineType);
        this.__iconSize.reset(params.iconSize);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__cuisineType.purgeDependencyOnElmtId(rmElmtId);
        this.__iconSize.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__cuisineType.aboutToBeDeleted();
        this.__iconSize.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __cuisineType: SynchedPropertySimpleOneWayPU<CuisineType>;
    get cuisineType() {
        return this.__cuisineType.get();
    }
    set cuisineType(newValue: CuisineType) {
        this.__cuisineType.set(newValue);
    }
    private __iconSize: SynchedPropertySimpleOneWayPU<number>;
    get iconSize() {
        return this.__iconSize.get();
    }
    set iconSize(newValue: number) {
        this.__iconSize.set(newValue);
    }
    private getIconData(type: CuisineType): IconData {
        const cuisineName = this.getCuisineName(type);
        const config = CuisineConfigMap.getConfig(cuisineName);
        return {
            colors: [config.colors.start, config.colors.end]
        };
    }
    private getCuisineName(type: CuisineType): string {
        switch (type) {
            case CuisineType.SICHUAN: return '川菜';
            case CuisineType.CANTONESE: return '粤菜';
            case CuisineType.SHANDONG: return '鲁菜';
            case CuisineType.JIANGSU: return '苏菜';
            case CuisineType.ZHEJIANG: return '浙菜';
            case CuisineType.FUJIAN: return '闽菜';
            case CuisineType.HUNAN: return '湘菜';
            case CuisineType.ANHUI: return '徽菜';
            default: return '其他';
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 统一使用纯组件徽章展示
            if (this.getEmojiForCuisine(this.cuisineType)?.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new GlyphBadge(this, {
                                    glyph: this.getEmojiForCuisine(this.cuisineType),
                                    colors: this.getIconData(this.cuisineType).colors,
                                    badgeSize: this.iconSize,
                                    showBackground: false
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/components/CuisineIcon.ets", line: 114, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        glyph: this.getEmojiForCuisine(this.cuisineType),
                                        colors: this.getIconData(this.cuisineType).colors,
                                        badgeSize: this.iconSize,
                                        showBackground: false
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    glyph: this.getEmojiForCuisine(this.cuisineType),
                                    colors: this.getIconData(this.cuisineType).colors,
                                    badgeSize: this.iconSize,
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
                                    name: this.getCuisineName(this.cuisineType),
                                    colors: this.getIconData(this.cuisineType).colors,
                                    badgeSize: this.iconSize,
                                    showBackground: false
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/components/CuisineIcon.ets", line: 121, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        name: this.getCuisineName(this.cuisineType),
                                        colors: this.getIconData(this.cuisineType).colors,
                                        badgeSize: this.iconSize,
                                        showBackground: false
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    name: this.getCuisineName(this.cuisineType),
                                    colors: this.getIconData(this.cuisineType).colors,
                                    badgeSize: this.iconSize,
                                    showBackground: false
                                });
                            }
                        }, { name: "LetterAvatar" });
                    }
                });
            }
        }, If);
        If.pop();
    }
    private getEmojiForCuisine(type: CuisineType): string {
        const cuisineName = this.getCuisineName(type);
        const config = CuisineConfigMap.getConfig(cuisineName);
        return config.icon;
    }
    rerender() {
        this.updateDirtyElements();
    }
}
