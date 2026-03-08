import type { Connector, ConnectorId } from '../types';

const registry = new Map<ConnectorId, Connector>();

export function registerConnector(connector: Connector): void {
  registry.set(connector.id, connector);
}

export function getConnector(id: ConnectorId): Connector {
  const connector = registry.get(id);
  if (!connector) {
    throw new Error(`Connector "${id}" not registered. Make sure ViemProvider is mounted.`);
  }
  return connector;
}

export function getRegisteredConnectors(): Connector[] {
  return Array.from(registry.values());
}

export function clearConnectors(): void {
  registry.clear();
}
