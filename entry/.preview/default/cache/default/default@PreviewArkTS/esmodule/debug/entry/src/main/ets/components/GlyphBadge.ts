if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface GlyphBadge_Params {
    glyph?: string;
    colors?: string[];
    badgeSize?: number;
    showBackground?: boolean;
}
export class GlyphBadge extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__glyph = new SynchedPropertySimpleOneWayPU(params.glyph, this, "glyph");
        this.__colors = new SynchedPropertyObjectOneWayPU(params.colors, this, "colors");
        this.__badgeSize = new SynchedPropertySimpleOneWayPU(params.badgeSize, this, "badgeSize");
        this.__showBackground = new SynchedPropertySimpleOneWayPU(params.showBackground, this, "showBackground");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: GlyphBadge_Params) {
        if (params.colors === undefined) {
            this.__colors.set(['#89F7FE', '#66A6FF']);
        }
        if (params.badgeSize === undefined) {
            this.__badgeSize.set(60);
        }
        if (params.showBackground === undefined) {
            this.__showBackground.set(false);
        }
    }
    updateStateVars(params: GlyphBadge_Params) {
        this.__glyph.reset(params.glyph);
        this.__colors.reset(params.colors);
        this.__badgeSize.reset(params.badgeSize);
        this.__showBackground.reset(params.showBackground);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__glyph.purgeDependencyOnElmtId(rmElmtId);
        this.__colors.purgeDependencyOnElmtId(rmElmtId);
        this.__badgeSize.purgeDependencyOnElmtId(rmElmtId);
        this.__showBackground.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__glyph.aboutToBeDeleted();
        this.__colors.aboutToBeDeleted();
        this.__badgeSize.aboutToBeDeleted();
        this.__showBackground.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __glyph: SynchedPropertySimpleOneWayPU<string>; // emoji 或文字
    get glyph() {
        return this.__glyph.get();
    }
    set glyph(newValue: string) {
        this.__glyph.set(newValue);
    }
    private __colors: SynchedPropertySimpleOneWayPU<string[]>;
    get colors() {
        return this.__colors.get();
    }
    set colors(newValue: string[]) {
        this.__colors.set(newValue);
    }
    private __badgeSize: SynchedPropertySimpleOneWayPU<number>; // 避免与框架通用属性 size 冲突
    get badgeSize() {
        return this.__badgeSize.get();
    }
    set badgeSize(newValue: number) {
        this.__badgeSize.set(newValue);
    }
    private __showBackground: SynchedPropertySimpleOneWayPU<boolean>; // 纯文字默认关闭背景
    get showBackground() {
        return this.__showBackground.get();
    }
    set showBackground(newValue: boolean) {
        this.__showBackground.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/components/GlyphBadge.ets(9:5)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.showBackground) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Circle.create();
                        Circle.debugLine("entry/src/main/ets/components/GlyphBadge.ets(11:9)", "entry");
                        Circle.width(this.badgeSize);
                        Circle.height(this.badgeSize);
                        Circle.fill(Color.Transparent);
                        Circle.linearGradient({
                            angle: 45,
                            colors: [[this.colors[0], 0.0], [this.colors[1], 1.0]]
                        });
                        Circle.shadow({
                            radius: 6,
                            color: '#20000000',
                            offsetX: 0,
                            offsetY: 2
                        });
                    }, Circle);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.glyph ?? '');
            Text.debugLine("entry/src/main/ets/components/GlyphBadge.ets(27:7)", "entry");
            Text.fontSize(this.showBackground ? this.badgeSize * 0.45 : 22);
            Text.fontColor(this.showBackground ? '#FFFFFF' : '#333333');
        }, Text);
        Text.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
