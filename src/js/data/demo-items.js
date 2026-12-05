/**
 * The sample entries earlier versions put in every new vault (all data fictional). They are no
 * longer added; this list is kept only so loadState() can remove any that are still unchanged on a
 * device (see removeUntouchedSampleItems in core/storage.js).
 */

export const LEGACY_SAMPLE_ITEMS = [
  // 1. Mail Accounts — Gmail (3), Outlook (1) & Proton Mail (1)
  {
    id: 'demo-mail-gmail-personal',
    type: 'login',
    category: 'Mail Accounts',
    group: 'Gmail',
    title: 'Personal Gmail',
    username: 'alex.rivera@gmail.com',
    password: 'Tr4!nW9@mB7#pL2v',
    url: 'https://mail.google.com',
    favorite: true,
    notes: 'Primary personal inbox with hardware 2FA enabled.'
  },
  {
    id: 'demo-mail-gmail-work',
    type: 'login',
    category: 'Mail Accounts',
    group: 'Gmail',
    title: 'Work Gmail',
    username: 'alex@northstar-labs.io',
    password: 'Ns8$kP3!wQ6@vR2m',
    url: 'https://mail.google.com',
    favorite: false,
    notes: 'Google Workspace company account.'
  },
  {
    id: 'demo-mail-gmail-backup',
    type: 'login',
    category: 'Mail Accounts',
    group: 'Gmail',
    title: 'Backup Gmail',
    username: 'alex.backup2026@gmail.com',
    password: 'backup123',
    url: 'https://mail.google.com',
    favorite: false,
    notes: 'Recovery inbox — update weak password soon.'
  },
  {
    id: 'demo-mail-outlook-uni',
    type: 'login',
    category: 'Mail Accounts',
    group: 'Outlook',
    title: 'University Mail',
    username: 'arivera@alumni.state.edu',
    password: 'Alum#2026!Campus9',
    url: 'https://outlook.office.com',
    favorite: false,
    notes: 'Alumni email & Office 365 portal.'
  },
  {
    id: 'demo-mail-proton',
    type: 'login',
    category: 'Mail Accounts',
    group: 'Proton Mail',
    title: 'Private Inbox',
    username: 'alex.rivera@proton.me',
    password: 'Pr0t0n!Vault#88Sec',
    url: 'https://mail.proton.me',
    favorite: false,
    notes: 'End-to-end encrypted mail for sensitive correspondence.'
  },

  // 2. Banking / Finance — ATM Cards (3) & Online Banking (1)
  {
    id: 'demo-bank-chase-card',
    type: 'card',
    category: 'Banking / Finance',
    group: 'ATM Cards',
    title: 'Chase Sapphire Credit',
    bank: 'Chase',
    network: '',
    cardholder: 'ALEX RIVERA',
    cardNumber: '4147 2093 8412 4821',
    expiry: '09/29',
    cvv: '742',
    pin: '4829',
    favorite: true,
    notes: 'Primary travel & dining rewards credit card.'
  },
  {
    id: 'demo-bank-hdfc-card',
    type: 'card',
    category: 'Banking / Finance',
    group: 'ATM Cards',
    title: 'HDFC Debit Card',
    bank: 'HDFC Bank',
    network: '',
    cardholder: 'ALEX RIVERA',
    cardNumber: '5241 6702 8819 7305',
    expiry: '05/30',
    cvv: '318',
    pin: '9051',
    favorite: false,
    notes: 'Savings account debit card. Daily ATM limit ₹50,000.'
  },
  {
    id: 'demo-bank-sbi-card',
    type: 'card',
    category: 'Banking / Finance',
    group: 'ATM Cards',
    title: 'SBI RuPay Debit',
    bank: 'State Bank of India',
    network: 'rupay',
    cardholder: 'ALEX RIVERA',
    cardNumber: '6522 9410 3378 2216',
    expiry: '11/28',
    cvv: '561',
    pin: '7302',
    favorite: false,
    notes: 'RuPay debit card linked to SBI savings account.'
  },
  {
    id: 'demo-bank-acct-sbi',
    type: 'account',
    category: 'Banking / Finance',
    group: 'Bank Accounts',
    title: 'SBI Savings',
    bank: 'State Bank of India',
    accountHolder: 'ALEX RIVERA',
    accountNumber: '38291047562',
    accountType: 'Savings',
    ifsc: 'SBIN0070123',
    branch: 'Kochi Main Branch',
    micr: '682002004',
    swift: 'SBININBB',
    customerId: '81234567890',
    upiId: 'alexrivera@sbi',
    favorite: true,
    notes: 'Primary savings account — linked to the SBI RuPay debit card.'
  },
  {
    id: 'demo-bank-acct-federal',
    type: 'account',
    category: 'Banking / Finance',
    group: 'Bank Accounts',
    title: 'Federal Bank Salary',
    bank: '',
    accountHolder: 'ALEX RIVERA',
    accountNumber: '14560100078321',
    accountType: 'Salary',
    ifsc: 'FDRL0001456',
    branch: 'Ernakulam MG Road',
    micr: '682049002',
    swift: '',
    customerId: '',
    upiId: 'alexrivera@fbl',
    favorite: false,
    notes: 'Salary credit account (bank detected from IFSC).'
  },
  {
    id: 'demo-ksfe-sugama',
    type: 'account',
    category: 'Banking / Finance',
    group: 'KSFE',
    title: 'KSFE Sugama',
    bank: 'KSFE',
    accountHolder: 'ALEX RIVERA',
    accountNumber: 'SG/0457/1023',
    accountType: 'Sugama',
    ifsc: '',
    branch: 'KSFE Ernakulam Main',
    micr: '',
    swift: '',
    customerId: 'KSFE-118204',
    upiId: '',
    favorite: false,
    notes: 'Sugama deposit account — chitty instalments are paid from here.'
  },
  {
    id: 'demo-ksfe-goldloan',
    type: 'account',
    category: 'Banking / Finance',
    group: 'KSFE',
    title: 'KSFE Gold Loan',
    bank: 'KSFE',
    accountHolder: 'ALEX RIVERA',
    accountNumber: 'GL/2026/04512',
    accountType: 'Gold Loan',
    ifsc: '',
    branch: 'KSFE Ernakulam Main',
    micr: '',
    swift: '',
    customerId: 'KSFE-118204',
    upiId: '',
    loanAmount: '150000',
    interestRate: '9.5',
    loanDate: '2026-01-10',
    dueDate: '2026-12-20',
    goldWeight: '32.5',
    favorite: true,
    notes: 'Pledged: 1 chain + 2 bangles (22K). Renew or close before the due date.'
  },
  {
    id: 'demo-bank-chase-portal',
    type: 'login',
    category: 'Banking / Finance',
    group: 'Online Banking',
    title: 'Chase Online Portal',
    username: 'alexrivera_fin',
    password: 'Ch@se92!Vault#7K',
    url: 'https://secure.chase.com',
    favorite: true,
    notes: 'Checking, savings, and card autopay dashboard.'
  },

  // 3. Social Media — Instagram (2) & X / Twitter (1)
  {
    id: 'demo-social-ig-personal',
    type: 'login',
    category: 'Social Media',
    group: 'Instagram',
    title: 'Personal Profile',
    username: '@alex.rivera',
    password: 'Ig#94Sunset!Lens2',
    url: 'https://instagram.com',
    favorite: false,
    notes: 'Personal photography & travel stories.'
  },
  {
    id: 'demo-social-ig-design',
    type: 'login',
    category: 'Social Media',
    group: 'Instagram',
    title: 'Design Portfolio',
    username: '@rivera.ui.studio',
    password: 'Ux$82Pixel!Grid7',
    url: 'https://instagram.com/rivera.ui.studio',
    favorite: true,
    notes: 'UI/UX design showcase & client inquiries.'
  },
  {
    id: 'demo-social-x-main',
    type: 'login',
    category: 'Social Media',
    group: 'X / Twitter',
    title: 'Main Handle',
    username: '@alexrivera_dev',
    password: 'Tw!73Spark#Code9',
    url: 'https://x.com',
    favorite: false,
    notes: 'Tech updates and open-source announcements.'
  },

  // 4. Web Logins — GitHub (2), Redmine (1), Rancher (1) & Streaming (1)
  {
    id: 'demo-web-gh-personal',
    type: 'login',
    category: 'Web Logins',
    group: 'GitHub',
    title: 'Personal GitHub',
    username: 'alexrivera-dev',
    password: 'G9#kL2!vP8$mQ4xR',
    url: 'https://github.com',
    favorite: true,
    notes: 'Open-source repositories & personal SSH tokens.'
  },
  {
    id: 'demo-web-gh-work',
    type: 'login',
    category: 'Web Logins',
    group: 'GitHub',
    title: 'Work Enterprise',
    username: 'arivera@northstar-labs.io',
    password: 'Ent5%zH7!cN2@bK9',
    url: 'https://github.com/northstar-labs',
    favorite: false,
    notes: 'Corporate org repositories with SSO.'
  },
  {
    id: 'demo-web-redmine',
    type: 'login',
    category: 'Web Logins',
    group: 'Redmine',
    title: 'Team Redmine',
    username: 'arivera',
    password: 'Rm#42Issue!Track8',
    url: 'https://redmine.northstar-labs.io',
    favorite: false,
    notes: 'Issue tracker for the platform & infra projects.'
  },
  {
    id: 'demo-web-rancher',
    type: 'login',
    category: 'Web Logins',
    group: 'Rancher',
    title: 'Rancher Console',
    username: 'admin',
    password: 'Rn!93Herd#Kube5x',
    url: 'https://rancher.northstar-labs.io',
    favorite: false,
    notes: 'Manages the prod & staging Kubernetes clusters.'
  },
  {
    id: 'demo-web-netflix',
    type: 'login',
    category: 'Web Logins',
    group: 'Streaming',
    title: 'Netflix Family',
    username: 'alex.rivera@gmail.com',
    password: 'StreamNight#2026!',
    url: 'https://netflix.com',
    favorite: false,
    notes: '4K Ultra HD family plan — Profile PIN: 4821.'
  },

  // 5. WiFi Credentials — Home WiFi (2) & Office WiFi (1)
  {
    id: 'demo-wifi-home-5g',
    type: 'wifi',
    category: 'WiFi Credentials',
    group: 'Home WiFi',
    title: 'Home_5G_Fiber',
    securityType: 'WPA3',
    wifiPassword: 'Fiber!98Mesh#2026',
    routerIp: '192.168.1.1',
    favorite: true,
    notes: 'Main 5GHz Wi-Fi 6E mesh network in living room.'
  },
  {
    id: 'demo-wifi-home-guest',
    type: 'wifi',
    category: 'WiFi Credentials',
    group: 'Home WiFi',
    title: 'Home_Guest',
    securityType: 'WPA2',
    wifiPassword: 'guest1234',
    routerIp: '192.168.1.1',
    favorite: false,
    notes: 'Isolated VLAN 20 guest WiFi — rotate weak password.'
  },
  {
    id: 'demo-wifi-office',
    type: 'wifi',
    category: 'WiFi Credentials',
    group: 'Office WiFi',
    title: 'Corp-Secure-WiFi',
    securityType: 'WPA3',
    wifiPassword: 'N0rthSt@r!Wlan88',
    routerIp: '10.10.0.1',
    favorite: false,
    notes: '5th floor engineering wing access point.'
  },

  // 6. IP Config — Home Lab (2) & Cloud Servers (1)
  {
    id: 'demo-ip-router',
    type: 'ip',
    category: 'IP Config',
    group: 'Home Lab',
    title: 'Main Router',
    ipAddress: '192.168.1.1',
    subnet: '255.255.255.0 (/24)',
    gateway: '192.168.1.1',
    dns: '1.1.1.1, 9.9.9.9',
    portUser: 'admin (HTTPS 443)',
    secretKey: 'Rtr#88Admin!Gate',
    favorite: true,
    notes: 'UniFi Dream Router gateway & DHCP server.'
  },
  {
    id: 'demo-ip-nas',
    type: 'ip',
    category: 'IP Config',
    group: 'Home Lab',
    title: 'Synology NAS',
    ipAddress: '192.168.1.50',
    subnet: '255.255.255.0 (/24)',
    gateway: '192.168.1.1',
    dns: '192.168.1.1',
    portUser: 'nas_admin (Port 5001)',
    secretKey: 'Syno!4Bay#Backup7',
    favorite: false,
    notes: '4-bay RAID-5 storage & automated photo backups.'
  },
  {
    id: 'demo-ip-prod-web',
    type: 'ip',
    category: 'IP Config',
    group: 'Cloud Servers',
    title: 'Prod Web Node',
    ipAddress: '10.0.14.22',
    subnet: '255.255.240.0 (/20)',
    gateway: '10.0.0.1',
    dns: '10.0.0.2',
    portUser: 'deploy (SSH 2222)',
    secretKey: 'ssh-ed25519-k9X!mQ4p',
    favorite: true,
    notes: 'Primary Ubuntu 24.04 Nginx reverse proxy node.'
  },

  // 7. Database Connections — Production (2) & Staging (1)
  {
    id: 'demo-db-orders-pg',
    type: 'db',
    category: 'Database Connections',
    group: 'Production',
    title: 'Orders DB (Primary)',
    engine: 'postgresql',
    host: 'orders-db.prod.internal',
    port: '5432',
    database: 'orders',
    dbUser: 'app_orders',
    dbPassword: 'Pg#71Ledger!Shard9',
    dbOptions: 'sslmode=require',
    favorite: true,
    notes: 'Primary write node. Read replica on orders-db-ro.prod.internal.'
  },
  {
    id: 'demo-db-session-redis',
    type: 'db',
    category: 'Database Connections',
    group: 'Production',
    title: 'Session Cache',
    engine: 'redis',
    host: 'cache.prod.internal',
    port: '6379',
    database: '0',
    dbUser: '',
    dbPassword: 'Rd!s88Cache#Hot2',
    dbOptions: '',
    favorite: false,
    notes: 'User sessions & rate-limit counters (TTL 24h).'
  },
  {
    id: 'demo-db-cms-mysql',
    type: 'db',
    category: 'Database Connections',
    group: 'Staging',
    title: 'CMS Database',
    engine: 'mysql',
    host: 'cms-db.staging.internal',
    port: '3306',
    database: 'cms_staging',
    dbUser: 'cms_admin',
    dbPassword: 'staging123',
    dbOptions: '',
    favorite: false,
    notes: 'Staging copy of the CMS — rotate weak password.'
  }
];

// ID Proofs (demo numbers are fictional)
LEGACY_SAMPLE_ITEMS.push(
  {
    id: 'demo-id-aadhaar', type: 'id', category: 'ID Proofs', group: 'Government IDs', title: 'Aadhaar Card',
    docType: 'aadhaar', docNumber: '999988887777', nameOnDoc: 'ALEX RIVERA', dob: '1994-08-17',
    issuedBy: 'UIDAI', issueDate: '2015-03-02', expiryDate: '', vehicleClasses: '',
    favorite: true, notes: 'Linked to mobile ending 4821 and SBI savings account.'
  },
  {
    id: 'demo-id-pan', type: 'id', category: 'ID Proofs', group: 'Government IDs', title: 'PAN Card',
    docType: 'pan', docNumber: 'ABCPR1234K', nameOnDoc: 'ALEX RIVERA', dob: '1994-08-17',
    issuedBy: 'Income Tax Department', issueDate: '2012-06-20', expiryDate: '', vehicleClasses: '',
    favorite: false, notes: 'PAN–Aadhaar linked.'
  },
  {
    id: 'demo-id-voter', type: 'id', category: 'ID Proofs', group: 'Government IDs', title: 'Voter ID',
    docType: 'voter', docNumber: 'KLA1234567', nameOnDoc: 'ALEX RIVERA', dob: '1994-08-17',
    issuedBy: 'ERO Ernakulam', issueDate: '2013-01-25', expiryDate: '', vehicleClasses: '',
    favorite: false, notes: 'Polling station: Govt LP School, Kakkanad.'
  },
  {
    id: 'demo-id-dl', type: 'id', category: 'ID Proofs', group: 'Government IDs', title: 'Driving Licence',
    docType: 'dl', docNumber: 'KL07 20150012345', nameOnDoc: 'ALEX RIVERA', dob: '1994-08-17',
    issuedBy: 'RTO Ernakulam', issueDate: '2015-09-10', expiryDate: '2035-09-09', vehicleClasses: 'LMV, MCWG',
    favorite: false, notes: ''
  },
  {
    id: 'demo-id-passport', type: 'id', category: 'ID Proofs', group: 'Government IDs', title: 'Passport',
    docType: 'passport', docNumber: 'Z1234567', nameOnDoc: 'ALEX RIVERA', dob: '1994-08-17',
    issuedBy: 'Passport Office, Kochi', issueDate: '2017-02-11', expiryDate: '2027-02-10', vehicleClasses: '',
    favorite: true, notes: 'Renewal can be applied up to 1 year before expiry.'
  },
  {
    id: 'demo-id-office', type: 'id', category: 'ID Proofs', group: 'Office ID', title: 'Northstar Labs ID Card',
    docType: 'govtid', docNumber: 'NSL-EMP-20418', nameOnDoc: 'ALEX RIVERA', dob: '',
    issuedBy: 'Northstar Labs HR', issueDate: '2023-04-03', expiryDate: '2027-12-31', vehicleClasses: '',
    favorite: false, notes: 'Access card for 5th floor engineering wing.'
  }
);

// App Accounts (demo credentials are fictional)
LEGACY_SAMPLE_ITEMS.push(
  {
    id: 'demo-app-swiggy', type: 'app', category: 'App Accounts', group: 'Food & Shopping', title: 'Swiggy',
    appPlatform: 'both', appMethod: 'otp', appLogin: '+91 98765 43210', appPassword: '', appPin: '',
    appMobile: '+91 98765 43210', appEmail: 'alex.rivera@gmail.com', favorite: false,
    notes: 'One membership active till March. Default address: Kakkanad flat.'
  },
  {
    id: 'demo-app-amazon', type: 'app', category: 'App Accounts', group: 'Food & Shopping', title: 'Amazon',
    appPlatform: 'both', appMethod: 'password', appLogin: 'alex.rivera@gmail.com', appPassword: 'Amz!48Cart#Prime7',
    appPin: '', appMobile: '+91 98765 43210', appEmail: 'alex.rivera@gmail.com', favorite: true,
    notes: 'Prime + Amazon Pay UPI linked to SBI.'
  },
  {
    id: 'demo-app-apple', type: 'app', category: 'App Accounts', group: 'Apple', title: 'Apple Account',
    appPlatform: 'ios', appMethod: 'password', appLogin: 'alex.rivera@icloud.com', appPassword: 'Ap!93Orchard#iCl7',
    appPin: '', appMobile: '+91 98765 43210', appEmail: 'alex.rivera@gmail.com',
    app2fa: 'Trusted: iPhone 15, MacBook Air · +91 98765 43210',
    appRecovery: 'K7QM-2XRP-9TDF-4HWB-8NJC-6VLE-3YGA', favorite: true,
    notes: 'Apple ID for App Store, iCloud+ (200 GB) and Find My. Recovery contact: Priya.'
  },
  {
    id: 'demo-app-irctc', type: 'app', category: 'App Accounts', group: 'Travel', title: 'IRCTC Rail Connect',
    appPlatform: 'both', appMethod: 'password', appLogin: 'alexrivera94', appPassword: 'irctc123',
    appPin: '4821', appMobile: '+91 98765 43210', appEmail: 'alex.rivera@gmail.com', favorite: false,
    notes: 'Aadhaar-verified user (higher monthly booking limit). Weak password — update soon.'
  },
  {
    id: 'demo-app-digilocker', type: 'app', category: 'App Accounts', group: 'Government', title: 'DigiLocker',
    appPlatform: 'both', appMethod: 'otp', appLogin: '+91 98765 43210', appPassword: '', appPin: '730215',
    appMobile: '+91 98765 43210', appEmail: '', favorite: true,
    notes: 'Holds Aadhaar, PAN, DL and vehicle RC.'
  },
  {
    id: 'demo-app-teams', type: 'app', category: 'App Accounts', group: 'Work Apps', title: 'Microsoft Teams',
    appPlatform: 'both', appMethod: 'other', appLogin: 'arivera@northstar-labs.io', appPassword: '', appPin: '',
    appMobile: '', appEmail: 'arivera@northstar-labs.io', favorite: false,
    notes: 'Company SSO with Authenticator approval.'
  }
);

// Demo vault split: work-related entries live in the Office vault, the rest are Personal
export const OFFICE_DEMO_IDS = new Set([
  'demo-mail-gmail-work',
  'demo-web-gh-work',
  'demo-web-redmine',
  'demo-web-rancher',
  'demo-wifi-office',
  'demo-ip-prod-web',
  'demo-db-orders-pg',
  'demo-db-session-redis',
  'demo-db-cms-mysql',
  'demo-id-office',
  'demo-app-teams'
]);

LEGACY_SAMPLE_ITEMS.forEach((item) => {
  item.scope = OFFICE_DEMO_IDS.has(item.id) ? 'office' : 'personal';
});
