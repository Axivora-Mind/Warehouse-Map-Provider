/** Warehouse Map - type definitions. Works with  import WarehouseMap from '@axivora-mind/warehouse-map'  (esModuleInterop) or the global WarehouseMap. */
declare class WarehouseMap {
  constructor(container: HTMLElement, options?: WarehouseMap.Options);
  static mount(container: HTMLElement, options?: WarehouseMap.Options): Promise<WarehouseMap>;
  static readonly DEFAULT_SHOW: Record<WarehouseMap.ShowKey, boolean>;
  static readonly LEVELS: Record<string, { c: string; n: string; d: string }>;
  static level(quantity: number, capacity: number): 'full' | 'half' | 'low' | 'critical' | 'empty';

  readonly theme: 'light' | 'dark';
  readonly wh: WarehouseMap.Warehouse;

  on(event: 'bayclick', fn: (bay: { code: string; rack: string; bay: number }) => void): this;
  on(event: 'warehouse', fn: (code: string) => void): this;
  on(event: 'theme', fn: (theme: 'light' | 'dark') => void): this;
  on(event: 'live', fn: (snapshot: WarehouseMap.Snapshot) => void): this;
  on(event: 'status', fn: (online: boolean) => void): this;
  on(event: 'select', fn: (entity: (WarehouseMap.Entity & { _kind: WarehouseMap.NavKind }) | null) => void): this;
  on(event: 'drive', fn: (driving: boolean) => void): this;
  setNavigation(nav: { routeLine?: WarehouseMap.NavTarget; drive?: WarehouseMap.NavTarget; pickCard?: WarehouseMap.NavTarget; driveCamera?: 'perspective' | 'oblique'; unit?: string | null; autoDrive?: boolean; driveTilt?: number; voice?: boolean; voiceLang?: string; voiceGender?: 'female' | 'male'; voiceName?: string | null }): this;
  select(id: string, kind?: 'w' | 'v'): this;
  clearSelection(): this;
  drive(id?: string, kind?: 'w' | 'v'): this;
  stopDrive(): this;
  readonly driving: { id: string; k: string } | null;
  setShow(show: Partial<Record<WarehouseMap.ShowKey, boolean>>): this;
  getShow(): Record<WarehouseMap.ShowKey, boolean>;
  setTheme(theme: 'light' | 'dark' | 'auto'): this;
  getTheme(): 'light' | 'dark';
  setColorMode(mode: 'type' | 'stock'): this;
  setEntityMode(mode: 'both' | 'auto'): this;
  setStroke(stroke: Partial<{ outline: number; lane: number; bay: number; grid: number; hit: number }>): this;
  setWarehouse(code: string): this;
  update(snapshot: WarehouseMap.Snapshot): void;
  setFill(fill: Record<string, WarehouseMap.BayFill>): this;
  highlight(bayCodes: string[]): this;
  focusAt(x: number, y: number, widthMetres?: number): this;
  fit(): void;
  connect(): this;
  disconnect(): this;
  destroy(): void;
}

declare namespace WarehouseMap {
  type ShowKey =
    | 'header' | 'title' | 'warehouseSelect' | 'floor' | 'pills' | 'workersPill' | 'vehiclesPill' | 'alertsPill' | 'liveBadge'
    | 'legend' | 'scaleBar' | 'layerButtons' | 'zoomButtons' | 'themeButton'
    | 'zones' | 'aisles' | 'gates' | 'gateBadges' | 'rackLabels' | 'stations' | 'chargers' | 'parking' | 'cartStands' | 'carts'
    | 'restRooms' | 'packStations' | 'driverNames' | 'grid' | 'routeLine' | 'navCard' | 'driveCards' | 'driveStats' | 'pickCard' | 'trafficWarning' | 'badges' | 'batchNumbers' | 'employeeCard' | 'voiceButton' | 'vehicles' | 'workers' | 'loadLabels' | 'alertBadges' | 'picks'
    | 'tooltip' | 'tipCapacity' | 'tipBinGrid' | 'tipMovements' | 'tipItems' | 'tipGates' | 'tipVehicles' | 'tipNextPick';

  interface Options {
    baseUrl?: string;                 // server that provides /api/*  ('' = same origin)
    warehouse?: string;               // warehouse code to open
    theme?: 'light' | 'dark' | 'auto';
    rememberTheme?: boolean;
    colorMode?: 'type' | 'stock';
    entities?: 'both' | 'auto';
    show?: Partial<Record<ShowKey, boolean>>;
    stroke?: Partial<{ outline: number; lane: number; bay: number; grid: number; hit: number }>;
    font?: string;
    loadFont?: boolean;
    live?: boolean;                   // false: no stream, call update() yourself
    leftHand?: 0 | 1;
    laneOffset?: number;
    data?: { warehouses: Warehouse[]; rackTypes: RackType[]; items: Item[] };
    routeLine?: NavTarget;            // who gets a route line when clicked: true, false, 'employee' | 'forklift' | 'robot' or a list
    drive?: NavTarget;                // who can be followed in drive mode (same values)
    driveViewM?: number;              // metres across the screen in drive mode (default 40)
    view?: 'manager' | 'employee' | 'forklift' | 'robot';   // ready-made screen: 'manager' = everything; the others = the screen of one unit (see unit)
    unit?: string;                    // the unit to follow: id, code, or the code of the employee who drives a forklift
    autoDrive?: boolean;              // start drive mode on that unit (default true for employee / forklift / robot views)
    pickCard?: NavTarget;             // show the pick card (item, place, next item, Picked button) for these kinds (default false; true in the views)
    pickPost?: boolean;               // the Picked button posts to /api/picks/picked (default true; false = only the 'picked' event)
    apiKey?: string; headers?: Record<string, string>;      // sent with that post
    driveCamera?: 'perspective' | 'oblique';   // 'perspective' = real 3D camera (default); 'oblique' = 2D squash, always razor sharp
    driveTilt?: number;               // 3D camera tilt in drive mode, degrees 0-70 (default 50; 0 = flat)
    voice?: boolean;                  // spoken directions in drive mode (default true; the user can mute them)
    voiceLang?: string;               // language of the voice, e.g. 'en-US' (default)
    voiceGender?: 'female' | 'male';  // woman or man voice (default 'female'); the server settings (ui) are the first arrangement
    voiceName?: string;               // an exact voice of the device (overrides voiceGender)
    tooltip?: (info: { kind: string; [k: string]: any }, html: string) => string | void;
  }

  type NavKind = 'employee' | 'forklift' | 'robot';
  type NavTarget = boolean | 'all' | NavKind | NavKind[];
  interface PickBrief { id: string; sku: string; item: string; qty: number; location: string; x: number; y: number; status: string; orderNo?: string; batchNo?: string }
  interface RackType { type: string; name: string; color: string }
  interface Item { sku: string; name: string; category?: string }
  interface Bay { bay: number; col: number; row: number; x: number; y: number; w: number; h: number }
  interface Rack {
    id: string; type: string; position: { x: number; y: number }; size: { w: number; h: number };
    grid: { cols: number; rows: number }; bay: { w: number; h: number }; bays: number; shelves: number; bins: number;
    bounds: { x1: number; y1: number; x2: number; y2: number; cx: number; cy: number };
    corners: number[][]; orientation: 'horizontal' | 'vertical'; zone: string; bayList: Bay[];
  }
  interface Warehouse {
    code: string; name: string; floor: string; size: { w: number; h: number }; areaM2: number; shape: string;
    outline: number[][]; zones: any[]; lanes: any[]; docks: any[]; spots: any[]; racks: Rack[];
    totals: { racks: number; bays: number; bins: number; filledBins: number; emptyBins: number };
    parking?: any[]; restRooms?: any[]; packStations?: any[]; cartStands?: any[]; country?: string;
  }

  interface Task { sku?: string; item?: string; qty?: number; location?: string; step?: string; status?: string }
  interface Entity {
    id: string; x: number; y: number; type?: 'forklift' | 'agv' | 'worker'; status?: string; code?: string; name?: string;
    label?: string | number; task?: Task | null; battery?: number; state?: string; mode?: string; model?: string;
    heading?: number;                                    // degrees, 0 = up, 90 = right
    next?: PickBrief; queue?: PickBrief[]; carrying?: number;   // next item to pick, the rest of the batch, items already collected
    route?: number[][]; distanceM?: number; etaSeconds?: number; // the line to follow (metres)
    alert?: boolean; alertMsg?: string; operator?: { code: string; name: string; role?: string; shift?: string; phone?: string } | null;
    role?: string; shift?: string; phone?: string;      // employees: role, shift and mobile number
    batch?: { no: string; size: number; done: number };   // the batch this unit is working on (batch number, items in it, items already collected)
    order?: string;                                       // order number (for rows you send yourself)
    badge?: string | { text: string; color?: string };    // identity badge drawn above the marker (max 14 characters)
  }
  interface Snapshot {
    warehouse?: string; vehicles?: Entity[]; workers?: Entity[]; carts?: any[]; gates?: any[]; picks?: any[]; alerts?: any[];
    traffic?: { country?: string; leftHand: 0 | 1 }; stats?: { employees?: number; [k: string]: any }; fillVer?: number;
  }
  interface BayFill { q: number; cap: number; used: number; sold: number; ret: number; adj: number; bins: number[][]; items: [string, number][] }
}

export = WarehouseMap;
export as namespace WarehouseMap;
