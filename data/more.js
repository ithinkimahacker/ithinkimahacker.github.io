// [name, link, what it does, flags]. The flags are explained at the top of people.js.

export const threats = {
  title: 'Threats',
  items: [
    {
      id: 'darkweb', title: 'Dark web', icon: 'eye-slash', desc: 'Sites that hide where they are. You can read about them without going there.',
      sections: [
        { tools: [
          ['Ahmia', 'https://ahmia.fi/', 'Searches .onion sites from a normal browser, and filters out abuse material.', 'p'],
          ['Tor Browser', 'https://www.torproject.org/', 'The browser that opens .onion sites and hides where you are.', 'i'],
          ['Tails', 'https://tails.net/', 'A whole system on a USB stick that leaves no trace on the computer.', 'i'],
          ['Tor Metrics', 'https://metrics.torproject.org/', 'How many people use Tor, from where, and through which relays.'],
          ['OnionSearch', 'https://github.com/megadose/OnionSearch', 'Asks several .onion search engines at once.', 'i'],
          ['SecureDrop directory', 'https://securedrop.org/directory/', 'The .onion addresses where newsrooms take tips.']
        ] }
      ]
    },
    {
      id: 'malware', title: 'Malware and scams', icon: 'bug', desc: 'Check a file, a link or a site before you trust it.',
      sections: [
        { title: 'Check a file or link', tools: [
          ['VirusTotal', 'https://www.virustotal.com/', 'Scans a file, link, domain or IP with 70 antivirus engines. Uploaded files are shared with security companies, so do not send private ones.'],
          ['Hybrid Analysis', 'https://hybrid-analysis.com/', 'Runs a suspect file in a safe box and shows what it does.'],
          ['ANY.RUN', 'https://any.run/', 'A safe box you can click around in while the malware runs. Free runs are public.', 'a l'],
          ['Triage', 'https://tria.ge/', 'A fast malware sandbox with public reports.', 'a'],
          ['Kaspersky OpenTIP', 'https://opentip.kaspersky.com/', 'What Kaspersky knows about a file, link or IP.'],
          ['Talos Reputation', 'https://talosintelligence.com/reputation_center', 'Cisco’s reputation score for an IP or domain.']
        ] },
        { title: 'Scams and phishing', tools: [
          ['ScamAdviser', 'https://www.scamadviser.com/', 'Rates how likely a shop or site is a scam.'],
          ['PhishTank', 'https://phishtank.org/', 'A shared list of fake login pages.'],
          ['OpenPhish', 'https://openphish.com/', 'Fresh phishing links, found automatically.'],
          ['URLhaus', 'https://urlhaus.abuse.ch/', 'Links that are handing out malware right now.']
        ] },
        { title: 'For researchers', tools: [
          ['MalwareBazaar', 'https://bazaar.abuse.ch/', 'Malware samples shared between researchers. The files are real malware.'],
          ['ThreatFox', 'https://threatfox.abuse.ch/', 'Addresses and files tied to known malware.'],
          ['vx-underground', 'https://vx-underground.org/', 'The largest public library of malware code, samples and papers. The samples are real and can harm your computer.', 'p'],
          ['Malpedia', 'https://malpedia.caad.fkie.fraunhofer.de/', 'An encyclopedia of malware families and the groups behind them.'],
          ['OTX', 'https://otx.alienvault.com/', 'Threat reports that researchers share with each other.', 'a'],
          ['Pulsedive', 'https://pulsedive.com/', 'Looks up an IP, domain or link in many threat feeds.', 'l'],
          ['MITRE ATT&CK', 'https://attack.mitre.org/', 'The catalogue of how attackers work, step by step.']
        ] },
        { title: 'Known holes', tools: [
          ['NVD', 'https://nvd.nist.gov/', 'The US database of known security holes.'],
          ['CISA KEV', 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', 'The holes that attackers are using right now.'],
          ['CVE Details', 'https://www.cvedetails.com/', 'Security holes by product, version and year.']
        ] }
      ]
    }
  ]
};

export const more = {
  title: 'More',
  items: [
    {
      id: 'toolkits', title: 'Toolkits and lists', icon: 'toolbox', desc: 'Bigger collections, and programs that run many look-ups for you.',
      sections: [
        { title: 'Other lists', tools: [
          ['OSINT Framework', 'https://osintframework.com/', 'The classic tree of free tools, sorted by what you start with.'],
          ['Bellingcat Toolkit', 'https://bellingcat.gitbook.io/toolkit', 'The tools Bellingcat’s own investigators use, each with a guide.'],
          ['IntelTechniques Tools', 'https://inteltechniques.com/tools/', 'Search forms that ask dozens of sites at once for a name, email, number or picture.', 'p'],
          ['Awesome OSINT', 'https://github.com/jivoi/awesome-osint', 'A long, well-kept list on GitHub.'],
          ['Cyber Detective’s collection', 'https://github.com/cipher387/osint_stuff_tool_collection', 'Over 1,000 tools, many of them little known.'],
          ['Nixintel’s resource list', 'https://start.me/p/rx6Qj8/nixintel-s-osint-resource-list', 'One investigator’s bookmarks, neatly sorted.'],
          ['The Ultimate OSINT Collection', 'https://start.me/p/DPYPMz/the-ultimate-osint-collection', 'A large page of tools, blogs and courses.'],
          ['MetaOSINT', 'https://metaosint.github.io/', 'Ranks tools by how many other lists name them.'],
          ['OSINT Dojo', 'https://www.osintdojo.com/', 'Resources and a path for beginners.'],
          ['OSINT Combine', 'https://www.osintcombine.com/free-osint-tools', 'Free tools from a training company.']
        ] },
        { title: 'Do many look-ups at once', tools: [
          ['osint.rocks', 'https://osint.rocks/', 'Runs Holehe, GHunt, Maigret and others from a web page. Nothing to install.', 'p'],
          ['SpiderFoot', 'https://github.com/smicallef/spiderfoot', 'Runs 200 look-ups on a name, domain or IP by itself.', 'i'],
          ['Maltego', 'https://www.maltego.com/', 'Draws the links between people, domains and accounts as a graph.', 'i a l'],
          ['theHarvester', 'https://github.com/laramies/theHarvester', 'Collects a company’s emails, names and subdomains from public sources.', 'i'],
          ['Recon-ng', 'https://github.com/lanmaster53/recon-ng', 'A workbench with modules for most kinds of look-up.', 'i'],
          ['Trace Labs OSINT VM', 'https://www.tracelabs.org/initiatives/osint-vm', 'A ready-made Linux with the usual tools installed.', 'i']
        ] }
      ]
    },
    {
      id: 'practice', title: 'Practice', icon: 'target', desc: 'Puzzles, games and guides to get good at this.',
      sections: [
        { title: 'Puzzles and games', tools: [
          ['Bellingcat Challenges', 'https://challenge.bellingcat.com/', 'Puzzles set by Bellingcat’s investigators.'],
          ['Sofia Santos’ exercises', 'https://gralhix.com/list-of-osint-exercises/', 'Over 30 geolocation and research puzzles with worked answers.'],
          ['OpenGuessr', 'https://openguessr.com/', 'Guess where a street photo was taken. Free, no account.'],
          ['GeoGuessr', 'https://www.geoguessr.com/', 'The well-known guess-the-place game.', 'a l'],
          ['Hacktoria', 'https://hacktoria.com/', 'Story-based practice cases.'],
          ['TryHackMe OhSINT', 'https://tryhackme.com/room/ohsint', 'A beginner room: what can you learn from one photo?', 'a']
        ] },
        { title: 'For a good cause', tools: [
          ['Trace Labs', 'https://www.tracelabs.org/', 'Contests that look for real missing people, together with the police.']
        ] },
        { title: 'Learn', tools: [
          ['Bellingcat guides', 'https://www.bellingcat.com/category/resources/', 'How-to articles from real investigations.'],
          ['Verification Handbook', 'https://verificationhandbook.com/', 'A free book on checking photos, videos and claims.'],
          ['Week in OSINT', 'https://sector035.nl/', 'A weekly letter with new tools and tricks.'],
          ['My OSINT Training', 'https://www.myosint.training/', 'Courses, some of them free.', 'l'],
        ] }
      ]
    },
    {
      id: 'remove', title: 'Remove yourself', icon: 'eraser', desc: 'Everything on this site works on you too. This is how to take your own data down.',
      sections: [
        { title: 'Start here', tools: [
          ['Results about you', 'https://myactivity.google.com/results-about-you', 'Finds search results with your phone, address or email and asks Google to remove them.', 'p a'],
          ['Big-Ass Data Broker Opt-Out List', 'https://github.com/yaelwrites/Big-Ass-Data-Broker-Opt-Out-List', 'How to get off the people search sites, one by one, kept up to date.', 'p'],
          ['JustDeleteMe', 'https://justdeleteme.xyz/', 'Direct links to delete your account on hundreds of sites, with how hard each one is.'],
          ['Your Digital Rights', 'https://yourdigitalrights.org/', 'Writes the legal request to see or delete your data, for any company.'],
          ['IntelTechniques workbook', 'https://inteltechniques.com/workbook.html', 'A step-by-step workbook for removing your data.'],
          ['Simple Opt Out', 'https://simpleoptout.com/', 'Direct links to switch off data sharing at big companies.']
        ] },
        { title: 'Opt out of the tools listed here', tools: [
          ['TruePeopleSearch opt-out', 'https://www.truepeoplesearch.com/removal', 'Remove your record.', 'US'],
          ['FastPeopleSearch opt-out', 'https://www.fastpeoplesearch.com/removal', 'Remove your record.', 'US'],
          ['That’s Them opt-out', 'https://thatsthem.com/optout', 'Remove your record.', 'US'],
          ['FamilyTreeNow opt-out', 'https://www.familytreenow.com/optout', 'Remove your record.', 'US'],
          ['PimEyes opt-out', 'https://pimeyes.com/en/opt-out-request-form', 'Stop your face from showing up in results.'],
          ['FaceCheck.ID opt-out', 'https://facecheck.id/Face-Search/RemoveMyPhotos', 'Remove your photos from its results.'],
          ['Truecaller opt-out', 'https://www.truecaller.com/unlisting', 'Unlist your phone number.'],
          ['Sync.me opt-out', 'https://sync.me/optout/', 'Remove your phone number.'],
          ['Google: outdated content', 'https://search.google.com/search-console/remove-outdated-content', 'Ask Google to drop a result for a page that changed or is gone.', 'a']
        ] },
        { title: 'Pictures', tools: [
          ['StopNCII', 'https://stopncii.org/', 'Stops intimate pictures shared without consent from spreading. The pictures stay on your device.'],
          ['Take It Down', 'https://takeitdown.ncmec.org/', 'The same help for pictures taken before you were 18.']
        ] },
        { title: 'Leave less behind', tools: [
          ['Have I Been Pwned: Notify me', 'https://haveibeenpwned.com/NotifyMe', 'Emails you when your address shows up in a new leak.'],
          ['SimpleLogin', 'https://simplelogin.io/', 'Gives every site a different email address, so leaks cannot be linked.', 'a l'],
          ['Privacy Guides', 'https://www.privacyguides.org/', 'Plain advice on browsers, phones and services that collect less.'],
          ['Surveillance Self-Defense', 'https://ssd.eff.org/', 'Step-by-step guides from the EFF for staying private.'],
          ['Security Planner', 'https://securityplanner.consumerreports.org/', 'Answer a few questions and get a short safety plan.'],
          ['Redact', 'https://redact.dev/', 'Deletes your old posts and messages in bulk.', 'i l']
        ] }
      ]
    }
  ]
};
