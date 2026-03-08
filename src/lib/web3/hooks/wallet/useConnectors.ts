'use client';

import { useMemo } from 'react';
import { getRegisteredConnectors } from '../../core/connectors';
import type { Connector } from '../../types';

export function useConnectors(): Connector[] {
  return useMemo(() => getRegisteredConnectors(), []);
}
