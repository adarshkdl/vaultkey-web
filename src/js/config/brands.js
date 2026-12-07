/**
 * Brand tables: social, mail, banks (+ IFSC codes), web logins, databases, apps, ID document
 * types, card networks and sign-in URLs. Pure data — lookups live in services/brand-resolver.js.
 */

// Ordered roughly by popularity in India — this order is also the quick-pick suggestion order
export const SOCIAL_BRANDS = [
  { id: 'whatsapp', name: 'WhatsApp', match: /whats\s*app/, domains: ['whatsapp.com'] },
  { id: 'instagram', name: 'Instagram', match: /instagram|(^|[^a-z])insta([^a-z]|$)|(^|[^a-z])ig([^a-z]|$)/, domains: ['instagram.com'] },
  { id: 'facebook', name: 'Facebook', match: /facebook(?!\s*messenger)|(^|[^a-z])fb([^a-z]|$)/, domains: ['facebook.com', 'fb.com'] },
  { id: 'youtube', name: 'YouTube', match: /you\s*tube|(^|[^a-z])yt([^a-z]|$)/, domains: ['youtube.com', 'youtu.be'] },
  { id: 'x', name: 'X / Twitter', match: /twitter|(^|[^a-z0-9])x([^a-z0-9]|$)/, domains: ['x.com', 'twitter.com'] },
  { id: 'linkedin', name: 'LinkedIn', match: /linked\s*in/, domains: ['linkedin.com'] },
  { id: 'telegram', name: 'Telegram', match: /telegram/, domains: ['telegram.org', 't.me'] },
  { id: 'snapchat', name: 'Snapchat', match: /snapchat|(^|[^a-z])snap([^a-z]|$)/, domains: ['snapchat.com'] },
  { id: 'threads', name: 'Threads', match: /threads/, domains: ['threads.net', 'threads.com'] },
  { id: 'pinterest', name: 'Pinterest', match: /pinterest/, domains: ['pinterest.com'] },
  { id: 'messenger', name: 'Messenger', match: /messenger/, domains: ['messenger.com'] },
  { id: 'reddit', name: 'Reddit', match: /reddit/, domains: ['reddit.com'] },
  { id: 'discord', name: 'Discord', match: /discord/, domains: ['discord.com', 'discord.gg'] },
  { id: 'quora', name: 'Quora', match: /quora/, domains: ['quora.com'] },
  { id: 'signal', name: 'Signal', match: /(^|[^a-z])signal([^a-z]|$)/, domains: ['signal.org'] },
  { id: 'tiktok', name: 'TikTok', match: /tik\s*tok/, domains: ['tiktok.com'] },
  { id: 'twitch', name: 'Twitch', match: /twitch/, domains: ['twitch.tv'] },
  { id: 'medium', name: 'Medium', match: /(^|[^a-z])medium([^a-z]|$)/, domains: ['medium.com'] },
  { id: 'bluesky', name: 'Bluesky', match: /blue\s*sky|(^|[^a-z])bsky([^a-z]|$)/, domains: ['bsky.app'] },
  { id: 'mastodon', name: 'Mastodon', match: /mastodon/, domains: ['mastodon.social', 'joinmastodon.org'] },
  { id: 'tumblr', name: 'Tumblr', match: /tumblr/, domains: ['tumblr.com'] },
  { id: 'behance', name: 'Behance', match: /behance/, domains: ['behance.net'] },
  { id: 'dribbble', name: 'Dribbble', match: /dribbble/, domains: ['dribbble.com'] },
  { id: 'vimeo', name: 'Vimeo', match: /vimeo/, domains: ['vimeo.com'] },
  { id: 'flickr', name: 'Flickr', match: /flickr/, domains: ['flickr.com'] },
  { id: 'wechat', name: 'WeChat', match: /we\s*chat/, domains: ['wechat.com'] },
  { id: 'viber', name: 'Viber', match: /viber/, domains: ['viber.com'] },
  { id: 'line', name: 'LINE', match: /(^|[^a-z])line([^a-z]|$)/, domains: ['line.me'] }
];

export const MAIL_BRANDS = [
  { id: 'gmail', name: 'Gmail', match: /gmail|google\s*(mail|workspace)|g\s*suite/, domains: ['gmail.com', 'googlemail.com', 'google.com'] },
  { id: 'outlook', name: 'Outlook', match: /outlook|hotmail|(^|[^a-z])(live|msn)([^a-z]|$)|(office|microsoft)\s*365/, domains: ['outlook.com', 'hotmail.com', 'live.com', 'msn.com', 'office.com', 'office365.com'] },
  { id: 'yahoo', name: 'Yahoo Mail', match: /yahoo|ymail/, domains: ['yahoo.com', 'ymail.com', 'yahoo.co.uk', 'yahoo.co.in', 'yahoo.co.jp', 'rocketmail.com'] },
  { id: 'icloud', name: 'iCloud Mail', match: /icloud|apple\s*mail/, domains: ['icloud.com', 'me.com', 'mac.com'] },
  { id: 'protonmail', name: 'Proton Mail', match: /proton/, domains: ['proton.me', 'protonmail.com', 'protonmail.ch', 'pm.me'] },
  { id: 'zoho', name: 'Zoho Mail', match: /zoho/, domains: ['zoho.com', 'zohomail.com', 'zoho.in', 'zoho.eu'] },
  { id: 'aol', name: 'AOL Mail', match: /(^|[^a-z])aol([^a-z]|$)/, domains: ['aol.com'] },
  { id: 'gmx', name: 'GMX Mail', match: /(^|[^a-z])gmx([^a-z]|$)/, domains: ['gmx.com', 'gmx.net', 'gmx.de'] },
  { id: 'hey', name: 'HEY', match: /(^|[^a-z])hey(\.com)?([^a-z]|$)/, domains: ['hey.com'] },
  { id: 'tuta', name: 'Tuta Mail', match: /tuta(nota)?([^a-z]|$)/, domains: ['tuta.com', 'tuta.io', 'tutanota.com', 'tutanota.de'] }
];

export const BANK_BRANDS = [
  { id: 'sbi', name: 'State Bank of India', match: /(^|[^a-z])sbi([^a-z]|$)|state\s*bank/, domains: ['sbi.co.in', 'onlinesbi.sbi', 'onlinesbi.com', 'sbi'] },
  { id: 'hdfc', name: 'HDFC Bank', match: /hdfc/, domains: ['hdfcbank.com', 'hdfc.com'] },
  { id: 'icici', name: 'ICICI Bank', match: /icici/, domains: ['icicibank.com'] },
  { id: 'axis', name: 'Axis Bank', match: /axis/, domains: ['axisbank.com'] },
  { id: 'kotak', name: 'Kotak Mahindra Bank', match: /kotak/, domains: ['kotak.com'] },
  { id: 'idfcfirst', name: 'IDFC FIRST Bank', match: /idfc/, domains: ['idfcfirstbank.com'] },
  { id: 'yesbank', name: 'YES Bank', match: /yes\s*bank/, domains: ['yesbank.in'] },
  { id: 'indusind', name: 'IndusInd Bank', match: /indusind/, domains: ['indusind.com'] },
  { id: 'federal', name: 'Federal Bank', match: /federal\s*bank/, domains: ['federalbank.co.in'] },
  { id: 'canara', name: 'Canara Bank', match: /canara/, domains: ['canarabank.com', 'canarabank.in'] },
  { id: 'pnb', name: 'Punjab National Bank', match: /(^|[^a-z])pnb([^a-z]|$)|punjab\s*national/, domains: ['pnbindia.in', 'pnb.co.in'] },
  { id: 'bankofbaroda', name: 'Bank of Baroda', match: /baroda|(^|[^a-z])bob([^a-z]|$)/, domains: ['bankofbaroda.in', 'bankofbaroda.com'] },
  { id: 'unionbank', name: 'Union Bank of India', match: /union\s*bank/, domains: ['unionbankofindia.co.in'] },
  { id: 'southindianbank', name: 'South Indian Bank', match: /south\s*indian\s*bank|(^|[^a-z])sib([^a-z]|$)/, domains: ['southindianbank.com'] },
  // Kerala banks, NBFCs & chit funds (FinCorp must precede Muthoot Finance)
  { id: 'ksfe', name: 'KSFE', match: /ksfe|kerala\s*state\s*financial/, domains: ['ksfe.com'] },
  { id: 'muthootfincorp', name: 'Muthoot FinCorp', match: /muthoot\s*fin\s*corp/, domains: ['muthootfincorp.com'] },
  { id: 'muthoot', name: 'Muthoot Finance', match: /muthoot/, domains: ['muthootfinance.com', 'onlinemuthoot.com'] },
  { id: 'manappuram', name: 'Manappuram Finance', match: /manappuram|(^|[^a-z])mafil([^a-z]|$)/, domains: ['manappuram.com'] },
  { id: 'esaf', name: 'ESAF Small Finance Bank', match: /(^|[^a-z])esaf([^a-z]|$)/, domains: ['esafbank.com'] },
  { id: 'keralabank', name: 'Kerala Bank', match: /kerala\s*bank|kerala\s*state\s*co-?\s*op/, domains: ['keralabank.co.in'] },
  { id: 'keralagramin', name: 'Kerala Gramin Bank', match: /kerala\s*gramin|(^|[^a-z])kgb([^a-z]|$)/, domains: ['keralagbank.com'] },
  { id: 'dhanlaxmi', name: 'Dhanlaxmi Bank', match: /dhan\s*la(x|ksh)mi/, domains: ['dhanbank.com'] },
  { id: 'csb', name: 'CSB Bank', match: /(^|[^a-z])csb([^a-z]|$)|catholic\s*syrian/, domains: ['csb.co.in'] },
  { id: 'chase', name: 'Chase', match: /chase/, domains: ['chase.com'] },
  { id: 'bankofamerica', name: 'Bank of America', match: /bank\s*of\s*america|(^|[^a-z])bofa([^a-z]|$)/, domains: ['bankofamerica.com'] },
  { id: 'wellsfargo', name: 'Wells Fargo', match: /wells\s*fargo/, domains: ['wellsfargo.com'] },
  { id: 'citi', name: 'Citi', match: /(^|[^a-z])citi(bank)?([^a-z]|$)/, domains: ['citi.com', 'citibank.com'] },
  { id: 'capitalone', name: 'Capital One', match: /capital\s*one/, domains: ['capitalone.com'] },
  { id: 'hsbc', name: 'HSBC', match: /hsbc/, domains: ['hsbc.com', 'hsbc.co.in', 'hsbc.co.uk'] },
  { id: 'barclays', name: 'Barclays', match: /barclays/, domains: ['barclays.com', 'barclays.co.uk'] },
  { id: 'standardchartered', name: 'Standard Chartered', match: /standard\s*chartered/, domains: ['sc.com'] },
  { id: 'deutschebank', name: 'Deutsche Bank', match: /deutsche\s*bank/, domains: ['db.com', 'deutsche-bank.de'] },
  { id: 'paytm', name: 'Paytm', match: /paytm/, domains: ['paytm.com'] },
  { id: 'phonepe', name: 'PhonePe', match: /phone\s*pe/, domains: ['phonepe.com'] },
  { id: 'googlepay', name: 'Google Pay', match: /google\s*pay|(^|[^a-z])g\s*pay([^a-z]|$)/, domains: ['pay.google.com'] },
  { id: 'paypal', name: 'PayPal', match: /paypal/, domains: ['paypal.com'] },
  { id: 'revolut', name: 'Revolut', match: /revolut/, domains: ['revolut.com'] },
  { id: 'wise', name: 'Wise', match: /(^|[^a-z])wise([^a-z]|$)|transferwise/, domains: ['wise.com'] },
  { id: 'monzo', name: 'Monzo', match: /monzo/, domains: ['monzo.com'] },
  { id: 'n26', name: 'N26', match: /(^|[^a-z0-9])n26([^a-z0-9]|$)/, domains: ['n26.com'] }
];

// First 4 letters of an IFSC code identify the bank (e.g. SBIN0070123 → SBI)
export const IFSC_BANK_CODES = {
  SBIN: 'sbi', HDFC: 'hdfc', ICIC: 'icici', UTIB: 'axis', KKBK: 'kotak', IDFB: 'idfcfirst',
  YESB: 'yesbank', INDB: 'indusind', FDRL: 'federal', CNRB: 'canara', PUNB: 'pnb', BARB: 'bankofbaroda',
  UBIN: 'unionbank', SIBL: 'southindianbank', ESMF: 'esaf', KLGB: 'keralagramin', DLXB: 'dhanlaxmi',
  CSBK: 'csb', CITI: 'citi', HSBC: 'hsbc', SCBL: 'standardchartered', DEUT: 'deutschebank',
  BARC: 'barclays', PYTM: 'paytm'
};

export const IFSC_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/;

// `icon` (optional): icon file in the set's folder when it isn't <id>.svg.
// iCoPS environments: matched only by their exact names (optionally prefixed "iCoPS") or their
// own addresses, so a title like "Dev server" doesn't pick up the iCoPS icon.
export const WEB_BRANDS = [
  { id: 'icops-live', name: 'Live', icon: 'icops.png', match: /^(icops\s*)?live$/, domains: ['icops.keralapolice.gov.in'] },
  { id: 'icops-qa', name: 'QA', icon: 'icops.png', match: /^(icops\s*)?qa$/, domains: ['casqa.ns.keralapolice.gov.in'] },
  { id: 'icops-staging', name: 'Staging', icon: 'icops.png', match: /^(icops\s*)?staging$/, domains: ['casstaging.ns.keralapolice.gov.in'] },
  { id: 'icops-dev', name: 'Dev', icon: 'icops.png', match: /^(icops\s*)?dev$/, domains: ['casdev.ns.keralapolice.gov.in'] },
  { id: 'github', name: 'GitHub', match: /git\s*hub/, domains: ['github.com'] },
  { id: 'gitlab', name: 'GitLab', match: /git\s*lab/, domains: ['gitlab.com'] },
  { id: 'bitbucket', name: 'Bitbucket', match: /bitbucket/, domains: ['bitbucket.org'] },
  { id: 'redmine', name: 'Redmine', match: /redmine/, domains: ['redmine.org'] },
  { id: 'rancher', name: 'Rancher', match: /rancher/, domains: ['rancher.com'] },
  { id: 'jira', name: 'Jira', match: /jira/, domains: [] },
  { id: 'confluence', name: 'Confluence', match: /confluence/, domains: [] },
  { id: 'jenkins', name: 'Jenkins', match: /jenkins/, domains: ['jenkins.io'] },
  { id: 'docker', name: 'Docker', match: /docker/, domains: ['docker.com', 'hub.docker.com'] },
  { id: 'kubernetes', name: 'Kubernetes', match: /kubernetes|(^|[^a-z0-9])k8s([^a-z0-9]|$)/, domains: ['kubernetes.io'] },
  { id: 'grafana', name: 'Grafana', match: /grafana/, domains: ['grafana.com', 'grafana.net'] },
  { id: 'portainer', name: 'Portainer', match: /portainer/, domains: ['portainer.io'] },
  { id: 'sonarqube', name: 'SonarQube', match: /sonar/, domains: ['sonarcloud.io'] },
  { id: 'figma', name: 'Figma', match: /figma/, domains: ['figma.com'] },
  { id: 'notion', name: 'Notion', match: /notion/, domains: ['notion.so', 'notion.com'] },
  { id: 'slack', name: 'Slack', match: /slack/, domains: ['slack.com'] },
  { id: 'netflix', name: 'Netflix', match: /netflix/, domains: ['netflix.com'] },
  { id: 'cloudflare', name: 'Cloudflare', match: /cloudflare/, domains: ['cloudflare.com'] },
  { id: 'digitalocean', name: 'DigitalOcean', match: /digital\s*ocean/, domains: ['digitalocean.com'] }
];

// Database engines: brand icon + default port + URI scheme for connection strings
export const DB_ENGINES = {
  postgresql: { name: 'PostgreSQL', port: '5432', scheme: 'postgresql', match: /postgres|(^|[^a-z])pg([^a-z]|$)/ },
  mysql: { name: 'MySQL', port: '3306', scheme: 'mysql', match: /mysql/ },
  mariadb: { name: 'MariaDB', port: '3306', scheme: 'mariadb', match: /maria/ },
  sqlserver: { name: 'SQL Server', port: '1433', scheme: 'sqlserver', match: /sql\s*server|mssql/ },
  oracle: { name: 'Oracle', port: '1521', scheme: 'oracle', match: /oracle/ },
  mongodb: { name: 'MongoDB', port: '27017', scheme: 'mongodb', match: /mongo/ },
  redis: { name: 'Redis', port: '6379', scheme: 'redis', match: /redis/ },
  sqlite: { name: 'SQLite', port: '', scheme: 'sqlite', match: /sqlite/ },
  elasticsearch: { name: 'Elasticsearch', port: '9200', scheme: 'https', match: /elastic/ },
  cassandra: { name: 'Cassandra', port: '9042', scheme: 'cassandra', match: /cassandra/ },
  other: { name: 'Database', port: '', scheme: 'db', match: null }
};

export const DB_BRANDS = Object.entries(DB_ENGINES)
  .filter(([, e]) => e.match)
  .map(([id, e]) => ({ id, name: e.name, match: e.match, domains: [] }));

// App accounts: popular apps (order matters — more specific names first)
export const APP_BRANDS = [
  { id: 'primevideo', name: 'Prime Video', match: /prime\s*video|amazon\s*prime/, domains: ['primevideo.com'] },
  { id: 'amazon', name: 'Amazon', match: /amazon/, domains: ['amazon.in', 'amazon.com'] },
  { id: 'flipkart', name: 'Flipkart', match: /flipkart/, domains: ['flipkart.com'] },
  { id: 'myntra', name: 'Myntra', match: /myntra/, domains: ['myntra.com'] },
  { id: 'meesho', name: 'Meesho', match: /meesho/, domains: ['meesho.com'] },
  { id: 'swiggy', name: 'Swiggy', match: /swiggy|instamart/, domains: ['swiggy.com'] },
  { id: 'zomato', name: 'Zomato', match: /zomato/, domains: ['zomato.com'] },
  { id: 'blinkit', name: 'Blinkit', match: /blinkit|grofers/, domains: ['blinkit.com'] },
  { id: 'bigbasket', name: 'BigBasket', match: /big\s*basket|bb\s*now/, domains: ['bigbasket.com'] },
  { id: 'dunzo', name: 'Dunzo', match: /dunzo/, domains: ['dunzo.com'] },
  { id: 'uber', name: 'Uber', match: /(^|[^a-z])uber([^a-z]|$)/, domains: ['uber.com'] },
  { id: 'ola', name: 'Ola', match: /(^|[^a-z])ola([^a-z]|$)/, domains: ['olacabs.com'] },
  { id: 'rapido', name: 'Rapido', match: /rapido/, domains: ['rapido.bike'] },
  { id: 'irctc', name: 'IRCTC', match: /irctc|rail\s*connect/, domains: ['irctc.co.in'] },
  { id: 'makemytrip', name: 'MakeMyTrip', match: /make\s*my\s*trip|(^|[^a-z])mmt([^a-z]|$)/, domains: ['makemytrip.com'] },
  { id: 'airbnb', name: 'Airbnb', match: /airbnb/, domains: ['airbnb.com'] },
  { id: 'bookmyshow', name: 'BookMyShow', match: /book\s*my\s*show/, domains: ['bookmyshow.com'] },
  { id: 'hotstar', name: 'Hotstar', match: /hotstar|disney/, domains: ['hotstar.com'] },
  { id: 'spotify', name: 'Spotify', match: /spotify/, domains: ['spotify.com'] },
  { id: 'youtubemusic', name: 'YouTube Music', match: /youtube\s*music|yt\s*music/, domains: ['music.youtube.com'] },
  { id: 'digilocker', name: 'DigiLocker', match: /digi\s*locker/, domains: ['digilocker.gov.in'] },
  { id: 'cred', name: 'CRED', match: /(^|[^a-z])cred([^a-z]|$)/, domains: ['cred.club'] },
  { id: 'truecaller', name: 'Truecaller', match: /truecaller/, domains: ['truecaller.com'] },
  { id: 'googleplay', name: 'Google Play', match: /google\s*play|play\s*store/, domains: ['play.google.com'] },
  { id: 'googlemeet', name: 'Google Meet', match: /google\s*meet/, domains: ['meet.google.com'] },
  { id: 'google', name: 'Google', match: /(^|[^a-z])google([^a-z]|$)/, domains: ['google.com'] },
  { id: 'appstore', name: 'App Store', match: /app\s*store/, domains: ['apps.apple.com'] },
  { id: 'icloud', name: 'iCloud', match: /icloud/, domains: ['icloud.com'] },
  { id: 'apple', name: 'Apple', match: /apple/, domains: ['apple.com'] },
  { id: 'microsoftteams', name: 'Microsoft Teams', match: /(^|[^a-z])teams([^a-z]|$)/, domains: ['teams.microsoft.com'] },
  { id: 'zoom', name: 'Zoom', match: /(^|[^a-z])zoom([^a-z]|$)/, domains: ['zoom.us'] },
  { id: 'linkedin', name: 'LinkedIn', match: /linked\s*in/, domains: ['linkedin.com'] },
  { id: 'canva', name: 'Canva', match: /canva/, domains: ['canva.com'] },
  { id: 'duolingo', name: 'Duolingo', match: /duolingo/, domains: ['duolingo.com'] },
  { id: 'tinder', name: 'Tinder', match: /tinder/, domains: ['tinder.com'] }
];

export const APP_PLATFORMS = { both: 'Android & iOS', android: 'Android', ios: 'iOS', web: 'Web & Mobile' };

export const APP_METHODS = {
  password: 'Password', otp: 'Mobile OTP', google: 'Google sign-in',
  apple: 'Apple sign-in', facebook: 'Facebook sign-in', other: 'SSO / other'
};

// ID proof document types: label, number format, whether the document expires
export const ID_DOC_TYPES = {
  aadhaar: {
    name: 'Aadhaar', numberLabel: 'Aadhaar Number', placeholder: '1234 5678 9012', hint: '12 digits',
    pattern: /^[2-9][0-9]{11}$/, error: 'Aadhaar number must be 12 digits (it never starts with 0 or 1).',
    normalize: (v) => v.replace(/\D/g, ''), expires: false, issuer: 'UIDAI',
    match: /aadh?aa?r|(^|[^a-z])uid([^a-z]|$)/
  },
  pan: {
    name: 'PAN Card', numberLabel: 'PAN', placeholder: 'ABCDE1234F', hint: 'Format ABCDE1234F',
    pattern: /^[A-Z]{5}[0-9]{4}[A-Z]$/, error: 'PAN must look like ABCDE1234F (5 letters, 4 digits, 1 letter).',
    normalize: (v) => v.replace(/\s/g, '').toUpperCase(), expires: false, issuer: 'Income Tax Department',
    match: /(^|[^a-z])pan([^a-z]|$)/
  },
  voter: {
    name: 'Voter ID', numberLabel: 'EPIC Number', placeholder: 'ABC1234567', hint: '3 letters + 7 digits',
    pattern: /^[A-Z]{3}[0-9]{7}$/, error: 'Voter ID (EPIC) number must be 3 letters followed by 7 digits.',
    normalize: (v) => v.replace(/\s/g, '').toUpperCase(), expires: false, issuer: '',
    match: /voter|(^|[^a-z])epic([^a-z]|$)|election/
  },
  dl: {
    name: 'Driving Licence', numberLabel: 'Licence Number', placeholder: 'KL07 20150012345', hint: 'e.g. KL07 20150012345',
    pattern: /^[A-Z0-9][A-Z0-9 /-]{5,25}$/, error: 'Licence number should be 6–26 letters/digits (spaces, "-" or "/" allowed).',
    normalize: (v) => v.trim().replace(/\s+/g, ' ').toUpperCase(), expires: true, issuer: '',
    match: /driving|licen[cs]e|(^|[^a-z])dl([^a-z]|$)/
  },
  passport: {
    name: 'Passport', numberLabel: 'Passport Number', placeholder: 'A1234567', hint: '1 letter + 7 digits',
    pattern: /^[A-Z][0-9]{7}$/, error: 'Indian passport number must be 1 letter followed by 7 digits.',
    normalize: (v) => v.replace(/\s/g, '').toUpperCase(), expires: true, issuer: '',
    match: /passport/
  },
  govtid: {
    name: 'Govt / Office ID', numberLabel: 'ID Number', placeholder: 'e.g., EMP-20418', hint: '',
    pattern: /^[A-Z0-9][A-Z0-9 /-]{1,29}$/, error: 'ID number should be 2–30 letters/digits.',
    normalize: (v) => v.trim().replace(/\s+/g, ' ').toUpperCase(), expires: true, issuer: '',
    match: /(office|employee|staff|company)\s*(id|card)|govt\.?\s*id|service\s*id/
  },
  ration: {
    name: 'Ration Card', numberLabel: 'Ration Card Number', placeholder: 'e.g., 1234567890', hint: '',
    pattern: /^[A-Z0-9][A-Z0-9 /-]{3,29}$/, error: 'Ration card number should be 4–30 letters/digits.',
    normalize: (v) => v.trim().replace(/\s+/g, ' ').toUpperCase(), expires: false, issuer: 'Civil Supplies Department',
    match: /ration/
  },
  other: {
    name: 'Other ID', numberLabel: 'Document Number', placeholder: 'Document number', hint: '',
    pattern: /^[A-Z0-9][A-Z0-9 ./-]{1,29}$/, error: 'Document number should be 2–30 letters/digits.',
    normalize: (v) => v.trim().replace(/\s+/g, ' ').toUpperCase(), expires: true, issuer: '',
    match: /^$/
  }
};

export const ID_BRANDS = Object.entries(ID_DOC_TYPES)
  .filter(([id]) => id !== 'other')
  .map(([id, t]) => ({ id, name: t.name, match: t.match, domains: [] }));

// Brand icon sets are scoped to their category so e.g. a Gmail username
// on a Netflix login doesn't turn that login into a Gmail icon.
// `explicitField` is an item field that names the brand directly (bank name, DB engine).
export const BRAND_SETS = {
  'Social Media': { dir: 'assets/social/', brands: SOCIAL_BRANDS },
  'Mail Accounts': { dir: 'assets/mail/', brands: MAIL_BRANDS, useEmailDomain: true },
  'Banking / Finance': { dir: 'assets/banks/', brands: BANK_BRANDS, explicitField: 'bank' },
  'Web Logins': { dir: 'assets/web/', brands: WEB_BRANDS },
  'Database Connections': { dir: 'assets/databases/', brands: DB_BRANDS, explicitField: 'engine' },
  'ID Proofs': { dir: 'assets/ids/', brands: ID_BRANDS, explicitField: 'docType' },
  'App Accounts': { dir: 'assets/apps/', brands: APP_BRANDS }
};

// Sign-in page for each listed brand, used to auto-fill "Website URL" when a group is picked.
// Brands not listed here fall back to https://<first domain>; self-hosted tools get no URL.
export const BRAND_LOGIN_URLS = {
  // Social
  whatsapp: 'https://web.whatsapp.com', instagram: 'https://www.instagram.com', facebook: 'https://www.facebook.com',
  youtube: 'https://www.youtube.com', x: 'https://x.com', linkedin: 'https://www.linkedin.com',
  telegram: 'https://web.telegram.org', snapchat: 'https://www.snapchat.com', threads: 'https://www.threads.net',
  pinterest: 'https://www.pinterest.com', messenger: 'https://www.messenger.com', reddit: 'https://www.reddit.com',
  discord: 'https://discord.com/app', quora: 'https://www.quora.com', signal: 'https://signal.org',
  tiktok: 'https://www.tiktok.com', twitch: 'https://www.twitch.tv', medium: 'https://medium.com',
  bluesky: 'https://bsky.app', mastodon: 'https://mastodon.social', tumblr: 'https://www.tumblr.com',
  behance: 'https://www.behance.net', dribbble: 'https://dribbble.com', vimeo: 'https://vimeo.com',
  flickr: 'https://www.flickr.com', wechat: 'https://web.wechat.com', viber: 'https://www.viber.com', line: 'https://line.me',
  // Mail
  gmail: 'https://mail.google.com', outlook: 'https://outlook.live.com', yahoo: 'https://mail.yahoo.com',
  icloud: 'https://www.icloud.com/mail', protonmail: 'https://mail.proton.me', zoho: 'https://mail.zoho.com',
  aol: 'https://mail.aol.com', gmx: 'https://www.gmx.com', hey: 'https://app.hey.com', tuta: 'https://app.tuta.com',
  // Banks (official home pages; net-banking links live there)
  sbi: 'https://www.onlinesbi.sbi', hdfc: 'https://www.hdfcbank.com', icici: 'https://www.icicibank.com',
  axis: 'https://www.axisbank.com', kotak: 'https://www.kotak.com', idfcfirst: 'https://www.idfcfirstbank.com',
  yesbank: 'https://www.yesbank.in', indusind: 'https://www.indusind.com', federal: 'https://www.federalbank.co.in',
  canara: 'https://canarabank.com', pnb: 'https://www.pnbindia.in', bankofbaroda: 'https://www.bankofbaroda.in',
  unionbank: 'https://www.unionbankofindia.co.in', southindianbank: 'https://www.southindianbank.com',
  ksfe: 'https://ksfe.com', muthoot: 'https://www.muthootfinance.com', muthootfincorp: 'https://www.muthootfincorp.com',
  manappuram: 'https://www.manappuram.com', esaf: 'https://www.esafbank.com', keralabank: 'https://keralabank.co.in',
  keralagramin: 'https://keralagbank.com', dhanlaxmi: 'https://www.dhanbank.com', csb: 'https://www.csb.co.in',
  hsbc: 'https://www.hsbc.co.in', googlepay: 'https://pay.google.com',
  // Web logins
  'icops-live': 'https://icops.keralapolice.gov.in', 'icops-qa': 'https://casqa.ns.keralapolice.gov.in',
  'icops-staging': 'https://casstaging.ns.keralapolice.gov.in', 'icops-dev': 'http://casdev.ns.keralapolice.gov.in',
  github: 'https://github.com', gitlab: 'https://gitlab.com', bitbucket: 'https://bitbucket.org',
  docker: 'https://hub.docker.com', grafana: 'https://grafana.com', sonarqube: 'https://sonarcloud.io',
  figma: 'https://www.figma.com', notion: 'https://www.notion.so', slack: 'https://slack.com/signin',
  netflix: 'https://www.netflix.com', cloudflare: 'https://dash.cloudflare.com', digitalocean: 'https://cloud.digitalocean.com'
};

// Each company hosts these at its own address, so there is no single URL to fill in
export const SELF_HOSTED_BRANDS = new Set(['redmine', 'rancher', 'jira', 'confluence', 'jenkins', 'portainer', 'kubernetes']);

export const CARD_NETWORKS = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  maestro: 'Maestro',
  rupay: 'RuPay',
  amex: 'American Express',
  discover: 'Discover',
  diners: 'Diners Club',
  jcb: 'JCB',
  unionpay: 'UnionPay'
};

export const LOAN_ACCOUNT_TYPES = ['Gold Loan', 'Loan'];

// Passports & licences take weeks to renew, so warn 90 days ahead
export const ID_EXPIRY_OPTS = { soonDays: 90, future: 'Expires in', past: 'Expired', today: 'Expires today' };
