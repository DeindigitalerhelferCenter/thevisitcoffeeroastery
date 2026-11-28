// Öffentliche Inhalte für die Webseite (cms.js)
import { json, getSite, getPublicPosts, ensureSeed } from '../_lib/core.js';

export async function onRequestGet({ env }) {
  await ensureSeed(env);
  const [site, posts] = await Promise.all([getSite(env), getPublicPosts(env)]);
  return json({ site, posts }, 200, { 'cache-control': 'public, max-age=30' });
}
