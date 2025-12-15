if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface GradientBackground_Params {
    colors?: string[];
    angle?: number;
}
export class GradientBackground extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__colors = new SynchedPropertyObjectOneWayPU(params.colors, this, "colors");
        this.__angle = new SynchedPropertySimpleOneWayPU(params.angle, this, "angle");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: GradientBackground_Params) {
        if (params.colors === undefined) {
            this.__colors.set(['#667eea', '#764ba2']);
        }
        if (params.angle === undefined) {
            this.__angle.set(135);
        }
    }
    updateStateVars(params: GradientBackground_Params) {
        this.__colors.reset(params.colors);
        this.__angle.reset(params.angle);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__colors.purgeDependencyOnElmtId(rmElmtId);
        this.__angle.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__colors.aboutToBeDeleted();
        this.__angle.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __colors: SynchedPropertySimpleOneWayPU<string[]>;
    get colors() {
        return this.__colors.get();
    }
    set colors(newValue: string[]) {
        this.__colors.set(newValue);
    }
    private __angle: SynchedPropertySimpleOneWayPU<number>;
    get angle() {
        return this.__angle.get();
    }
    set angle(newValue: number) {
        this.__angle.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/components/GradientBackground.ets(10:5)", "entry");
            Stack.width('100%');
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 主渐变背景
            Column.create();
            Column.debugLine("entry/src/main/ets/components/GradientBackground.ets(12:7)", "entry");
            // 主渐变背景
            Column.width('100%');
            // 主渐变背景
            Column.height('100%');
            // 主渐变背景
            Column.linearGradient({
                angle: this.angle,
                colors: this.colors.map((color, index) => [color, index / (this.colors.length - 1)])
            });
        }, Column);
        // 主渐变背景
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 装饰性图案
            Stack.create();
            Stack.debugLine("entry/src/main/ets/components/GradientBackground.ets(21:7)", "entry");
            // 装饰性图案
            Stack.width('100%');
            // 装饰性图案
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 大圆形装饰
            Circle.create();
            Circle.debugLine("entry/src/main/ets/components/GradientBackground.ets(23:9)", "entry");
            // 大圆形装饰
            Circle.width(200);
            // 大圆形装饰
            Circle.height(200);
            // 大圆形装饰
            Circle.fill('#FFFFFF');
            // 大圆形装饰
            Circle.opacity(0.05);
            // 大圆形装饰
            Circle.position({ x: -50, y: -50 });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.debugLine("entry/src/main/ets/components/GradientBackground.ets(30:9)", "entry");
            Circle.width(150);
            Circle.height(150);
            Circle.fill('#FFFFFF');
            Circle.opacity(0.08);
            Circle.position({ x: '80%', y: '20%' });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.debugLine("entry/src/main/ets/components/GradientBackground.ets(37:9)", "entry");
            Circle.width(100);
            Circle.height(100);
            Circle.fill('#FFFFFF');
            Circle.opacity(0.06);
            Circle.position({ x: '70%', y: '70%' });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 小装饰点
            Circle.create();
            Circle.debugLine("entry/src/main/ets/components/GradientBackground.ets(45:9)", "entry");
            // 小装饰点
            Circle.width(20);
            // 小装饰点
            Circle.height(20);
            // 小装饰点
            Circle.fill('#FFFFFF');
            // 小装饰点
            Circle.opacity(0.15);
            // 小装饰点
            Circle.position({ x: '20%', y: '30%' });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.debugLine("entry/src/main/ets/components/GradientBackground.ets(52:9)", "entry");
            Circle.width(15);
            Circle.height(15);
            Circle.fill('#FFFFFF');
            Circle.opacity(0.12);
            Circle.position({ x: '60%', y: '50%' });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.debugLine("entry/src/main/ets/components/GradientBackground.ets(59:9)", "entry");
            Circle.width(25);
            Circle.height(25);
            Circle.fill('#FFFFFF');
            Circle.opacity(0.1);
            Circle.position({ x: '30%', y: '80%' });
        }, Circle);
        // 装饰性图案
        Stack.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
/**
 * 预定义的渐变主题
 */
export class GradientThemes {
    static readonly WARM = ['#FF9A9E', '#FECFEF', '#FECFEF'];
    static readonly COOL = ['#A8EDEA', '#FED6E3', '#D299C2'];
    static readonly OCEAN = ['#89F7FE', '#66A6FF', '#667eea'];
    static readonly SUNSET = ['#FFE53B', '#FF2525', '#FF9A9E'];
    static readonly PURPLE = ['#21D4FD', '#B721FF', '#667eea'];
    static readonly FRESH = ['#43e97b', '#38f9d7', '#A8EDEA'];
    static readonly FIRE = ['#fa709a', '#fee140', '#FFE53B'];
    static readonly SOFT = ['#a8edea', '#fed6e3', '#ffecd2'];
}
