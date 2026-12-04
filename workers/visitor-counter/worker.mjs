import { DurableObject } from 'cloudflare:workers';

const allowed = new Set(['https://folsoetv.dk', 'https://www.folsoetv.dk']);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class VisitorCounter extends DurableObject {
  constructor(context, env) {
    super(context, env);
    this.sql = context.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS total (singleton INTEGER PRIMARY KEY CHECK (singleton=1), count INTEGER NOT NULL)');
    this.sql.exec('INSERT OR IGNORE INTO total VALUES (1, 0)');
  }

  visit(id) {
    return this.ctx.storage.transactionSync(() => {
      if (id) {
        const insert = this.sql.exec('INSERT OR IGNORE INTO visitors VALUES (?)', id);
        if (insert.rowsWritten) this.sql.exec('UPDATE total SET count = count + 1 WHERE singleton = 1');
      }
      return this.sql.exec('SELECT count FROM total WHERE singleton = 1').one().count;
    });
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (!allowed.has(origin)) return new Response(null, {status:403});
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      Vary: 'Origin'
    };
    if (new URL(request.url).pathname !== '/visitors') return new Response(null, {status:404,headers});
    if (request.method === 'OPTIONS') return new Response(null, {status:204,headers});
    if (!['GET','POST'].includes(request.method)) return new Response(null, {status:405,headers});
    let id = null;
    if (request.method === 'POST') {
      const body = await request.text();
      if (!uuid.test(body)) return new Response(null, {status:400,headers});
      id = body.toLowerCase();
    }
    const counter = env.VISITORS.get(env.VISITORS.idFromName('folsoetv'));
    const count = await counter.visit(id);
    const code = request.cf?.country;
    const country = /^[A-Z]{2}$/.test(code ?? '') && !['XX','T1'].includes(code) ? code : null;
    return Response.json({count,country},{headers});
  }
};
