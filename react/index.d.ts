import * as React from 'react';
import WarehouseMap = require('../types/index');

export interface WarehouseViewProps {
  baseUrl?: string;
  warehouse?: string;
  theme?: 'light' | 'dark' | 'auto';
  colorMode?: 'type' | 'stock';
  entities?: 'both' | 'auto';
  routeLine?: WarehouseMap.NavTarget;   // true | false | 'employee' | 'forklift' | 'robot' | a list
  drive?: WarehouseMap.NavTarget;
  driveViewM?: number;
  view?: 'manager' | 'employee' | 'forklift' | 'robot';
  unit?: string;        // id or code of the unit to follow
  autoDrive?: boolean;
  pickCard?: WarehouseMap.NavTarget;
  pickPost?: boolean;
  apiKey?: string;
  onPicked?: (pack: { orderNo?: string | null; batchNo?: string | null; id: string; sku?: string; item?: string; qty?: number; location?: string; warehouse: string; entityId: string; kind: string; at: string }) => void;
  onPickResult?: (res: { ok: boolean; status: number; json: any; pick: any }) => void;
  driveCamera?: 'perspective' | 'oblique';
  driveTilt?: number;   // 3D tilt in drive mode, degrees (0 = flat)
  voice?: boolean;      // spoken directions in drive mode
  voiceLang?: string;
  voiceGender?: 'female' | 'male';
  voiceName?: string;
  onSelect?: (entity: WarehouseMap.Entity | null) => void;
  onDrive?: (driving: boolean) => void;
  show?: Partial<Record<WarehouseMap.ShowKey, boolean>>;
  options?: WarehouseMap.Options;
  className?: string;
  style?: React.CSSProperties;
  onReady?: (map: WarehouseMap) => void;
  onBayClick?: (bay: { code: string }) => void;
  onWarehouseChange?: (code: string) => void;
  onThemeChange?: (theme: 'light' | 'dark') => void;
  onLive?: (snapshot: WarehouseMap.Snapshot) => void;
  onError?: (error: Error) => void;
}
export function WarehouseView(props: WarehouseViewProps): React.ReactElement;
export { WarehouseMap };
export default WarehouseView;
