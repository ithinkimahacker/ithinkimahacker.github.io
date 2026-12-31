# I think I’m a hacker

Free OSINT tools that feel illegal to know, on one page. Plus a leak check for your email, phone number, username and password.

OSINT means finding things out from public sources. Every tool here only reads what is already public. Nothing here breaks into anything.

**Open it:** https://ithinkimahacker.github.io/

## What is on the page

**Check yourself**

| Check | What it does | Where your text goes |
| --- | --- | --- |
| Email | Lists the known data leaks that hold the address, and says if password-stealing malware took logins for it. | XposedOrNot, straight from your browser. LeakCheck and Hudson Rock, through the relay. |
| Phone number | Lists the leaks that hold the number. Works out its country and type in your browser. | LeakCheck, through the relay. |
| Username | Asks 47 sites if an account with that name exists, and lists the leaks that hold the name. | Each of those sites, straight from your browser. LeakCheck and Hudson Rock, through the relay. |
| Password | Says how many times a password shows up in leaks. | Nowhere. Only the first 5 characters of a scrambled copy (SHA-1) go to Have I Been Pwned. |

The site keeps nothing. Its only server part is a small relay that passes questions on. It is explained below.

**The tool list**

Over 450 free tools in 25 lists: people, usernames, email, phone numbers, leaks, social media, pictures and faces, video, maps and satellites, planes and ships, radio, domains, IP addresses, exposed devices, web archives, search tricks, files and code, companies, public records, crypto, the dark web, malware, toolkits, practice, and how to remove yourself.

Each tool has one plain sentence that says what it does. A tag says when it needs an account, is only partly free, must be installed, or only covers one country.

## What is left out on purpose

- Sites that show leaked passwords in plain text.
- IP loggers, stalkerware, and viewers made to watch someone without them knowing.
- Lists of dark web markets.
- Lists of unprotected private cameras.
- Piracy, password crackers, and tools that attack or scan other people’s machines.

Leaks from adult, dating and other private sites are counted in the email check but never named. Anyone can type anyone’s address, and the name of such a site alone can hurt a person.

## Use it fairly

Only look up yourself, or people and sites you have permission to check. Using what you find to follow, scare or trick someone is a crime in most places. A tool being listed does not mean it is safe, or legal to use where you live.

Everything on the page works on you too. The list called **Remove yourself** shows how to take your own data down.

## Run it on your own computer

You need Node.js 20.11 or newer. There is nothing to install.

```sh
node tools/serve.mjs
```

Then open http://localhost:4173

## Add or fix a tool

The lists are plain files in `data/`. One tool is one line:

```js
['Name', 'https://link', 'One short sentence that says what it does.', 'flags'],
```

Flags, split by spaces: `p` puts it in “Feels illegal”, `a` needs a free account, `l` only partly free, `i` must be installed, and a country code such as `US`, `UK` or `SG`.

Then check the links:

```sh
node tools/links.mjs
```

It opens every link and lists the dead and moved ones. Sites that block robots are counted as alive. If you have Playwright, it opens those in a real browser too:

```sh
PLAYWRIGHT_FROM=/folder/with/node_modules/ node tools/links.mjs
```

Or [open an issue](https://github.com/ithinkimahacker/ithinkimahacker.github.io/issues/new) and say which tool.

## The relay

Two leak services, LeakCheck and Hudson Rock, do not let a web page ask them directly. `relay/worker.mjs` is a small free Cloudflare Worker that passes the question on. With it the page can say:

- which leaks hold a phone number or a username
- whether password-stealing malware took logins for an email or username

The relay only answers this site, limits each visitor to about 20 questions a minute, and writes no log. Before an answer reaches the page it removes passwords, logins, IP addresses and computer names, and the names of leaks from adult, dating and other private sites.

Without the relay the site still works. Those parts then show links to the services.

To run a relay for a copy of your own:

```sh
npx wrangler deploy --config relay/wrangler.jsonc
```

Put the address it prints into `js/config.js` as `RELAY`, and add your site’s address to `SITES` at the top of `relay/worker.mjs`. To switch the relay off, set `RELAY` to `''`.

## Other tools in this folder

| Command | What it does |
| --- | --- |
| `node tools/test.mjs` | Opens the site in a browser with no window and tries every check. Needs Playwright. |
| `node tools/shots.mjs` | Takes pictures of the site at computer and phone size, light and dark. Needs Playwright. |
| `node tools/sensitive.mjs` | Renews the list of leaks that are counted but not named. |
| `node tools/sprite.mjs` | Rebuilds the icon file after you use a new icon. |

## Credits

See [CREDITS.md](CREDITS.md).
