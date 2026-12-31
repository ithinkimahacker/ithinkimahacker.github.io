// Sites that let a web page ask "is there an account with this name?".
// Each one was tested from a browser on another site, with a name that exists and one that does not.
// test(name) gives true (found), false (not found) or throws (no clear answer: busy, blocked, changed).
import { ask } from './ui.js';

const e = encodeURIComponent;

/** Found when the answer is 200. Not found when the status is one of gone. Anything else is no clear answer. */
const status = (api, gone = [404], options) => async u => {
  const r = await ask(api(u), options);
  if (r.ok) return true;
  if (gone.includes(r.status)) return false;
  throw new Error(r.status);
};
/** Reads the JSON and lets found() decide. Some sites answer 200 either way, and some 404 with a useful body. */
const body = (api, found, options) => async u => {
  const r = await ask(api(u), options);
  const data = await r.json();
  if (!r.ok && ![400, 404].includes(r.status)) throw new Error(r.status);
  return !!found(data, u);
};
const post = data => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
const playerdb = game => body(u => `https://playerdb.co/api/player/${game}/${e(u)}`, d => {
  if (d.code === 'player.found') return true;
  if (/invalid|not_found/.test(d.code || '')) return false;
  throw new Error(d.code);
});

// AniList takes its question as a small GraphQL message. It answers 404 with a body when there is no such user.
const anilist = async u => {
  const r = await ask('https://graphql.anilist.co', post({ query: 'query($n:String){User(name:$n){id}}', variables: { n: u } }));
  const d = await r.json();
  if (d.data?.User) return true;
  if (r.status === 404) return false;
  throw new Error(r.status);
};

// Tumblr sends a blog that exists on to its picture, and that step is often closed to pages on other sites,
// so the browser gives no answer at all. A blog that is not there always answers 404.
// When there is no answer, ask for a name that cannot exist. If that one answers 404, Tumblr is working and the blog is there.
const tumblr = async u => {
  const api = name => `https://api.tumblr.com/v2/blog/${e(name)}.tumblr.com/avatar/64`;
  try {
    const r = await ask(api(u));
    if (r.ok) return true;
    if (r.status === 404) return false;
    throw new Error(r.status);
  } catch (error) {
    if (error.name !== 'TypeError') throw error;
    // Ask once more first, so one lost request is not taken for a closed answer.
    try { const again = await ask(api(u)); if (again.ok) return true; if (again.status === 404) return false; } catch (second) { if (second.name !== 'TypeError') throw second; }
    if ((await ask(api(`no-such-blog-${Math.random().toString(36).slice(2)}`))).status === 404) return true;
    throw error;
  }
};

const HOST = /^[a-z0-9-]+$/i;         // names that can be part of a web address
const WORD = /^[a-z0-9_]+$/i;

// [name, profile page, test, names this site allows (optional)]
export const SITES = [
  ['GitHub', u => `https://github.com/${u}`, status(u => `https://api.github.com/users/${e(u)}`), HOST],
  ['GitLab', u => `https://gitlab.com/${u}`, body(u => `https://gitlab.com/api/v4/users?username=${e(u)}`, d => d.length)],
  ['Codeberg', u => `https://codeberg.org/${u}`, status(u => `https://codeberg.org/api/v1/users/${e(u)}`)],
  ['Gitea', u => `https://gitea.com/${u}`, status(u => `https://gitea.com/api/v1/users/${e(u)}`)],
  ['Bitbucket', u => `https://bitbucket.org/${u}/`, status(u => `https://api.bitbucket.org/2.0/workspaces/${e(u)}`)],
  ['Hacker News', u => `https://news.ycombinator.com/user?id=${u}`, body(u => `https://hacker-news.firebaseio.com/v0/user/${e(u)}.json`, d => d)],
  ['Keybase', u => `https://keybase.io/${u}`, body(u => `https://keybase.io/_/api/1.0/user/lookup.json?usernames=${e(u)}&fields=basics`, d => d.them?.[0]), WORD],
  ['DEV', u => `https://dev.to/${u}`, status(u => `https://dev.to/api/users/by_username?url=${e(u)}`)],
  ['npm (with packages)', u => `https://www.npmjs.com/~${u}`, body(u => `https://registry.npmjs.org/-/v1/search?text=maintainer:${e(u)}&size=1`, d => d.total)],
  ['crates.io', u => `https://crates.io/users/${u}`, status(u => `https://crates.io/api/v1/users/${e(u)}`)],
  ['Packagist', u => `https://packagist.org/packages/${u}/`, body(u => `https://packagist.org/packages/list.json?vendor=${e(u)}`, d => d.packageNames?.length)],
  ['Hugging Face', u => `https://huggingface.co/${u}`, status(u => `https://huggingface.co/api/users/${e(u)}/overview`)],
  ['Codeforces', u => `https://codeforces.com/profile/${u}`, status(u => `https://codeforces.com/api/user.info?handles=${e(u)}`, [400])],
  ['AtCoder', u => `https://atcoder.jp/users/${u}`, status(u => `https://kenkoooo.com/atcoder/atcoder-api/v3/user/ac_rank?user=${e(u)}`), WORD],
  ['Codewars', u => `https://www.codewars.com/users/${u}`, status(u => `https://www.codewars.com/api/v1/users/${e(u)}`)],
  ['Lichess', u => `https://lichess.org/@/${u}`, status(u => `https://lichess.org/api/user/${e(u)}`)],
  ['Minecraft', u => `https://namemc.com/profile/${u}`, playerdb('minecraft'), /^\w{3,16}$/],
  ['Steam', u => `https://steamcommunity.com/id/${u}`, playerdb('steam'), /^[\w-]{3,32}$/],
  ['Twitch', u => `https://www.twitch.tv/${u}`, body(u => `https://api.ivr.fi/v2/twitch/user?login=${e(u)}`, d => d.length), /^\w{3,25}$/],
  ['Speedrun.com', u => `https://www.speedrun.com/users/${u}`, status(u => `https://www.speedrun.com/api/v1/users/${e(u)}`)],
  ['Monkeytype', u => `https://monkeytype.com/profile/${u}`, status(u => `https://api.monkeytype.com/users/${e(u)}/profile`)],
  ['Modrinth', u => `https://modrinth.com/user/${u}`, status(u => `https://api.modrinth.com/v2/user/${e(u)}`)],
  ['Bluesky', u => `https://bsky.app/profile/${u}.bsky.social`, status(u => `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${e(u)}.bsky.social`, [400]), HOST],
  ['Mastodon (mastodon.social)', u => `https://mastodon.social/@${u}`, status(u => `https://mastodon.social/api/v1/accounts/lookup?acct=${e(u)}`), WORD],
  ['Misskey (misskey.io)', u => `https://misskey.io/@${u}`, u => status(() => 'https://misskey.io/api/users/show', [400, 404], post({ username: u }))(u), WORD],
  ['Lemmy (lemmy.world)', u => `https://lemmy.world/u/${u}`, status(u => `https://lemmy.world/api/v3/user?username=${e(u)}`, [400, 404]), WORD],
  ['Matrix (matrix.org)', u => `https://matrix.to/#/@${u}:matrix.org`, status(u => `https://matrix.org/_matrix/client/v3/profile/${e(`@${u.toLowerCase()}:matrix.org`)}`)],
  ['Farcaster', u => `https://farcaster.xyz/${u}`, status(u => `https://fnames.farcaster.xyz/transfers/current?name=${e(u.toLowerCase())}`), HOST],
  ['Tumblr', u => `https://www.tumblr.com/${u}`, tumblr, HOST],
  ['WordPress.com', u => `https://${u}.wordpress.com/`, status(u => `https://public-api.wordpress.com/rest/v1.1/sites/${e(u)}.wordpress.com`), /^[a-z0-9]+$/i],
  ['Gravatar', u => `https://gravatar.com/${u}`, status(u => `https://gravatar.com/${e(u)}.json`), /^[a-z0-9]+$/i],
  ['Trello', u => `https://trello.com/u/${u}`, status(u => `https://api.trello.com/1/members/${e(u)}?fields=username`), WORD],
  // TikTok only answers a page on another site when the account exists, so it can say yes but never no.
  ['TikTok', u => `https://www.tiktok.com/@${u}`, async u => { if ((await ask(`https://www.tiktok.com/oembed?url=${e(`https://www.tiktok.com/@${u}`)}`)).ok) return true; throw new Error('no answer'); }],
  ['SoundCloud', u => `https://soundcloud.com/${u}`, status(u => `https://soundcloud.com/oembed?format=json&url=${e(`https://soundcloud.com/${u}`)}`), /^[\w-]+$/],
  ['Mixcloud', u => `https://www.mixcloud.com/${u}/`, status(u => `https://api.mixcloud.com/${e(u)}/`)],
  ['ListenBrainz', u => `https://listenbrainz.org/user/${u}/`, status(u => `https://api.listenbrainz.org/1/user/${e(u)}/listen-count`)],
  ['Vimeo', u => `https://vimeo.com/${u}`, status(u => `https://vimeo.com/api/v2/${e(u)}/info.json`), /^[a-z0-9]+$/i],
  ['Dailymotion', u => `https://www.dailymotion.com/${u}`, status(u => `https://api.dailymotion.com/user/${e(u)}`)],
  ['Wikipedia', u => `https://meta.wikimedia.org/wiki/Special:CentralAuth/${u}`, body(u => `https://meta.wikimedia.org/w/api.php?action=query&meta=globaluserinfo&guiuser=${e(u)}&format=json&origin=*`, d => d.query && !('missing' in d.query.globaluserinfo))],
  ['Fandom', u => `https://community.fandom.com/wiki/User:${u}`, body(u => `https://community.fandom.com/api.php?action=query&list=users&ususers=${e(u)}&format=json&origin=*`, d => d.query && d.query.users[0] && !('missing' in d.query.users[0]) && !('invalid' in d.query.users[0]))],
  ['Open Library', u => `https://openlibrary.org/people/${u}`, status(u => `https://openlibrary.org/people/${e(u)}.json`)],
  ['iNaturalist', u => `https://www.inaturalist.org/people/${u}`, status(u => `https://api.inaturalist.org/v1/users/${e(u)}`), /^[\w-]*[a-z_-][\w-]*$/i],
  ['AniList', u => `https://anilist.co/user/${u}`, anilist, WORD],
  ['Kitsu', u => `https://kitsu.app/users/${u}`, body(u => `https://kitsu.io/api/edge/users?filter%5Bslug%5D=${e(u)}`, d => d.data?.length, { headers: { Accept: 'application/vnd.api+json' } })],
  // Sketchfab's search is loose. A full first page with no exact match is not a no.
  ['Sketchfab', u => `https://sketchfab.com/${u}`, body(u => `https://api.sketchfab.com/v3/search?type=users&username=${e(u)}`, (d, u) => {
    if (d.results?.some(x => x.username?.toLowerCase() === u.toLowerCase())) return true;
    if (d.next) throw new Error('unclear');
    return false;
  })],
  ['Open Collective', u => `https://opencollective.com/${u}`, status(u => `https://opencollective.com/${e(u)}.json`), HOST],
  ['ENS (name.eth)', u => `https://app.ens.domains/${u}.eth`, body(u => `https://api.ensideas.com/ens/resolve/${e(u.toLowerCase())}.eth`, d => d.address), /^[a-z0-9-]{3,}$/i]
].map(([name, page, test, allowed]) => ({ name, page, test, allowed }));

// Big sites that refuse questions from a web page. The person opens these and looks.
export const MANUAL = [
  ['Instagram', u => `https://www.instagram.com/${u}/`],
  ['X', u => `https://x.com/${u}`],
  ['YouTube', u => `https://www.youtube.com/@${u}`],
  ['Facebook', u => `https://www.facebook.com/${u}`],
  ['Reddit', u => `https://www.reddit.com/user/${u}`],
  ['Threads', u => `https://www.threads.net/@${u}`],
  ['Snapchat', u => `https://www.snapchat.com/add/${u}`],
  ['Telegram', u => `https://t.me/${u}`],
  ['Pinterest', u => `https://www.pinterest.com/${u}/`],
  ['LinkedIn', u => `https://www.linkedin.com/in/${u}`],
  ['Roblox', u => `https://www.roblox.com/user.aspx?username=${u}`],
  ['Spotify', u => `https://open.spotify.com/user/${u}`],
  ['Chess.com', u => `https://www.chess.com/member/${u}`],
  ['Kick', u => `https://kick.com/${u}`],
  ['Medium', u => `https://medium.com/@${u}`],
  ['Substack', u => `https://substack.com/@${u}`],
  ['Patreon', u => `https://www.patreon.com/${u}`],
  ['Linktree', u => `https://linktr.ee/${u}`],
  ['Letterboxd', u => `https://letterboxd.com/${u}/`],
  ['Last.fm', u => `https://www.last.fm/user/${u}`],
  ['Duolingo', u => `https://www.duolingo.com/profile/${u}`],
  ['Flickr', u => `https://www.flickr.com/people/${u}/`],
  ['DeviantArt', u => `https://www.deviantart.com/${u}`],
  ['Cash App', u => `https://cash.app/$${u}`],
  ['Venmo', u => `https://venmo.com/u/${u}`],
  ['PayPal', u => `https://www.paypal.com/paypalme/${u}`]
].map(([name, page]) => ({ name, page }));
