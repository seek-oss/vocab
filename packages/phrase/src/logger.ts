import pc from 'picocolors';
import { createDebug } from 'obug';

export const trace = createDebug(`vocab:phrase`);

export const log = (...params: unknown[]) => {
  // eslint-disable-next-line no-console
  console.log(pc.yellow('Vocab'), ...params);
};
