// [name, link, what it does, flags]. The flags are explained at the top of people.js.

export default {
  title: 'Money and records',
  items: [
    {
      id: 'companies', title: 'Companies', icon: 'buildings', desc: 'See who is behind a company, what it sells, who it buys from and what it pays.',
      sections: [
        { title: 'Who is behind it', tools: [
          ['OpenCorporates', 'https://opencorporates.com/', 'The largest open list of companies and their officers: over 200 million.', 'p l'],
          ['Companies House', 'https://find-and-update.company-information.service.gov.uk/', 'Every company, with its directors, their birth months and the filed accounts.', 'p UK'],
          ['SEC EDGAR', 'https://www.sec.gov/edgar/search/', 'Search the full text of every filing by listed companies since 2001.', 'US'],
          ['ICIJ Offshore Leaks', 'https://offshoreleaks.icij.org/', 'Who is behind 800,000 offshore companies, from the Panama Papers and other leaks.', 'p'],
          ['OCCRP Aleph', 'https://aleph.occrp.org/', 'Company records, leaks and court files gathered by investigative reporters.'],
          ['North Data', 'https://www.northdata.com/', 'European company records drawn as a web of people and firms.', 'EU l'],
          ['GLEIF', 'https://search.gleif.org/', 'The worldwide register of company IDs, with who owns whom.'],
          ['Corporation Wiki', 'https://www.corporationwiki.com/', 'Draws the links between officers and their other companies.', 'US'],
          ['BizFile', 'https://www.bizfile.gov.sg/', 'The company register. A name search is free.', 'SG l'],
          ['Crunchbase', 'https://www.crunchbase.com/', 'Startups, their founders, funding and investors.', 'a l'],
          ['LittleSis', 'https://littlesis.org/', 'Maps who knows whom among powerful people and companies.']
        ] },
        { title: 'Sanctions', tools: [
          ['OpenSanctions', 'https://www.opensanctions.org/', 'People and companies under sanctions, and politicians, in one search.'],
          ['OFAC sanctions search', 'https://sanctionssearch.ofac.treas.gov/', 'The official US sanctions list.', 'US']
        ] },
        { title: 'What it sells and buys', tools: [
          ['ImportYeti', 'https://www.importyeti.com/', 'US customs records: see any company’s suppliers and shipments.', 'p US'],
          ['Meta Ad Library', 'https://www.facebook.com/ads/library/', 'Every ad now running on Facebook and Instagram, from any page.', 'p'],
          ['Google Ads Transparency', 'https://adstransparency.google.com/', 'Every ad a company runs on Google and YouTube.'],
          ['TikTok Ad Library', 'https://library.tiktok.com/', 'Ads shown on TikTok in Europe, and who paid for them.', 'EU'],
          ['LinkedIn Ad Library', 'https://www.linkedin.com/ad-library/', 'Ads that ran on LinkedIn, by company.'],
          ['WIPO Brand Database', 'https://branddb.wipo.int/', 'Trademarks worldwide, also by picture.'],
          ['Google Patents', 'https://patents.google.com/', 'What a company or person has invented and filed.'],
          ['USAspending', 'https://www.usaspending.gov/', 'Every US government contract and grant, by company.', 'US'],
          ['Violation Tracker', 'https://violationtracker.goodjobsfirst.org/', 'Fines and penalties that companies paid.', 'US']
        ] },
        { title: 'What it pays', tools: [
          ['H1B Data', 'https://h1bdata.info/', 'The exact salaries companies filed for visa workers, by company and job.', 'p US'],
          ['Levels.fyi', 'https://www.levels.fyi/', 'Pay at tech companies by level, sent in by employees.'],
          ['Nonprofit Explorer', 'https://projects.propublica.org/nonprofits/', 'Tax filings of charities, with what their top people are paid.', 'US'],
          ['Charity Commission', 'https://register-of-charities.charitycommission.gov.uk/', 'Accounts, trustees and pay bands of every charity.', 'UK']
        ] }
      ]
    },
    {
      id: 'records', title: 'Public records', icon: 'gavel', desc: 'Courts, donations, pay and secret files that the law made public.',
      sections: [
        { title: 'Courts and wanted lists', tools: [
          ['Judyrecords', 'https://www.judyrecords.com/', 'Search over 700 million US court cases by name.', 'p US'],
          ['CourtListener', 'https://www.courtlistener.com/', 'Millions of US court opinions and filings.', 'US'],
          ['BAILII', 'https://www.bailii.org/', 'Court judgments of the UK and Ireland.', 'UK'],
          ['eLitigation', 'https://www.elitigation.sg/gd', 'Court judgments.', 'SG'],
          ['WorldLII', 'http://www.worldlii.org/', 'Court decisions from 120 countries in one search.'],
          ['Federal inmate locator', 'https://www.bop.gov/inmateloc/', 'Find anyone held in a US federal prison since 1982.', 'p US'],
          ['Interpol Red Notices', 'https://www.interpol.int/How-we-work/Notices/Red-Notices/View-Red-Notices', 'People wanted around the world.'],
          ['FBI Most Wanted', 'https://www.fbi.gov/wanted', 'Wanted and missing people, with rewards.', 'US'],
          ['EU Most Wanted', 'https://eumostwanted.eu/', 'Europe’s most wanted fugitives.', 'EU'],
          ['NamUs', 'https://namus.nij.ojp.gov/', 'Missing people and unidentified remains.', 'US']
        ] },
        { title: 'Money in politics', tools: [
          ['FEC donor look-up', 'https://www.fec.gov/data/receipts/individual-contributions/', 'Who gave money to campaigns: name, city, employer and amount.', 'p US'],
          ['OpenSecrets', 'https://www.opensecrets.org/', 'Follows donations and lobbying money.', 'US'],
          ['Electoral Commission', 'https://search.electoralcommission.org.uk/', 'Donations and loans to parties and politicians.', 'UK']
        ] },
        { title: 'Pay and property', tools: [
          ['OpenPayrolls', 'https://openpayrolls.com/', 'What public employees earn, by name.', 'p US'],
          ['FederalPay', 'https://www.federalpay.org/employees', 'Pay of federal government employees, by name.', 'US'],
          ['Transparent California', 'https://transparentcalifornia.com/', 'Pay and pensions of public employees in California.', 'US'],
          ['Open Payments', 'https://openpaymentsdata.cms.gov/', 'What drug and device makers paid each doctor.', 'p US'],
          ['NETR Online', 'https://publicrecords.netronline.com/', 'Links to the property and deed records of every county.', 'US'],
          ['Zillow', 'https://www.zillow.com/', 'Sale history, price and inside photos of homes.', 'US'],
          ['Price Paid Data', 'https://landregistry.data.gov.uk/app/ppd', 'What every home in England and Wales sold for.', 'UK'],
          ['data.gov.sg', 'https://data.gov.sg/', 'Open government data, with flat resale prices and much more.', 'SG']
        ] },
        { title: 'Licences', tools: [
          ['FAA Airmen Inquiry', 'https://amsrvs.registry.faa.gov/airmeninquiry/', 'Look up any pilot’s certificates by name.', 'US'],
          ['NPI Registry', 'https://npiregistry.cms.hhs.gov/', 'Every doctor, nurse and clinic with a provider number.', 'US']
        ] },
        { title: 'Once secret', tools: [
          ['CIA Reading Room', 'https://www.cia.gov/readingroom/', 'Millions of pages of CIA files that are no longer secret.', 'p'],
          ['FBI Vault', 'https://vault.fbi.gov/', 'The FBI’s released files on people and events.', 'p'],
          ['MuckRock', 'https://www.muckrock.com/', 'Files that people got from governments through records requests.'],
          ['National Security Archive', 'https://nsarchive.gwu.edu/', 'Released US government documents on war, spying and foreign policy.'],
          ['The Black Vault', 'https://www.theblackvault.com/', 'Millions of pages of released government files, collected by one man.'],
          ['National Archives Discovery', 'https://discovery.nationalarchives.gov.uk/', 'Over 30 million records, many to download.', 'UK']
        ] }
      ]
    },
    {
      id: 'crypto', title: 'Crypto', icon: 'currency-btc', desc: 'Every payment is public for ever. These read the ledger and put names on wallets.',
      sections: [
        { title: 'Read the ledger', tools: [
          ['Blockchain.com Explorer', 'https://www.blockchain.com/explorer', 'Look up any Bitcoin or Ethereum address or payment.'],
          ['mempool.space', 'https://mempool.space/', 'Bitcoin payments as they happen.'],
          ['Etherscan', 'https://etherscan.io/', 'Every Ethereum address and payment, with name labels for known wallets.'],
          ['Solscan', 'https://solscan.io/', 'The same for Solana.'],
          ['TRONSCAN', 'https://tronscan.org/', 'The same for Tron, where a lot of scam money moves.'],
          ['BscScan', 'https://bscscan.com/', 'The same for BNB Chain.']
        ] },
        { title: 'Follow the money', tools: [
          ['Arkham', 'https://intel.arkm.com/', 'Puts names on wallets: exchanges, funds and famous people.', 'p a'],
          ['DeBank', 'https://debank.com/', 'Everything a wallet holds, across chains and apps.'],
          ['MetaSleuth', 'https://metasleuth.io/', 'Draws where money went, across chains.', 'l'],
          ['Breadcrumbs', 'https://www.breadcrumbs.app/', 'Draws the path of funds as a graph you can share.', 'a l'],
          ['WalletExplorer', 'https://www.walletexplorer.com/', 'Groups Bitcoin addresses into wallets and names the known ones.'],
          ['ENS', 'https://app.ens.domains/', 'Finds the wallet behind a .eth name, and the profile set on it.'],
          ['Dune', 'https://dune.com/', 'Charts and data that people built from blockchain records.', 'a']
        ] },
        { title: 'Scams', tools: [
          ['Chainabuse', 'https://www.chainabuse.com/', 'Reports of addresses used in scams.'],
          ['Whale Alert', 'https://whale-alert.io/', 'Very large transfers, as they happen.']
        ] }
      ]
    }
  ]
};
