import { Kernel } from './land.js';
const K = new Kernel(); let line = K.ready().then(() => postMessage({ up: K.kind }), x => postMessage({ down: String(x) })); // report in once the land maker is ready: no work is handed out before that
onmessage = e => { line = line.then(async () => { try { const r = await K.run(e.data); if (e.data.id < 0) return; postMessage({ id: e.data.id, r }, Object.values(r).filter(v => v.buffer).map(v => v.buffer)); } catch (x) { postMessage({ id: e.data.id, err: String(x) }); } }); };
