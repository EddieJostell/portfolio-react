import { CanvasError, createCanvas, joinSession } from '@github/copilot-sdk/extension';
import declaration from './extension.json' with { type: 'json' };
import {
  createTipState,
  layoutSnapshot,
  setFavoriteLayout,
  setTipDone,
  snapshot,
  startInstanceServer,
} from './server.mjs';

/** @type {Map<string, { state: ReturnType<typeof createTipState>, server: Awaited<ReturnType<typeof startInstanceServer>> }>} */
const instances = new Map();
let session;

const log = (message) => session?.log?.(message);

function getInstance(instanceId) {
  const instance = instances.get(instanceId);
  if (!instance) {
    throw new CanvasError('not_open', `No open About-layout canvas with instanceId "${instanceId}".`);
  }
  return instance;
}

function statusText(state) {
  const items = snapshot(state);
  return `${items.filter((item) => item.done).length} av ${items.length} tips klara`;
}

const actionHandlers = {
  list_tips: ({ instanceId }) => snapshot(getInstance(instanceId).state),

  set_tip_done: ({ instanceId, input }) => {
    const instance = getInstance(instanceId);
    const result = setTipDone(instance.state, input?.tipId, input?.done);
    if (!result.ok) throw new CanvasError('invalid_input', result.error);
    instance.server.broadcast();
    return { tipId: input.tipId, done: input.done, status: statusText(instance.state) };
  },

  list_layouts: ({ instanceId }) => layoutSnapshot(getInstance(instanceId).state),

  set_favorite_layout: ({ instanceId, input }) => {
    const instance = getInstance(instanceId);
    const result = setFavoriteLayout(instance.state, input?.layoutId ?? null);
    if (!result.ok) throw new CanvasError('invalid_input', result.error);
    instance.server.broadcast();
    return { favorite: instance.state.favoriteLayout };
  },
};

session = await joinSession({
  canvases: declaration.canvases.map((canvas) =>
    createCanvas({
      ...canvas,
      ...(canvas.actions
        ? {
            actions: canvas.actions.map((action) => ({
              ...action,
              handler: actionHandlers[action.name],
            })),
          }
        : {}),
      open: async ({ instanceId }) => {
        let instance = instances.get(instanceId);
        if (!instance) {
          const state = createTipState();
          try {
            const server = await startInstanceServer(state, log);
            instance = { state, server };
            instances.set(instanceId, instance);
          } catch (error) {
            throw new CanvasError('server_failed', `Could not start canvas server: ${error?.message ?? error}`);
          }
        }
        return {
          url: instance.server.url,
          title: 'About-layout: tips',
          status: statusText(instance.state),
        };
      },
      onClose: async ({ instanceId }) => {
        const instance = instances.get(instanceId);
        if (!instance) return;
        instances.delete(instanceId);
        await instance.server.close();
      },
    }),
  ),
});
