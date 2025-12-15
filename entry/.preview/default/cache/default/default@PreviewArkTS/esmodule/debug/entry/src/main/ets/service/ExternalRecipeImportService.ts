import http from "@ohos:net.http";
import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Recipe, Nutrition } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
/**
 * 外部菜谱导入服务：从美食天下零食频道抓取部分菜谱到本地内存
 * 注意：HTML结构可能变化，解析逻辑做了基本容错处理
 */
export class ExternalRecipeImportService {
    private client = http.createHttp();
    /**
     * 从美食天下零食精选页抓取菜谱
     * 示例来源：https://home.meishichina.com/recipe/lingshi/elite/
     */
    async fetchSnacksFromMeishichina(limit: number = 12): Promise<Recipe[]> {
        const url = 'https://home.meishichina.com/recipe/lingshi/elite/';
        try {
            const res = await this.client.request(url, {
                method: http.RequestMethod.GET,
                header: {
                    'User-Agent': 'HarmonyOS-App',
                    'Accept': 'text/html,application/xhtml+xml'
                }
            });
            const html = String(res.result ?? '');
            if (!html) {
                return [];
            }
            // 粗略解析：捕获包含链接、标题、图片的卡片区块
            // 该站点常见结构：<a href="/recipe-xxxxx.html" title="...">标题</a> 与 <img src="..." alt="...">
            const itemRegex = /<a[^>]*href="(https?:\/\/[^"\s]+|\/recipe-[^"\s]+\.html)"[^>]*title="([^"]+)"[^>]*>[^<]*<\/a>[\s\S]*?<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/gi;
            const results: Recipe[] = [];
            let match: RegExpExecArray | null;
            let idCounter = 1000;
            while ((match = itemRegex.exec(html)) && results.length < limit) {
                const href = match[1];
                const title = sanitizeText(match[2]);
                const img = match[3];
                const alt = sanitizeText(match[4]);
                const recipe: Recipe = {
                    id: String(idCounter++),
                    name: title || alt || '零食',
                    cuisineType: CuisineType.SNACKS,
                    description: alt || '来自美食天下零食精选',
                    image: img || '🍪',
                    cookingTime: 10,
                    difficulty: 'easy',
                    ingredients: [],
                    steps: [],
                    nutrition: { calories: 220, protein: 4, carbs: 30, fat: 8 } as Nutrition,
                    tags: ['零食', '网络', '美食天下', href]
                };
                results.push(recipe);
            }
            return results;
        }
        catch (e) {
            console.error('fetchSnacksFromMeishichina failed:', e);
            return [];
        }
    }
    /**
     * 从美食天下饮品/奶茶精选页抓取菜谱
     * 参考：https://home.meishichina.com/recipe/yinpin/elite/
     */
    async fetchDrinksFromMeishichina(limit: number = 12): Promise<Recipe[]> {
        const url = 'https://home.meishichina.com/recipe/yinpin/elite/';
        try {
            const res = await this.client.request(url, {
                method: http.RequestMethod.GET,
                header: {
                    'User-Agent': 'HarmonyOS-App',
                    'Accept': 'text/html,application/xhtml+xml'
                }
            });
            const html = String(res.result ?? '');
            if (!html) {
                return [];
            }
            const itemRegex = /<a[^>]*href="(https?:\/\/[^"\s]+|\/recipe-[^"\s]+\.html)"[^>]*title="([^"]+)"[^>]*>[^<]*<\/a>[\s\S]*?<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/gi;
            const results: Recipe[] = [];
            let match: RegExpExecArray | null;
            let idCounter = 2000;
            while ((match = itemRegex.exec(html)) && results.length < limit) {
                const href = match[1];
                const title = sanitizeText(match[2]);
                const img = match[3];
                const alt = sanitizeText(match[4]);
                const recipe: Recipe = {
                    id: String(idCounter++),
                    name: title || alt || '饮品/奶茶',
                    cuisineType: CuisineType.DRINKS,
                    description: alt || '来自美食天下饮品精选',
                    image: img || '🧋',
                    cookingTime: 5,
                    difficulty: 'easy',
                    ingredients: [],
                    steps: [],
                    nutrition: { calories: 150, protein: 3, carbs: 25, fat: 3 } as Nutrition,
                    tags: ['饮品', '奶茶', '美食天下', href]
                };
                results.push(recipe);
            }
            return results;
        }
        catch (e) {
            console.error('fetchDrinksFromMeishichina failed:', e);
            return [];
        }
    }
    /**
     * 抓取多个饮品/奶茶子频道的列表页，聚合为饮品菜谱
     */
    async fetchDrinksFromChannels(urls: string[], limitPerChannel: number = 12): Promise<Recipe[]> {
        const results: Recipe[] = [];
        const seenNames = new Set<string>();
        let idCounter = 3000;
        for (const url of urls) {
            try {
                const res = await this.client.request(url, {
                    method: http.RequestMethod.GET,
                    header: {
                        'User-Agent': 'HarmonyOS-App',
                        'Accept': 'text/html,application/xhtml+xml'
                    }
                });
                const html = String(res.result ?? '');
                if (!html) {
                    continue;
                }
                const itemRegex = /<a[^>]*href="(https?:\/\/[^"\s]+|\/recipe-[^"\s]+\.html)"[^>]*title="([^"]+)"[^>]*>[^<]*<\/a>[\s\S]*?<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/gi;
                let match: RegExpExecArray | null;
                let channelCount = 0;
                while ((match = itemRegex.exec(html)) && channelCount < limitPerChannel) {
                    const href = match[1];
                    const title = sanitizeText(match[2]);
                    const img = match[3];
                    const alt = sanitizeText(match[4]);
                    const name = title || alt || '饮品/奶茶';
                    if (seenNames.has(name)) {
                        continue;
                    }
                    seenNames.add(name);
                    const recipe: Recipe = {
                        id: String(idCounter++),
                        name,
                        cuisineType: CuisineType.DRINKS,
                        description: alt || '来自美食天下饮品频道',
                        image: img || '🧋',
                        cookingTime: 5,
                        difficulty: 'easy',
                        ingredients: [],
                        steps: [],
                        nutrition: { calories: 150, protein: 3, carbs: 25, fat: 3 } as Nutrition,
                        tags: ['饮品', '奶茶', '美食天下', href]
                    };
                    results.push(recipe);
                    channelCount++;
                }
            }
            catch (e) {
                console.error('fetchDrinksFromChannels failed for', url, e);
            }
        }
        return results;
    }
}
function sanitizeText(text: string): string {
    return String(text || '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .trim();
}
