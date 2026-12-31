// Made by tools/sensitive.mjs on 2026-12-31. Do not edit by hand.
// Leaks from these sites are counted but never named: knowing that someone used one of them can hurt that person.
// The names come from the "sensitive" marks of Have I Been Pwned and XposedOrNot, plus a short list of dating and adult sites.
const NAMES = new Set(["163","3fun","adultfanfiction","adultfriendfinder","adultfriendfinder2015","adultfriendfinder2016","afd","ashleymadison","badoo","beautifulpeople","bestialitysextaboo","brazzers","budtrader","bumble","cam4","cardingmafia","cardingmafiadec2021","cardingmafiadecember2021","cardingmafiamarch2021","cardmafiacc","catwatchful","chaturbate","cityjerks","cocospy","coffeemeetsbagel","colordating","colordatingapp","crimeagencyvbulletin","crimeagencyvbulletinhacks","ctars","ctarscomau","cutiesai","cyberserve","cyberservecoil","datehotbrunettes","dchealth","dchealthlink","doxbin","doxbinscrape","doxbintooda","eccie","eharmony","emotet","eroticy","exactsciences","experian","fetlife","fhostingesps6blyonion","fling","floridavirtualschool","flvs","freedomhosting","freedomhostingii","freeones","fridae","fridaeasia","furaffinity","gab","gemotest","genesismarket","getrevengeonyourex","grindr","guns","gunsdotcom","hellocake","hemmelig","hinge","hjedd","hongfire","hookersnl","hthstudios","inflatevids","jdate","justdate","ladies","lexipol","lifestance","livejasmin","luscious","match","mate1","mckesson","medela","meetme","meetmindful","mobifriends","mouvementrformateur","mr","mrbe","mspy","mspy2024","muah","muahai","muslimmatch","myfreecams","mylovelyai","namelessmalware","napsgear","naughtyamerica","netease","nius","nonnudegirls","okcupid","pctattletale","plentyoffish","pof","qakbot","quitbro","redtube","retinax","rosebuttboard","saverspy","seeking","seekingarrangement","seniordating","shadi","shitexpress","shockgore","skout","spyfone","spyic","spytech","spytechweb","spyx","spyzie","stripchat","tagged","thecandidboard","thefappening","thefappeningso","tinder","tisza","tiszavilaghu","tiszavilg","tnaflix","tubeinflatevids","vastaamo","vastaamofi","vtightgel","weleakinfo","whitedate","wifelovers","xhamster","xvideos","youporn","zhenai","zoosk","zoosk2011","zoosk2020","zooville"]);

// Leaks that are on no list are caught by a word in the name.
const WORDS = /porn|xxx|hentai|nsfw|erotic|escort|fetish|bdsm|swinger|hookup|adult|nude|camgirl|sex|dating|singles|flirt|cupid|gay(?!lord)|lesbian|lgbt|transgender|kink(?!o)|milf(?!or)|onlyfans|fansly|rehab|abortion|suicid|mentalhealth/;

const key = s => String(s).toLowerCase().replace(/-\d{4}$/, '').replace(/\.(com|net|org|io|co|app|me|ru|tv|gg|fr|de|uk|us|info|biz|xyz)$/, '').replace(/[^a-z0-9]/g, '');

export function isSensitive(name) {
  const k = key(name);
  // Essex, Sussex and Middlesex are places.
  return !!k && (NAMES.has(k) || WORDS.test(k.replace(/(es|us|dle)sex/g, '')));
}
