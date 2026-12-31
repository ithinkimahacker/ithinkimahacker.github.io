// [name, link, what it does, flags]. The flags are explained at the top of people.js.

export default {
  title: 'The internet',
  items: [
    {
      id: 'domains', title: 'Domains', icon: 'globe', desc: 'Find who owns a web address, what else they own, and what hides under it.',
      sections: [
        { title: 'Who owns it', tools: [
          ['ICANN Lookup', 'https://lookup.icann.org/', 'The official registration record of a domain.'],
          ['who.is', 'https://who.is/', 'Registration and DNS records of a domain on one page.'],
          ['DomainTools Whois', 'https://whois.domaintools.com/', 'Registration records with some of their history.', 'l'],
          ['Whoxy', 'https://www.whoxy.com/', 'Reverse WHOIS: other domains registered with the same name or email.', 'p l'],
          ['ViewDNS.info', 'https://viewdns.info/', 'Twenty look-ups in one place: sites on the same server, old addresses, reverse WHOIS.'],
          ['Whoisology', 'https://whoisology.com/', 'Links domains that share an owner detail.', 'a l']
        ] },
        { title: 'What is under it', tools: [
          ['crt.sh', 'https://crt.sh/', 'Every security certificate issued for a domain, which gives away hidden subdomains.', 'p'],
          ['DNSDumpster', 'https://dnsdumpster.com/', 'Maps a domain’s servers and subdomains.'],
          ['SecurityTrails', 'https://securitytrails.com/', 'DNS history: where a domain pointed years ago.', 'a l'],
          ['Subdomain Finder', 'https://subdomainfinder.c99.nl/', 'Lists the subdomains of a domain in seconds.'],
          ['DNSlytics', 'https://dnslytics.com/', 'Domains that share a server, a mail server or a tracking ID.', 'l'],
          ['HackerTarget', 'https://hackertarget.com/ip-tools/', 'Free DNS, WHOIS and reverse look-ups, 50 a day.', 'l'],
          ['Robtex', 'https://www.robtex.com/', 'Shows how domains, servers and networks hang together.'],
          ['DNS Checker', 'https://dnschecker.org/', 'Asks DNS servers around the world what a domain points to.'],
          ['dnstwist', 'https://dnstwist.it/', 'Finds lookalike domains made to fool people.'],
          ['Amass', 'https://github.com/owasp-amass/amass', 'Maps everything a company has online from public sources.', 'i'],
          ['Subfinder', 'https://github.com/projectdiscovery/subfinder', 'Collects subdomains from dozens of public sources.', 'i']
        ] },
        { title: 'Sites with the same owner', tools: [
          ['PublicWWW', 'https://publicwww.com/', 'Searches the source code of websites. Find every site that uses the same tracking ID.', 'p l'],
          ['BuiltWith', 'https://builtwith.com/', 'What a site is built with, and which other sites share its IDs.', 'l'],
          ['AnalyzeID', 'https://analyzeid.com/', 'Finds sites run by the same owner through shared ad and tracking IDs.'],
          ['Wappalyzer', 'https://www.wappalyzer.com/', 'Names the software behind a website.', 'l'],
          ['Host.io', 'https://host.io/', 'Domains that share a server, a tracking ID or links.', 'a l']
        ] }
      ]
    },
    {
      id: 'ips', title: 'IP addresses', icon: 'network', desc: 'Find who runs an address, where it is, and what it has been used for.',
      sections: [
        { title: 'Who and where', tools: [
          ['IPinfo', 'https://ipinfo.io/', 'Owner, rough place and kind of any IP address.'],
          ['IP Location', 'https://www.iplocation.net/', 'Compares what several location databases say about an IP.'],
          ['MaxMind demo', 'https://www.maxmind.com/en/geoip-demo', 'The location database most websites use. Try 25 addresses a day.'],
          ['Hurricane Electric BGP', 'https://bgp.he.net/', 'Which networks a company owns and who they connect to.'],
          ['bgp.tools', 'https://bgp.tools/', 'A clear view of any network and its routes.'],
          ['RIPEstat', 'https://stat.ripe.net/', 'Everything known about an IP range or network, with history.'],
          ['PeeringDB', 'https://www.peeringdb.com/', 'Where networks meet, and which data centres they sit in.']
        ] },
        { title: 'What it has done', tools: [
          ['I Know What You Download', 'https://iknowwhatyoudownload.com/', 'Shows the torrents shared from an IP address. Try your own.', 'p'],
          ['AbuseIPDB', 'https://www.abuseipdb.com/', 'Reports of an IP used for attacks or spam.'],
          ['GreyNoise', 'https://viz.greynoise.io/', 'Says if an IP is scanning the whole internet, and what for.', 'l'],
          ['Spur', 'https://spur.us/context/me', 'Says if an IP is a VPN, a proxy or a home connection.', 'l'],
          ['IPQualityScore', 'https://www.ipqualityscore.com/free-ip-lookup-proxy-vpn-test', 'Fraud score of an IP, and whether it is a proxy or VPN.', 'l'],
          ['Scamalytics', 'https://scamalytics.com/ip', 'Fraud risk of an IP address, as dating and shop sites see it.'],
          ['ExoneraTor', 'https://metrics.torproject.org/exonerator.html', 'Says whether an IP was part of the Tor network on a given day.'],
          ['Spamhaus', 'https://check.spamhaus.org/', 'Checks whether an IP or domain is on the main spam block lists.']
        ] },
        { title: 'What your own browser tells', tools: [
          ['BrowserLeaks', 'https://browserleaks.com/', 'Everything your browser gives away: address, fonts, graphics card and more.', 'p'],
          ['Cover Your Tracks', 'https://coveryourtracks.eff.org/', 'Tests how easy your browser is to recognise and follow.'],
          ['DNS leak test', 'https://www.dnsleaktest.com/', 'Shows whether your VPN is leaking the sites you visit.']
        ] }
      ]
    },
    {
      id: 'devices', title: 'Exposed devices', icon: 'webcam', desc: 'Search engines for things that are connected to the internet, not for web pages.',
      sections: [
        { tools: [
          ['Shodan', 'https://www.shodan.io/', 'Finds cameras, routers, servers and factory machines that are online.', 'p l'],
          ['Shodan InternetDB', 'https://internetdb.shodan.io/', 'Open ports and known holes of an IP address. No account, no key.'],
          ['Censys', 'https://platform.censys.io/', 'Every server on the internet and the certificates it shows.', 'a l'],
          ['ZoomEye', 'https://www.zoomeye.ai/', 'A device search engine from China with a wide view of Asia.', 'a l'],
          ['FOFA', 'https://en.fofa.info/', 'Searches devices and sites by what they run.', 'a l'],
          ['Netlas', 'https://netlas.io/', 'Scans of the whole internet, with domains and certificates.', 'a l'],
          ['Criminal IP', 'https://www.criminalip.io/', 'Scores how risky an IP or domain is, with what runs on it.', 'a l'],
          ['LeakIX', 'https://leakix.net/', 'Lists servers that are leaking data or are badly set up.', 'p'],
          ['ONYPHE', 'https://www.onyphe.com/', 'A search engine for what companies leave open to the internet.', 'a l'],
          ['FullHunt', 'https://fullhunt.io/', 'Finds everything a company has facing the internet.', 'a l'],
          ['Hunter.how', 'https://hunter.how/', 'Another device search engine with a generous free tier.', 'a l'],
          ['GrayhatWarfare', 'https://buckets.grayhatwarfare.com/', 'Searches the files in open cloud storage buckets.', 'p l']
        ] }
      ]
    },
    {
      id: 'websites', title: 'Websites and archives', icon: 'clock-counter-clockwise', desc: 'See what a page said before it changed, and open links without risk.',
      sections: [
        { title: 'Go back in time', tools: [
          ['Wayback Machine', 'https://web.archive.org/', 'Old versions of almost any web page, back to 1996.'],
          ['archive.today', 'https://archive.ph/', 'Saves a page as it looks right now, and keeps it.'],
          ['CachedView', 'https://cachedview.nl/', 'Looks for a saved copy of a page in several caches.'],
          ['Common Crawl', 'https://index.commoncrawl.org/', 'An open copy of billions of web pages that you can search by address.'],
          ['Carbon Date', 'https://carbondate.cs.odu.edu/', 'Estimates when a web page was first made.'],
          ['Visualping', 'https://visualping.io/', 'Tells you when a page changes.', 'a l']
        ] },
        { title: 'Look before you click', tools: [
          ['urlscan.io', 'https://urlscan.io/', 'Opens a link for you and shows a screenshot and everything the page loaded.', 'p'],
          ['Browserling', 'https://www.browserling.com/', 'Opens a risky link in a throwaway browser that is not on your computer.', 'l'],
          ['CheckShortURL', 'https://checkshorturl.com/', 'Shows where a short link really goes.'],
          ['WhereGoes', 'https://wheregoes.com/', 'Lists every stop a link makes before the final page.'],
          ['Safe Browsing status', 'https://transparencyreport.google.com/safe-browsing/search', 'Says whether Google thinks a site is unsafe.']
        ] },
        { title: 'What a site runs and tracks', tools: [
          ['Blacklight', 'https://themarkup.org/blacklight', 'Scans a site and lists its trackers, screen recorders and fingerprinting.', 'p'],
          ['Web-Check', 'https://web-check.xyz/', 'One page with everything public about a site: DNS, certificates, headers and trackers.'],
          ['SSL Labs', 'https://www.ssllabs.com/ssltest/', 'A deep test of how well a site’s secure connection is set up.'],
          ['Mozilla Observatory', 'https://developer.mozilla.org/en-US/observatory', 'Grades the security settings of a website.'],
          ['Similarweb', 'https://www.similarweb.com/', 'Estimated visitors of any site and where they come from.', 'l'],
          ['Ahrefs Backlink Checker', 'https://ahrefs.com/backlink-checker', 'The top 100 pages that link to a site.', 'l'],
          ['WhoTracks.me', 'https://www.ghostery.com/whotracksme', 'Which tracking companies are on which websites.']
        ] }
      ]
    },
    {
      id: 'search', title: 'Search and dorks', icon: 'list-magnifying-glass', desc: 'A dork is a search written so exactly that it finds things nobody meant to show.',
      sections: [
        { title: 'Dorks', tools: [
          ['Google Hacking Database', 'https://www.exploit-db.com/google-hacking-database', 'Thousands of ready Google searches that find open files, cameras and logins.', 'p'],
          ['DorkSearch', 'https://dorksearch.com/', 'Builds Google dorks from ready-made parts.'],
          ['Google Advanced Search', 'https://www.google.com/advanced_search', 'Search one site, one file type or one date range without learning the codes.']
        ] },
        { title: 'Other search engines', tools: [
          ['Yandex', 'https://yandex.com/', 'Strong where Google is weak: Russia, Eastern Europe, faces.'],
          ['Bing', 'https://www.bing.com/', 'Finds pages Google leaves out.'],
          ['Baidu', 'https://www.baidu.com/', 'The search engine for anything in China.'],
          ['DuckDuckGo', 'https://duckduckgo.com/', 'Does not shape results to you, so everyone sees the same answer.'],
          ['Brave Search', 'https://search.brave.com/', 'Its own index, not a copy of Google or Bing.'],
          ['Mojeek', 'https://www.mojeek.com/', 'A small independent index with different results.'],
          ['Marginalia', 'https://marginalia-search.com/', 'Finds small, old-style websites that big engines bury.'],
          ['SearXNG', 'https://searx.space/', 'Asks many search engines at once, without tracking.'],
        ] },
        { title: 'Search inside things', tools: [
          ['grep.app', 'https://grep.app/', 'Searches the code of a million public Git projects in a second.'],
          ['GitHub code search', 'https://github.com/search?type=code', 'Finds passwords, keys and internal names that people pushed by mistake.', 'a'],
          ['SearchCode', 'https://searchcode.com/', 'Searches public source code from many code hosts.'],
          ['NAPALM FTP Indexer', 'https://www.searchftps.net/', 'Searches the files on public FTP servers.', 'p'],
          ['DocumentCloud', 'https://www.documentcloud.org/', 'Millions of source documents that newsrooms uploaded.'],
          ['Listen Notes', 'https://www.listennotes.com/', 'Searches podcasts by what was said in them.', 'l'],
          ['GDELT', 'https://www.gdeltproject.org/', 'Follows the world’s news in 100 languages, searchable by place and theme.']
        ] },
        { title: 'Get told', tools: [
          ['Google Alerts', 'https://www.google.com/alerts', 'Emails you when a name or phrase shows up on a new page.', 'a'],
          ['Talkwalker Alerts', 'https://www.talkwalker.com/alerts', 'Alerts that also cover blogs and forums.', 'a'],
          ['Google Trends', 'https://trends.google.com/', 'What people search for, by place and over time.']
        ] }
      ]
    },
    {
      id: 'files', title: 'Files and code', icon: 'file-code', desc: 'Files carry names, dates and paths. Code keeps its whole past.',
      sections: [
        { title: 'Hidden details in documents', tools: [
          ['FOCA', 'https://github.com/ElevenPaths/FOCA', 'Pulls names, software and folder paths out of a company’s public documents.', 'i'],
          ['Metagoofil', 'https://github.com/opsdisk/metagoofil', 'Finds a domain’s public documents with Google and downloads them.', 'i'],
          ['HexEd.it', 'https://hexed.it/', 'Opens any file byte by byte, in your browser.']
        ] },
        { title: 'Code and its history', tools: [
          ['Software Heritage', 'https://archive.softwareheritage.org/', 'An archive of public source code, also of projects that were deleted.'],
          ['GH Archive', 'https://www.gharchive.org/', 'Every public GitHub event since 2011, so deleted things can still be found.'],
          ['GitFive', 'https://github.com/mxrch/GitFive', 'Finds the names and emails behind a GitHub account.', 'i'],
          ['TruffleHog', 'https://github.com/trufflesecurity/trufflehog', 'Finds passwords and keys left in code and its history.', 'i'],
          ['Gitleaks', 'https://github.com/gitleaks/gitleaks', 'Scans a Git project for secrets.', 'i'],
          ['deps.dev', 'https://deps.dev/', 'Who made a software package, what it depends on and its known holes.']
        ] },
        { title: 'Decode', tools: [
          ['CyberChef', 'https://gchq.github.io/CyberChef/', 'Decodes, decrypts and converts almost any data, in your browser.'],
          ['Unfurl', 'https://hindsig.ht/unfurl/', 'Breaks a long link into parts and reads the times and IDs hidden in it.'],
          ['dCode', 'https://www.dcode.fr/en', 'Names a cipher or code from a sample, and solves it.']
        ] }
      ]
    }
  ]
};
