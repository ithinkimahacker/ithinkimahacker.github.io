// Each tool is [name, link, what it does, flags].
// Flags, split by spaces: p = one of the "feels illegal" picks, a = needs a free account, l = only part of it is free,
// i = a program you install, and a country code (US, UK, SG ...) when it only covers that place.
// Keep the words short and plain. One sentence says what the tool does, not how good it is.

export default {
  title: 'Find people',
  items: [
    {
      id: 'people', title: 'People', icon: 'users', desc: 'Start with a name and find what is public about that person.',
      sections: [
        { title: 'Search a name', tools: [
          ['Webmii', 'https://webmii.com/', 'Gathers public web results about a name on one page.'],
          ['IDCrawl', 'https://www.idcrawl.com/', 'Searches social networks, usernames and public records for a name in one go.'],
          ['PeekYou', 'https://www.peekyou.com/', 'Links a name to social profiles and web pages.'],
          ['TruePeopleSearch', 'https://www.truepeoplesearch.com/', 'Addresses, phone numbers and relatives of people in the US. It only opens from the US.', 'p US'],
          ['FastPeopleSearch', 'https://www.fastpeoplesearch.com/', 'The same kind of people search, by name, phone number or address.', 'US'],
          ['That’s Them', 'https://thatsthem.com/', 'Reverse look-up by name, address, phone, email or IP address.', 'US l'],
          ['FamilyTreeNow', 'https://www.familytreenow.com/', 'Family history records that also show living people, their ages and relatives.', 'US'],
          ['192.com', 'https://www.192.com/', 'People search from the voters’ list and the phone book.', 'UK l'],
          ['Canada411', 'https://www.canada411.ca/', 'The phone book: people and businesses.', 'CA'],
          ['Infobel', 'https://www.infobel.com/', 'Phone books for most countries in one place.']
        ] },
        { title: 'Work and study', tools: [
          ['Recruitin', 'https://recruitin.net/', 'Builds a Google search that finds LinkedIn profiles without logging in.'],
          ['RocketReach', 'https://rocketreach.co/', 'Finds work emails and phone numbers of people at a company.', 'a l'],
          ['ContactOut', 'https://contactout.com/', 'Finds personal emails and phone numbers behind LinkedIn profiles.', 'a l'],
          ['Google Scholar', 'https://scholar.google.com/', 'What someone has published, and who they wrote it with.'],
          ['ORCID', 'https://orcid.org/', 'Researcher profiles with their works, employers and funding.']
        ] },
        { title: 'Family and graves', tools: [
          ['FamilySearch', 'https://www.familysearch.org/', 'Billions of birth, marriage, death and census records.', 'a'],
          ['Find a Grave', 'https://www.findagrave.com/', 'Photos and details of graves around the world.'],
          ['BillionGraves', 'https://billiongraves.com/', 'Gravestone photos with their exact place on a map.', 'a'],
          ['Legacy', 'https://www.legacy.com/', 'Death notices from newspapers, which often name the whole family.']
        ] }
      ]
    },
    {
      id: 'usernames', title: 'Usernames', icon: 'identification-badge', desc: 'People reuse the same name everywhere. One username can lead to all their accounts.',
      sections: [
        { tools: [
          ['WhatsMyName', 'https://whatsmyname.app/', 'Checks hundreds of sites for a username, from your browser.', 'p'],
          ['Sherlock', 'https://github.com/sherlock-project/sherlock', 'Checks 400+ sites for a username.', 'i'],
          ['Maigret', 'https://github.com/soxoj/maigret', 'Checks 3,000+ sites and writes a report of what each profile says.', 'i'],
          ['Blackbird', 'https://github.com/p1ngul1n0/blackbird', 'Searches hundreds of sites by username or by email.', 'i'],
          ['Linkook', 'https://github.com/JackJuly/linkook', 'Follows the links between one person’s accounts to find more of them.', 'i'],
          ['Social Analyzer', 'https://github.com/qeeqbox/social-analyzer', 'Finds a profile on 1,000 sites and rates how sure each match is.', 'i'],
          ['Snoop', 'https://github.com/snooppr/snoop', 'Username search with a very large list of sites, strong on Russian ones.', 'i'],
          ['Instant Username Search', 'https://instantusername.com/', 'Checks 100+ sites while you type.'],
          ['Namechk', 'https://namechk.com/', 'Shows where a username is taken and where it is free.'],
          ['UserSearch', 'https://usersearch.com/', 'Searches usernames, emails and phone numbers across forums, dating and gaming sites.', 'a'],
          ['Keybase', 'https://keybase.io/', 'People prove here which accounts are theirs, so one name leads to the others.']
        ] }
      ]
    },
    {
      id: 'emails', title: 'Email addresses', icon: 'envelope-simple', desc: 'Find who is behind an address, where it has accounts, and whether it is real.',
      sections: [
        { title: 'Who is behind it', tools: [
          ['Epieos', 'https://epieos.com/', 'Finds the Google account, name and map reviews behind an email or phone number.', 'p l'],
          ['Holehe', 'https://github.com/megadose/holehe', 'Checks 120+ sites to see if an email has an account there.', 'i'],
          ['GHunt', 'https://github.com/mxrch/GHunt', 'Digs into a Google account from its email address.', 'i'],
          ['Mailcat', 'https://github.com/sharsil/mailcat', 'Finds which email providers have an address with a given nickname.', 'i'],
          ['h8mail', 'https://github.com/khast3x/h8mail', 'Looks an email up in leak services and local leak files.', 'i'],
          ['Gravatar', 'https://gravatar.com/site/check/', 'Shows the profile picture tied to an email address.'],
          ['Predicta Search', 'https://www.predictasearch.com/', 'Finds the accounts linked to an email or phone number.', 'a l']
        ] },
        { title: 'A company’s addresses', tools: [
          ['Hunter', 'https://hunter.io/', 'Lists the email addresses a company uses and the pattern they follow.', 'a l'],
          ['Phonebook.cz', 'https://phonebook.cz/', 'Lists emails, links and subdomains for a domain. By Intelligence X.', 'a'],
          ['Skymem', 'https://www.skymem.info/', 'Lists email addresses found on a domain’s public pages.']
        ] },
        { title: 'Is it real', tools: [
          ['Hunter Email Verifier', 'https://hunter.io/email-verifier', 'Checks whether an address can receive email.', 'l'],
          ['EmailRep', 'https://emailrep.io/', 'Scores how trustworthy an address is and where it has been seen.', 'l'],
          ['MXToolbox', 'https://mxtoolbox.com/', 'Tests a domain’s mail servers, block lists and email security records.'],
          ['Google Messageheader', 'https://toolbox.googleapps.com/apps/messageheader/', 'Paste an email’s hidden headers to see the path it took.']
        ] }
      ]
    },
    {
      id: 'phones', title: 'Phone numbers', icon: 'device-mobile', desc: 'Find the name, network and reports behind a number.',
      sections: [
        { title: 'Who is calling', tools: [
          ['Truecaller', 'https://www.truecaller.com/', 'Shows the name millions of people saved a number under.', 'p a'],
          ['Sync.me', 'https://sync.me/', 'Caller name and spam look-up for numbers worldwide.', 'l'],
          ['NumLookup', 'https://www.numlookup.com/', 'Reverse look-up that gives the owner’s name and network.', 'US l'],
          ['Spy Dialer', 'https://www.spydialer.com/', 'Reverse look-up that can also play the owner’s voicemail greeting.', 'p US'],
          ['Tellows', 'https://www.tellows.com/', 'What other people reported about a number: spam, scam or safe.'],
          ['Should I Answer', 'https://www.shouldianswer.com/', 'Ratings of unknown callers from people who got the same call.'],
          ['800notes', 'https://800notes.com/', 'A forum where people report who called and what they wanted.', 'US'],
          ['ScamShield', 'https://www.scamshield.gov.sg/', 'Check a number, link or message for scams. By the government.', 'SG']
        ] },
        { title: 'What the number says', tools: [
          ['Free Carrier Lookup', 'https://freecarrierlookup.com/', 'Shows the network and line type of a number.'],
          ['PhoneInfoga', 'https://github.com/sundowndev/phoneinfoga', 'Gathers the country, network and web traces of a number.', 'i'],
          ['Ignorant', 'https://github.com/megadose/ignorant', 'Checks whether a phone number has an account on some sites.', 'i'],
          ['Numverify', 'https://numverify.com/', 'Checks a number and gives its network and line type.', 'a l']
        ] }
      ]
    },
    {
      id: 'leaks', title: 'Leaks', icon: 'shield-warning', desc: 'Data stolen from companies ends up public. These show what is out there.',
      sections: [
        { title: 'Check an account', tools: [
          ['Have I Been Pwned', 'https://haveibeenpwned.com/', 'The best known leak check, for email addresses and phone numbers.'],
          ['Pwned Passwords', 'https://haveibeenpwned.com/Passwords', 'Checks a password against hundreds of millions of leaked ones without sending it.'],
          ['XposedOrNot', 'https://xposedornot.com/', 'Leak check that explains what each leak exposed.'],
          ['LeakCheck', 'https://leakcheck.io/', 'Searches billions of leaked records by email, username or phone number.', 'l'],
          ['DeHashed', 'https://dehashed.com/', 'Searches leaked records by email, name, phone, address or IP. Full results cost money.', 'a l'],
          ['Intelligence X', 'https://intelx.io/', 'Searches leaks, pastes, the dark web and old documents.', 'p l'],
          ['Hudson Rock', 'https://www.hudsonrock.com/free-tools', 'Says whether password-stealing malware took logins for an email or a site.'],
          ['Mozilla Monitor', 'https://monitor.mozilla.org/', 'Watches your email address and tells you about new leaks.', 'a'],
          ['Cybernews leak check', 'https://cybernews.com/personal-data-leak-check/', 'Checks an email or phone number against leaked collections.'],
          ['F-Secure Identity Theft Checker', 'https://www.f-secure.com/en/identity-theft-checker', 'Emails you a report of what leaked with your address.'],
          ['Scattered Secrets', 'https://scatteredsecrets.com/', 'Shows the leaked passwords of accounts you can prove are yours.', 'a'],
          ['Leak-Lookup', 'https://leak-lookup.com/', 'Searches thousands of leaks by email, username, IP or phone.', 'a l'],
          ['Malwarebytes Digital Footprint', 'https://www.malwarebytes.com/digital-footprint', 'Scans for your exposed passwords and personal details.', 'a']
        ] },
        { title: 'Leaked files', tools: [
          ['DDoSecrets', 'https://ddosecrets.org/', 'An archive of hacked and leaked files, kept for reporters and researchers.', 'p'],
          ['WikiLeaks', 'https://wikileaks.org/', 'Leaked government and company documents you can search.'],
        ] },
        { title: 'Who got hacked', tools: [
          ['Ransomware.live', 'https://www.ransomware.live/', 'Tracks which companies ransomware gangs say they hacked, day by day.', 'p'],
          ['RansomLook', 'https://www.ransomlook.io/', 'Follows the posts of ransomware groups and their victims.'],
          ['DataBreaches.net', 'https://databreaches.net/', 'News on new breaches, often before the company admits it.']
        ] }
      ]
    },
    {
      id: 'social', title: 'Social media', icon: 'chats-circle', desc: 'Search posts, see deleted ones, and read what a profile gives away.',
      sections: [
        { title: 'Any network', tools: [
          ['Social Searcher', 'https://www.social-searcher.com/', 'Searches public posts on many networks at once.', 'l'],
          ['Social Blade', 'https://socialblade.com/', 'Follower and view history of YouTube, Twitch, Instagram, X and TikTok accounts.'],
          ['Strava Heatmap', 'https://www.strava.com/maps/global-heatmap', 'Where people run and ride. It once showed secret army bases.', 'p']
        ] },
        { title: 'X', tools: [
          ['X Advanced Search', 'https://x.com/search-advanced', 'Search posts by words, account, date and place.', 'a'],
        ] },
        { title: 'Facebook and Instagram', tools: [
          ['Lookup-ID', 'https://lookup-id.com/', 'Finds the number ID of a Facebook profile, page or group.'],
          ['Who posted what?', 'https://whopostedwhat.com/', 'Searches Facebook posts by keyword and date.'],
          ['Instaloader', 'https://instaloader.github.io/', 'Downloads public Instagram profiles, posts and stories with their details.', 'i']
        ] },
        { title: 'TikTok and Snapchat', tools: [
          ['TikTok Timestamp', 'https://bellingcat.github.io/tiktok-timestamp/', 'Gets the exact upload time of a TikTok video from its link.'],
          ['TikTok Creative Center', 'https://ads.tiktok.com/business/creativecenter/', 'Trending hashtags, songs, creators and videos by country.']
        ] },
        { title: 'Reddit', tools: [
          ['Arctic Shift', 'https://arctic-shift.photon-reddit.com/', 'Searches an archive of Reddit posts and comments, also deleted ones.', 'p'],
          ['PullPush', 'https://pullpush.io/', 'Another Reddit archive you can search by user, word or date.'],
          ['Reveddit', 'https://www.reveddit.com/', 'Shows the posts of a user that moderators removed.']
        ] },
        { title: 'Telegram and Discord', tools: [
          ['TGStat', 'https://tgstat.com/', 'Search and statistics for Telegram channels and groups.'],
          ['Telemetr', 'https://telemetr.io/', 'Growth, views and posts of Telegram channels.'],
          ['Telegago', 'https://cse.google.com/cse?cx=006368593537057042503:efxu7xprihg', 'A Google search that only looks inside public Telegram.'],
          ['Telepathy', 'https://github.com/proseltd/Telepathy-Community', 'Saves a Telegram chat and maps who talks to whom.', 'i'],
          ['discord.id', 'https://discord.id/', 'Turns a Discord ID into the account’s name, picture and the day it was made.'],
          ['Disboard', 'https://disboard.org/', 'Search public Discord servers by topic.']
        ] },
        { title: 'Games and streams', tools: [
          ['SteamID', 'https://steamid.io/', 'Converts Steam names and IDs and shows the profile behind them.'],
          ['SteamDB', 'https://steamdb.info/calculator/', 'What a Steam account owns, what it is worth and the hours played.'],
          ['TwitchTracker', 'https://twitchtracker.com/', 'Stream history, viewers and followers of any Twitch channel.'],
          ['SullyGnome', 'https://sullygnome.com/', 'Twitch statistics by channel, game and day.']
        ] },
        { title: 'Bluesky', tools: [
          ['ClearSky', 'https://clearsky.app/', 'Shows who blocks a Bluesky account and which lists it is on.', 'p']
        ] }
      ]
    }
  ]
};
