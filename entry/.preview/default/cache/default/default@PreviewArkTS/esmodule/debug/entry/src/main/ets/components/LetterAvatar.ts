if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LetterAvatar_Params {
    name?: string;
    badgeSize?: number;
    colors?: string[];
    showBackground?: boolean;
}
export class LetterAvatar extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__name = new SynchedPropertySimpleOneWayPU(params.name, this, "name");
        this.__badgeSize = new SynchedPropertySimpleOneWayPU(params.badgeSize, this, "badgeSize");
        this.__colors = new SynchedPropertyObjectOneWayPU(params.colors, this, "colors");
        this.__showBackground = new SynchedPropertySimpleOneWayPU(params.showBackground, this, "showBackground");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LetterAvatar_Params) {
        if (params.badgeSize === undefined) {
            this.__badgeSize.set(60);
        }
        if (params.colors === undefined) {
            this.__colors.set(['#FF9A9E', '#FECFEF']);
        }
        if (params.showBackground === undefined) {
            this.__showBackground.set(false);
        }
    }
    updateStateVars(params: LetterAvatar_Params) {
        this.__name.reset(params.name);
        this.__badgeSize.reset(params.badgeSize);
        this.__colors.reset(params.colors);
        this.__showBackground.reset(params.showBackground);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__name.purgeDependencyOnElmtId(rmElmtId);
        this.__badgeSize.purgeDependencyOnElmtId(rmElmtId);
        this.__colors.purgeDependencyOnElmtId(rmElmtId);
        this.__showBackground.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__name.aboutToBeDeleted();
        this.__badgeSize.aboutToBeDeleted();
        this.__colors.aboutToBeDeleted();
        this.__showBackground.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __name: SynchedPropertySimpleOneWayPU<string>;
    get name() {
        return this.__name.get();
    }
    set name(newValue: string) {
        this.__name.set(newValue);
    }
    private __badgeSize: SynchedPropertySimpleOneWayPU<number>; // 避免与框架通用属性 size 冲突
    get badgeSize() {
        return this.__badgeSize.get();
    }
    set badgeSize(newValue: number) {
        this.__badgeSize.set(newValue);
    }
    private __colors: SynchedPropertySimpleOneWayPU<string[]>;
    get colors() {
        return this.__colors.get();
    }
    set colors(newValue: string[]) {
        this.__colors.set(newValue);
    }
    private __showBackground: SynchedPropertySimpleOneWayPU<boolean>; // 纯文字默认关闭背景
    get showBackground() {
        return this.__showBackground.get();
    }
    set showBackground(newValue: boolean) {
        this.__showBackground.set(newValue);
    }
    private getInitial(): string {
        const n = this.name?.trim();
        return n && n.length > 0 ? n[0] : '·';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/components/LetterAvatar.ets(14:5)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.showBackground) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Circle.create();
                        Circle.debugLine("entry/src/main/ets/components/LetterAvatar.ets(16:9)", "entry");
                        Circle.width(this.badgeSize);
                        Circle.height(this.badgeSize);
                        Circle.fill(Color.Transparent);
                        Circle.linearGradient({
                            angle: 135,
                            colors: [[this.colors[0], 0.0], [this.colors[1], 1.0]]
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
            Text.create(this.getInitial());
            Text.debugLine("entry/src/main/ets/components/LetterAvatar.ets(26:7)", "entry");
            Text.fontSize(this.showBackground ? this.badgeSize * 0.5 : 20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(this.showBackground ? '#FFFFFF' : '#333333');
        }, Text);
        Text.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
