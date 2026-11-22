// Scratch config for the tunnel3 worker (not part of the patch): the game's config with its own dep
// cache, so this server never rewrites the shared node_modules/.vite the 5201 server uses.
import base from './vite.config'
export default { ...base, cacheDir: '/tmp/sr2/tunnel3/vitecache' }
