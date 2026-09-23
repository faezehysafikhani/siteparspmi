import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Cpu,
  Database,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  HardDrive,
  Activity,
  Layers,
  Server,
  Network,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface ServerTableRow {
  label: string;
  value: string | string[];
}

interface ServerTableBlock {
  roleTitle: string;
  badge?: {
    label: string;
    type: 'min' | 'optimum';
  };
  subtitle?: string;
  rows: ServerTableRow[];
}

interface UserRangeData {
  id: string;
  labelFa: string;
  labelEn: string;
  tablesFa: ServerTableBlock[];
  tablesEn: ServerTableBlock[];
}

const userRangesData: UserRangeData[] = [
  // 1. 10 تا 50 کاربر
  {
    id: '10-50',
    labelFa: '10 تا 50 کاربر',
    labelEn: '10–50 Users',
    tablesFa: [
      {
        roleTitle: 'Server / Infrastructure Requirements',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.8 GHz 64-bit processor' },
          { label: 'RAM', value: '12 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 100 Mbps' },
          { label: 'FAX MODEM', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server / Infrastructure Requirements',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.8 GHz 64-bit processor' },
          { label: 'RAM', value: '12 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 100 Mbps' },
          { label: 'FAX MODEM', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
  },

  // 2. 50 تا 100 کاربر
  {
    id: '50-100',
    labelFa: '50 تا 100 کاربر',
    labelEn: '50–100 Users',
    tablesFa: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz 64-bit processor (one Socket)' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 100 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation / Application',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz 64-bit processor (one Socket)' },
          { label: 'RAM', value: '8 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
      {
        roleTitle: 'Server Database',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '16 Core CPU – minimum 2.4 GHz & 8 MB Cache (Two Sockets)' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz & 8 MB Cache (One Socket)' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX MODEM', value: 'Recommended: Internal Fax Modem (All Brands)' },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz & 8 MB Cache (One Socket)' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz 64-bit processor (one Socket)' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 100 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation / Application',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz 64-bit processor (one Socket)' },
          { label: 'RAM', value: '8 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
      {
        roleTitle: 'Server Database',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '16 Core CPU – minimum 2.4 GHz & 8 MB Cache (Two Sockets)' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz & 8 MB Cache (One Socket)' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX MODEM', value: 'Recommended: Internal Fax Modem (All Brands)' },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz & 8 MB Cache (One Socket)' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
    ],
  },

  // 3. 100 تا 250 کاربر
  {
    id: '100-250',
    labelFa: '100 تا 250 کاربر',
    labelEn: '100–250 Users',
    tablesFa: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '12 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '250 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation / Application',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.8 GHz 64-bit processor' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Database',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '16 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '48 GB' },
          {
            label: 'HARD',
            value: [
              '250 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX MODEM', value: 'Recommended: Internal Fax Modem (All Brands)' },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '12 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '250 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation / Application',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.8 GHz 64-bit processor' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Database',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '16 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '48 GB' },
          {
            label: 'HARD',
            value: [
              '250 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'FAX MODEM', value: 'Recommended: Internal Fax Modem (All Brands)' },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
    ],
  },

  // 4. 250 تا 500 کاربر
  {
    id: '250-500',
    labelFa: '250 تا 500 کاربر',
    labelEn: '250–500 Users',
    tablesFa: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '16 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '500 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '12 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server FaxServer',
        badge: { label: 'حداقل موردنیاز (Minimum)', type: 'min' },
        rows: [
          { label: 'CPU', value: '2 Core CPU – minimum 2.8 GHz' },
          { label: 'RAM', value: '6 GB' },
          {
            label: 'HARD',
            value: [
              '20 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'Fax Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
      {
        roleTitle: 'Server Database',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '24 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '64 GB' },
          {
            label: 'HARD',
            value: [
              '500 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '24 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Fax',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '4 Core CPU – minimum 2.8 GHz' },
          { label: 'RAM', value: '6 GB' },
          {
            label: 'HARD',
            value: [
              '40 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '16 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '500 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '12 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server FaxServer',
        badge: { label: 'Minimum', type: 'min' },
        rows: [
          { label: 'CPU', value: '2 Core CPU – minimum 2.8 GHz' },
          { label: 'RAM', value: '6 GB' },
          {
            label: 'HARD',
            value: [
              '20 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'Fax Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
      {
        roleTitle: 'Server Database',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '24 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '64 GB' },
          {
            label: 'HARD',
            value: [
              '500 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '24 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Fax',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '4 Core CPU – minimum 2.8 GHz' },
          { label: 'RAM', value: '6 GB' },
          {
            label: 'HARD',
            value: [
              '40 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
  },

  // 5. 500 تا 1000 کاربر
  {
    id: '500-1000',
    labelFa: '500 تا 1000 کاربر',
    labelEn: '500–1000 Users',
    tablesFa: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '24 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '64 GB' },
          {
            label: 'HARD',
            value: [
              '500 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz 64-bit processor' },
          { label: 'RAM', value: '24 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 100 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'پیشنهادی / بهینه (Optimum)', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server Database',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '24 Core CPU – minimum 2.8 GHz 64-bit processor (Two Sockets)' },
          { label: 'RAM', value: '64 GB' },
          {
            label: 'HARD',
            value: [
              '500 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 2.4 GHz 64-bit processor' },
          { label: 'RAM', value: '24 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 100 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Operation',
        badge: { label: 'Optimum', type: 'optimum' },
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '16 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
    ],
  },

  // 6. 1000 تا 2000 کاربر
  {
    id: '1000-2000',
    labelFa: '1000 تا 2000 کاربر',
    labelEn: '1000–2000 Users',
    tablesFa: [
      {
        roleTitle: 'Server Database',
        rows: [
          { label: 'CPU', value: '32 Core CPU (2 sockets) – minimum 3.2 GHz' },
          { label: 'RAM', value: '128 GB' },
          {
            label: 'HARD',
            value: [
              '1 TB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
              'Estimate based on: convert + backup + Daily production (size)',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          {
            label: 'LAN',
            value: [
              'Minimum 1000 Mbps',
              'Recommended: 1000 Mbps',
            ],
          },
        ],
      },
      {
        roleTitle: 'Server Operation',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Fax Server',
        rows: [
          { label: 'CPU', value: '4 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '8 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server Database',
        rows: [
          { label: 'CPU', value: '32 Core CPU (2 sockets) – minimum 3.2 GHz' },
          { label: 'RAM', value: '128 GB' },
          {
            label: 'HARD',
            value: [
              '1 TB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
              'Estimate based on: convert + backup + Daily production (size)',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          {
            label: 'LAN',
            value: [
              'Minimum 1000 Mbps',
              'Recommended: 1000 Mbps',
            ],
          },
        ],
      },
      {
        roleTitle: 'Server Operation',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Fax Server',
        rows: [
          { label: 'CPU', value: '4 Core CPU – minimum 3.0 GHz' },
          { label: 'RAM', value: '8 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
  },

  // 7. 2000 تا 3000 کاربر
  {
    id: '2000-3000',
    labelFa: '2000 تا 3000 کاربر',
    labelEn: '2000–3000 Users',
    tablesFa: [
      {
        roleTitle: 'Server Database',
        rows: [
          { label: 'CPU', value: '64 Core CPU (2 sockets) – minimum 3.2 GHz' },
          { label: 'RAM', value: '256 GB' },
          {
            label: 'HARD',
            value: [
              '1 TB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
              'Estimate based on: convert + backup + Daily production (size)',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          {
            label: 'LAN',
            value: [
              'Minimum 1000 Mbps',
              'Recommended: 1000 Mbps',
            ],
          },
        ],
      },
      {
        roleTitle: 'Server Operation',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Fax Server',
        rows: [
          { label: 'CPU', value: '4 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '8 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
    tablesEn: [
      {
        roleTitle: 'Server Database',
        rows: [
          { label: 'CPU', value: '64 Core CPU (2 sockets) – minimum 3.2 GHz' },
          { label: 'RAM', value: '256 GB' },
          {
            label: 'HARD',
            value: [
              '1 TB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
              'RAID10 is suggested',
              'Estimate based on: convert + backup + Daily production (size)',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Application',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
              'On Secondary Partition',
            ],
          },
          {
            label: 'LAN',
            value: [
              'Minimum 1000 Mbps',
              'Recommended: 1000 Mbps',
            ],
          },
        ],
      },
      {
        roleTitle: 'Server Operation',
        subtitle: 'Recommended for each 1000 Concurrent Users',
        rows: [
          { label: 'CPU', value: '8 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '32 GB' },
          {
            label: 'HARD',
            value: [
              '100 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
        ],
      },
      {
        roleTitle: 'Server Fax Server',
        rows: [
          { label: 'CPU', value: '4 Core CPU – minimum 3.2 GHz' },
          { label: 'RAM', value: '8 GB' },
          {
            label: 'HARD',
            value: [
              '50 GB of free space',
              'Not in OS Partition',
            ],
          },
          { label: 'LAN', value: 'Minimum 1000 Mbps' },
          { label: 'FAX Modem', value: 'Recommended: Internal Fax Modem (All Brands)' },
        ],
      },
    ],
  },
];

export const SupportServerView: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [activeRangeIndex, setActiveRangeIndex] = useState<number>(0);

  const selectedRange = userRangesData[activeRangeIndex];
  const currentTables = language === 'fa' ? selectedRange.tablesFa : selectedRange.tablesEn;

  const content = {
    fa: {
      badge: 'زیرساخت و استقرار سامانه‌ها',
      title: 'زیرساخت مناسب برای اجرای سامانه‌های مدیریت پروژه',
      lead:
        'استقرار پایدار، امن و بهره‌برداری مداوم از سامانه‌های جامع مدیریت پروژه در سازمان‌ها و مگاپروژه‌ها، نیازمند طراحی و تدارک یک زیرساخت هماهنگ، امن و مقیاس‌پذیر در چهار لایه اصلی پردازش، ارتباطات، منطق برنامه و ذخیره‌سازی داده‌ها است.',
      desc:
        'موسسه مدیریت پروژه پارس با ارزیابی دقیق ساختار سازمانی، تعداد پروژه‌های همزمان، حجم اسناد مهندسی و بار کاربران فعال، معماری متناسب با نیازمندی‌های اختصاصی هر مجموعه را تبیین کرده و سازمان را در مسیر دستیابی به یک بستر عملیاتی امن، چابک و با قابلیت اتکای حداکثری همراهی می‌نماید.',
      principles: [
        {
          title: 'پایداری و دسترسی‌پذیری مداوم',
          desc: 'تضمین پاسخ‌دهی سریع سامانه در ساعات اوج ثبت کارکرد، گزارش‌گیری و کنترل پروژه.',
          icon: Activity,
        },
        {
          title: 'تفکیک لایه‌ها و امنیت داده‌ها',
          desc: 'جداسازی لایه پایگاه داده از دسترسی مستقیم کاربران و کنترل دقیق ترافیک ورودی.',
          icon: ShieldCheck,
        },
        {
          title: 'مقیاس‌پذیری متناسب با رشد سازمان',
          desc: 'قابلیت توسعه منابع پردازش و حافظه با افزایش تعداد پروژه‌ها و کاربران فعال.',
          icon: Layers,
        },
        {
          title: 'تداوم کار و حفاظت از اطلاعات',
          desc: 'پشتیبان‌گیری خودکار زمان‌بندی‌شده و آمادگی بازیابی بدون فوت وقت در حوادث.',
          icon: HardDrive,
        },
      ],
      infographicTag: 'معماری کلان',
      infographicTitle: 'نمودار مفهومی جریان تعامل و لایه‌های زیرساخت',
      infographicSubtitle:
        'مسیر استاندارد تعامل از نقطه ورود کاربران تا پردازش مرکزی و پایگاه داده در سامانه‌های مدیریت پروژه پارس',
      diagramLayers: [
        {
          id: 0,
          step: '۰۱',
          title: 'کاربران و کاربری سازمانی',
          enTitle: 'Users & Clients',
          tag: 'لایه کاربری',
          icon: Users,
          role: 'ورود اطلاعات، ثبت پیشرفت، تایم‌شیت و کارتابل اسناد',
          summary:
            'دسترسی کاربران از طریق مرورگر استاندارد وب در سطوح مختلف ستاد، دفاتر مدیریت پروژه (PMO)، کارگاه‌های اجرایی و مدیران ارشد.',
          highlights: [
            'دسترسی سبک و بدون نیاز به نصب نرم‌افزار روی کلاینت (Web-based)',
            'تفکیک نقش‌های دسترسی (مدیران، کارشناسان، راهبران، مشاوران)',
            'تبادل امن تمام درخواست‌ها روی پروتکل استاندارد HTTPS / TLS',
          ],
        },
        {
          id: 1,
          step: '۰۲',
          title: 'بستر شبکه و دروازه ارتباط امن',
          enTitle: 'Network & Security Gateway',
          tag: 'لایه ارتباطی',
          icon: ShieldCheck,
          role: 'فایروال، رمزنگاری و مدیریت ایمن ارتباطات ورودی',
          summary:
            'برقراری امنیت ارتباطات، کنترل ترافیک ورودی، تفکیک شبکه داخلی از اینترنت و نظارت بر سیاست‌های دسترسی سازمانی.',
          highlights: [
            'استقرار فایروال و بستن درگاه‌ها و پورت‌های پرخطر مازاد',
            'پشتیبانی از شبکه‌های اختصاصی سازمانی (Intranet / VPN)',
            'اعمال گواهی دیجیتال معتبر SSL/TLS جهت حفاظت از تبادل اطلاعات',
          ],
        },
        {
          id: 2,
          step: '۰۳',
          title: 'سرور برنامه کاربردی (هسته سامانه)',
          enTitle: 'Application Server',
          tag: 'لایه پردازش',
          icon: Cpu,
          role: 'موتور محاسباتی، گردش‌کارها و سرویس‌های اصلی پارس',
          summary:
            'پردازش قوانین تجاری مدیریت پروژه، محاسبات شکست کار (WBS)، تحلیل ارزش کسب‌شده (EVM)، مدیریت گردش‌کارها و وب‌سرویس‌های یکپارچگی.',
          highlights: [
            'هسته چابک پردازش تراکنش‌ها و محاسبات سنگین کنترل پروژه',
            'مدیریت نشست‌های همزمان کاربران و اعتبارسنجی مجوزها',
            'وب‌سرویس‌های ارتباط دوسویه با سامانه‌های مالی و ERP سازمانی',
          ],
        },
        {
          id: 3,
          step: '۰۴',
          title: 'پایگاه داده و ذخیره‌سازی اسناد',
          enTitle: 'Database & Storage',
          tag: 'لایه داده و فایل',
          icon: Database,
          role: 'نگهداری داده‌های رابطه‌ای، آرشیو مدارک و مخزن نسخ پشتیبان',
          summary:
            'ذخیره‌سازی سازمان‌یافته داده‌های پروژه‌ای، ساختار زمانی، هزینه‌ها، فایل‌ها و ضمائم با دسترسی کنترل‌شده و پشتیبان‌گیری منظم.',
          highlights: [
            'مدیریت تراکنش‌های اطلاعاتی با ساختار یکپارچه و بهینه‌شده',
            'مخزن حفاظت‌شده برای نگهداری اسناد، نقشه‌ها و مدارک مهندسی',
            'پشتیبان‌گیری خودکار زمان‌بندی‌شده دوره‌ای جهت تضمین عدم اتلاف داده',
          ],
        },
      ],
      interactiveHint: 'برای مشاهده جزئیات هر لایه، روی کارت آن کلیک کنید',
      selectedLayerPrefix: 'جزئیات کارکرد',
      bottomNoticeTitle: 'نیاز به ارزیابی مشخصات سرور متناسب با سازمان خود دارید؟',
      bottomNoticeDesc:
        'کارشناسان فنی موسسه مدیریت پروژه پارس با بررسی تعداد کاربران همزمان، اندازه بانک اطلاعاتی و معماری شبکه شما، آماده ارائه مشاوره در خصوص آماده‌سازی پیش‌نیازهای زیرساختی هستند.',
    },
    en: {
      badge: 'Infrastructure & System Deployment',
      title: 'Appropriate Infrastructure for Project Management Systems',
      lead:
        'Stable, secure, and continuous operation of enterprise project management systems requires a coordinated, resilient, and scalable architecture spanning four primary layers: client interaction, secure networking, application logic, and data storage.',
      desc:
        'Pars Project Management evaluates organizational hierarchy, active project count, engineering document volumes, and peak concurrent user loads to define an infrastructure profile tailored to your specific operational needs.',
      principles: [
        {
          title: 'High Availability & Uptime',
          desc: 'Fast, uninterrupted responsiveness during peak reporting, timesheets, and project tracking hours.',
          icon: Activity,
        },
        {
          title: 'Tier Separation & Security',
          desc: 'Isolating the database layer from direct user access with strict network ingress filtering.',
          icon: ShieldCheck,
        },
        {
          title: 'Dynamic Scalability',
          desc: 'Seamless compute and memory expansion as project workload and user counts grow.',
          icon: Layers,
        },
        {
          title: 'Business Continuity & Protection',
          desc: 'Scheduled automated backups and rapid disaster recovery readiness.',
          icon: HardDrive,
        },
      ],
      infographicTag: 'High-Level Architecture',
      infographicTitle: 'Conceptual Interaction Flow & Infrastructure Tiers',
      infographicSubtitle:
        'Standard interaction flow from user endpoints through secure transport to application logic and storage in Pars PMIS',
      diagramLayers: [
        {
          id: 0,
          step: '01',
          title: 'Users & Organizational Clients',
          enTitle: 'Users & Clients',
          tag: 'Client Layer',
          icon: Users,
          role: 'Data entry, progress tracking, timesheets & document workbenches',
          summary:
            'Users access the system via standard modern web browsers across headquarters, PMO departments, project site teams, and executive management.',
          highlights: [
            'Lightweight browser access without client-side installation (Web-based)',
            'Clear role separation (Executives, PMO experts, site engineers, administrators)',
            'Secure transmission of all user requests over HTTPS / TLS',
          ],
        },
        {
          id: 1,
          step: '02',
          title: 'Network & Security Gateway',
          enTitle: 'Network & Security Gateway',
          tag: 'Network Layer',
          icon: ShieldCheck,
          role: 'Firewall rules, encryption & secure ingress traffic control',
          summary:
            'Guarantees communication integrity, manages ingress traffic, separates intranet/DMZ zones, and enforces corporate security policies.',
          highlights: [
            'Corporate firewall protection closing unneeded ports and attack vectors',
            'Support for corporate intranets, dedicated subnets, and secure VPNs',
            'Valid SSL/TLS certificate deployment for all client-to-server traffic',
          ],
        },
        {
          id: 2,
          step: '03',
          title: 'Application Server (Core Engine)',
          enTitle: 'Application Server',
          tag: 'Processing Layer',
          icon: Cpu,
          role: 'Computational engine, workflow automation & Pars core services',
          summary:
            'Handles project governance logic, WBS calculations, Earned Value (EVM) analytics, automated workflows, and enterprise integration APIs.',
          highlights: [
            'High-throughput transaction engine for complex project scheduling data',
            'Concurrent user session handling and strict permission verification',
            'Bi-directional REST web services connecting to enterprise ERP & finance',
          ],
        },
        {
          id: 3,
          step: '04',
          title: 'Database & Storage Repository',
          enTitle: 'Database & Storage',
          tag: 'Data & Storage Layer',
          icon: Database,
          role: 'Relational data persistence, document archives & backup vaults',
          summary:
            'Houses project master data, timelines, cost accounts, deliverables, and engineering attachments with controlled access and automated snapshot policies.',
          highlights: [
            'Optimized relational database storage for relational project datasets',
            'Secure document vault for contracts, blueprints, and engineering files',
            'Automated differential and full scheduled backups to avoid any data loss',
          ],
        },
      ],
      interactiveHint: 'Click on any layer card below to explore its details',
      selectedLayerPrefix: 'Layer details',
      bottomNoticeTitle: 'Need a tailored infrastructure assessment for your organization?',
      bottomNoticeDesc:
        'Pars Project Management technical consultants are available to review your concurrent user scale, database estimates, and corporate network policies to outline precise requirements.',
    },
  };

  const t = language === 'fa' ? content.fa : content.en;
  const currentLayer = t.diagramLayers[activeLayer];

  return (
    <div className="space-y-12 py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* 1. Header & Introductory Section */}
      <section className="space-y-6 border-b border-slate-200 pb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 text-pink-800 border border-pink-200">
          <Sparkles className="w-3.5 h-3.5 text-pink-700" />
          <span>{t.badge}</span>
        </div>

        <div className="space-y-4 max-w-4xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
            {t.lead}
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* 4 Guiding Infrastructure Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
          {t.principles.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-pink-50 border border-pink-100 text-pink-700 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {p.title}
                  </h2>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Conceptual Infrastructure Infographic (Users → Network → App Server → Database/Storage) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
              {t.infographicTag}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {t.infographicTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {t.infographicSubtitle}
            </p>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            {t.interactiveHint}
          </span>
        </div>

        {/* 4 Connected Layer Cards in Flow Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
          {t.diagramLayers.map((layer, idx) => {
            const isSelected = activeLayer === layer.id;
            const LayerIcon = layer.icon;
            const isLast = idx === t.diagramLayers.length - 1;

            return (
              <div key={layer.id} className="relative flex flex-col">
                <button
                  onClick={() => setActiveLayer(layer.id)}
                  className={`w-full h-full p-4 rounded-2xl border text-start transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-white border-pink-500 shadow-md ring-2 ring-pink-500/20'
                      : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-100">
                      {layer.step}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-pink-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <LayerIcon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-1 flex-1">
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                      {layer.tag}
                    </span>
                    <h3 className={`text-xs sm:text-sm font-bold leading-snug ${
                      isSelected ? 'text-slate-900' : 'text-slate-800'
                    }`}>
                      {layer.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed mt-1">
                      {layer.role}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className={`font-medium ${isSelected ? 'text-pink-700' : 'text-slate-400'}`}>
                      {layer.enTitle}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-pink-600' : 'bg-slate-300'}`} />
                  </div>
                </button>

                {/* Arrow connector between cards on desktop */}
                {!isLast && (
                  <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 -end-3 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 shadow-2xs items-center justify-center text-slate-400 pointer-events-none">
                    <ArrowIcon className="w-3 h-3 text-pink-600" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Layer Interactive Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLayer}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-md space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-pink-600/30 text-pink-400 border border-pink-500/40 flex items-center justify-center">
                  {React.createElement(currentLayer.icon, { className: 'w-4 h-4' })}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest">
                      {t.selectedLayerPrefix} {currentLayer.step}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-pink-300 border border-slate-700">
                      {currentLayer.tag}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {currentLayer.title}
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400">
                {currentLayer.enTitle}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentLayer.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {currentLayer.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 text-xs text-slate-200 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-pink-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. Interactive Server Requirements by User Range */}
      <section className="space-y-6 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
              {isRTL ? 'پیکربندی سخت‌افزاری سرورها' : 'Server Hardware Requirements'}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {isRTL
                ? 'مشخصات سرور متناسب با بازه کاربران'
                : 'Server Specifications by User Range'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {isRTL
                ? 'انتخاب بازه کاربران سازمانی جهت مشاهده نیازمندی‌های سخت‌افزاری تفکیک‌شده'
                : 'Select organizational user range to view dedicated role-based hardware specifications'}
            </p>
          </div>
        </div>

        {/* 7 User-Range Options Menu / Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:grid sm:grid-cols-4 lg:grid-cols-7"
          role="tablist"
          aria-label={isRTL ? 'بازه کاربران' : 'User Ranges'}
        >
          {userRangesData.map((range, idx) => {
            const isActive = activeRangeIndex === idx;
            return (
              <button
                key={range.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRangeIndex(idx)}
                className={`px-3 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all text-center whitespace-nowrap cursor-pointer shrink-0 sm:shrink ${
                  isActive
                    ? 'bg-pink-600 text-white shadow-sm ring-2 ring-pink-500/20'
                    : 'bg-white border border-slate-200/90 text-slate-700 hover:border-slate-300 hover:text-slate-900 shadow-2xs'
                }`}
              >
                {isRTL ? range.labelFa : range.labelEn}
              </button>
            );
          })}
        </div>

        {/* Content Box Directly Below the Menu */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-semibold text-pink-700 uppercase tracking-wide">
                {isRTL ? 'پیکربندی تفکیک‌شده سرورها' : 'Dedicated Server Roles'}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {isRTL
                  ? `نیازمندی‌های سخت‌افزاری — ${selectedRange.labelFa}`
                  : `Hardware Specifications — ${selectedRange.labelEn}`}
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {currentTables.length}{' '}
              {isRTL ? 'نقش / پیکربندی سرور' : 'Server Role Configuration(s)'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRangeIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className={`grid grid-cols-1 ${
                currentTables.length > 1 ? 'lg:grid-cols-2' : ''
              } gap-4 sm:gap-5`}
            >
              {currentTables.map((tableBlock, tIdx) => (
                <div
                  key={tIdx}
                  className="border border-slate-200/90 rounded-xl overflow-hidden bg-slate-50/50 flex flex-col justify-between"
                >
                  <div>
                    {/* Role Header */}
                    <div className="px-4 py-3 bg-slate-100/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                            {tableBlock.roleTitle}
                          </h4>
                          {tableBlock.badge && (
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${
                                tableBlock.badge.type === 'optimum'
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-amber-50 text-amber-800 border-amber-200'
                              }`}
                            >
                              {tableBlock.badge.label}
                            </span>
                          )}
                        </div>
                        {tableBlock.subtitle && (
                          <p className="text-[11px] text-slate-500 font-medium">
                            {tableBlock.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-start">
                        <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 text-[11px]">
                          <tr>
                            <th className="py-2.5 px-3.5 font-bold w-1/3 text-start">
                              {isRTL ? 'مورد' : 'Component'}
                            </th>
                            <th className="py-2.5 px-3.5 font-bold text-start">
                              {isRTL ? 'مشخصات' : 'Requirement'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {tableBlock.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-slate-50/60 transition-colors"
                            >
                              <td className="py-2.5 px-3.5 font-semibold text-slate-800 whitespace-nowrap align-top">
                                {row.label}
                              </td>
                              <td className="py-2.5 px-3.5 text-slate-700 align-top leading-relaxed">
                                {Array.isArray(row.value) ? (
                                  <ul className="space-y-1">
                                    {row.value.map((valItem, vIdx) => (
                                      <li
                                        key={vIdx}
                                        className="flex items-start gap-1.5"
                                      >
                                        <span className="w-1 h-1 rounded-full bg-pink-500 mt-2 shrink-0" />
                                        <span>{valItem}</span>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <span>{row.value}</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Bottom Advisory Notice */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-7 shadow-md flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-1.5 text-center md:text-start">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-pink-500/20 text-pink-300 border border-pink-500/30">
            <Server className="w-3 h-3 text-pink-400" />
            <span>{isRTL ? 'مشاوره پیش‌نیازهای فنی' : 'Technical Prerequisite Advisory'}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            {t.bottomNoticeTitle}
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {t.bottomNoticeDesc}
          </p>
        </div>
      </section>
    </div>
  );
};

