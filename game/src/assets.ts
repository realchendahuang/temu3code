export type AssetKey =
  | 'map-meadow'
  | 'map-bridge'
  | 'map-furnace'
  | 'map-studio'
  | 'map-court'
  | 'map-yacht'
  | 'map-moon'
  | 'map-meta'
  | 'map-casino'
  | 'map-olympus'
  | 'map-arctic'
  | 'map-blackhole'
  | 'castle-t3'
  | 'tower-barracks'
  | 'tower-archer'
  | 'tower-mage'
  | 'tower-artillery'
  | 'tower-beacon'
  | 'hero-rage'
  | 'hero-vip'
  | 'hero-queen'
  | 'hero-intern'
  | 'hero-bot'
  | 'hero-whale'
  | 'guard-fan'
  | 'vip-exec'
  | 'enemy-dev'
  | 'enemy-fork'
  | 'enemy-auditor'
  | 'enemy-veteran'
  | 'enemy-blogger'
  | 'enemy-sniffer'
  | 'enemy-gdpr'
  | 'enemy-troll'
  | 'enemy-lawyer'
  | 'enemy-streamer'
  | 'enemy-judge'
  | 'enemy-shark'
  | 'enemy-drone'
  | 'enemy-orbital'
  | 'enemy-algo'
  | 'enemy-stealth'
  | 'enemy-tanker'
  | 'enemy-dealer'
  | 'enemy-titan'
  | 'enemy-taxman'
  | 'enemy-omega'
  | 'hero-rage-walk'
  | 'hero-vip-walk'
  | 'hero-queen-walk'
  | 'hero-intern-walk'
  | 'hero-bot-walk'
  | 'hero-whale-walk'
  | 'guard-fan-walk'
  | 'vip-exec-walk'
  | 'enemy-dev-walk'
  | 'enemy-fork-walk'
  | 'enemy-auditor-walk'
  | 'enemy-veteran-walk'
  | 'enemy-blogger-walk'
  | 'enemy-sniffer-walk'
  | 'enemy-gdpr-walk'
  | 'enemy-troll-walk'
  | 'enemy-lawyer-walk'
  | 'enemy-streamer-walk'
  | 'enemy-judge-walk'
  | 'enemy-shark-walk'
  | 'enemy-drone-walk'
  | 'enemy-orbital-walk'
  | 'enemy-algo-walk'
  | 'enemy-stealth-walk'
  | 'enemy-tanker-walk'
  | 'enemy-dealer-walk'
  | 'enemy-titan-walk'
  | 'enemy-taxman-walk'
  | 'enemy-omega-walk';

const ALL_KEYS: AssetKey[] = [
  'map-meadow',
  'map-bridge',
  'map-furnace',
  'map-studio',
  'map-court',
  'map-yacht',
  'map-moon',
  'map-meta',
  'map-casino',
  'map-olympus',
  'map-arctic',
  'map-blackhole',
  'castle-t3',
  'tower-barracks',
  'tower-archer',
  'tower-mage',
  'tower-artillery',
  'tower-beacon',
  'hero-rage',
  'hero-vip',
  'hero-queen',
  'hero-intern',
  'hero-bot',
  'hero-whale',
  'guard-fan',
  'vip-exec',
  'enemy-dev',
  'enemy-fork',
  'enemy-auditor',
  'enemy-veteran',
  'enemy-blogger',
  'enemy-sniffer',
  'enemy-gdpr',
  'enemy-troll',
  'enemy-lawyer',
  'enemy-streamer',
  'enemy-judge',
  'enemy-shark',
  'enemy-drone',
  'enemy-orbital',
  'enemy-algo',
  'enemy-stealth',
  'enemy-tanker',
  'enemy-dealer',
  'enemy-titan',
  'enemy-taxman',
  'enemy-omega',
  'hero-rage-walk',
  'hero-vip-walk',
  'hero-queen-walk',
  'hero-intern-walk',
  'hero-bot-walk',
  'hero-whale-walk',
  'guard-fan-walk',
  'vip-exec-walk',
  'enemy-dev-walk',
  'enemy-fork-walk',
  'enemy-auditor-walk',
  'enemy-veteran-walk',
  'enemy-blogger-walk',
  'enemy-sniffer-walk',
  'enemy-gdpr-walk',
  'enemy-troll-walk',
  'enemy-lawyer-walk',
  'enemy-streamer-walk',
  'enemy-judge-walk',
  'enemy-shark-walk',
  'enemy-drone-walk',
  'enemy-orbital-walk',
  'enemy-algo-walk',
  'enemy-stealth-walk',
  'enemy-tanker-walk',
  'enemy-dealer-walk',
  'enemy-titan-walk',
  'enemy-taxman-walk',
  'enemy-omega-walk',
];

class AssetStore {
  private images = new Map<AssetKey, HTMLImageElement>();
  public loadedCount = 0;
  public totalCount = ALL_KEYS.length;

  loadAll(): Promise<void> {
    return Promise.all(
      ALL_KEYS.map(
        (key) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.decoding = 'async';
            img.onload = () => {
              this.images.set(key, img);
              this.loadedCount++;
              resolve();
            };
            img.onerror = () => {
              this.loadedCount++;
              resolve();
            };
            img.src = `./assets/${key}.webp`;
          })
      )
    ).then(() => undefined);
  }

  get(key: AssetKey): HTMLImageElement | null {
    return this.images.get(key) ?? null;
  }
}

export const assets = new AssetStore();
