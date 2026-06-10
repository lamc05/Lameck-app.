import { useState } from "react";
import {
  Search,
  ExternalLink,
  Users,
  Megaphone,
  Globe,
  TrendingUp,
  Filter,
  RefreshCw,
} from "lucide-react";

interface TelegramResult {
  id: string;
  name: string;
  username: string;
  description: string;
  members: string;
  type: "group" | "channel";
  category: string;
  language: string;
  link: string;
}

// Sample Telegram groups/channels database
const telegramDatabase: TelegramResult[] = [
  // Technology
  { id: "tg1", name: "Programming Hub", username: "@programming_hub", description: "Learn programming languages, algorithms, and software development. Daily coding tips and resources.", members: "450K", type: "channel", category: "Technology", language: "English", link: "https://t.me/programming_hub" },
  { id: "tg2", name: "Python Developers", username: "@python_devs", description: "Python programming community. Django, Flask, Data Science, Machine Learning discussions.", members: "320K", type: "group", category: "Technology", language: "English", link: "https://t.me/python_devs" },
  { id: "tg3", name: "JavaScript World", username: "@javascript_world", description: "Everything JavaScript. React, Vue, Node.js, TypeScript tutorials and discussions.", members: "280K", type: "channel", category: "Technology", language: "English", link: "https://t.me/javascript_world" },
  { id: "tg4", name: "Android Developers", username: "@android_devs", description: "Android app development. Kotlin, Java, Jetpack Compose, Flutter resources.", members: "195K", type: "group", category: "Technology", language: "English", link: "https://t.me/android_devs" },
  { id: "tg5", name: "Web Development", username: "@webdev_community", description: "Frontend and backend web development. HTML, CSS, JavaScript, PHP, databases.", members: "410K", type: "channel", category: "Technology", language: "English", link: "https://t.me/webdev_community" },
  { id: "tg6", name: "Cyber Security", username: "@cybersec_news", description: "Cybersecurity news, ethical hacking, penetration testing, and security research.", members: "230K", type: "channel", category: "Technology", language: "English", link: "https://t.me/cybersec_news" },
  { id: "tg7", name: "AI & Machine Learning", username: "@ai_ml_hub", description: "Artificial Intelligence and Machine Learning resources. Papers, tutorials, news.", members: "380K", type: "channel", category: "Technology", language: "English", link: "https://t.me/ai_ml_hub" },
  { id: "tg8", name: "Linux Users", username: "@linux_users", description: "Linux distributions, command line, system administration, and open source.", members: "175K", type: "group", category: "Technology", language: "English", link: "https://t.me/linux_users" },
  { id: "tg9", name: "DevOps Engineers", username: "@devops_eng", description: "DevOps practices, CI/CD, Docker, Kubernetes, cloud infrastructure.", members: "145K", type: "group", category: "Technology", language: "English", link: "https://t.me/devops_eng" },
  { id: "tg10", name: "Data Science", username: "@datasci_hub", description: "Data science, analytics, visualization, and big data technologies.", members: "290K", type: "channel", category: "Technology", language: "English", link: "https://t.me/datasci_hub" },
  
  // Business & Finance
  { id: "tg11", name: "Crypto Trading Signals", username: "@crypto_signals", description: "Cryptocurrency trading signals, market analysis, Bitcoin, Ethereum updates.", members: "520K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/crypto_signals" },
  { id: "tg12", name: "Forex Trading", username: "@forex_trade", description: "Forex trading signals, currency pairs analysis, and trading strategies.", members: "380K", type: "channel", category: "Finance", language: "English", link: "https://t.me/forex_trade" },
  { id: "tg13", name: "Stock Market News", username: "@stock_news", description: "Stock market updates, investment tips, IPOs, and financial news.", members: "290K", type: "channel", category: "Finance", language: "English", link: "https://t.me/stock_news" },
  { id: "tg14", name: "Business Ideas", username: "@business_ideas", description: "Entrepreneurship, startup ideas, business strategies, and success stories.", members: "410K", type: "channel", category: "Business", language: "English", link: "https://t.me/business_ideas" },
  { id: "tg15", name: "Digital Marketing", username: "@digi_marketing", description: "Digital marketing strategies, SEO, social media marketing, and growth hacking.", members: "325K", type: "channel", category: "Marketing", language: "English", link: "https://t.me/digi_marketing" },
  { id: "tg16", name: "NFT & Web3", username: "@nft_web3", description: "NFT drops, Web3 projects, blockchain technology, and metaverse updates.", members: "195K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/nft_web3" },
  { id: "tg17", name: "Freelancers Hub", username: "@freelance_hub", description: "Freelancing tips, client management, pricing strategies, and gig opportunities.", members: "220K", type: "group", category: "Business", language: "English", link: "https://t.me/freelance_hub" },
  { id: "tg18", name: "Passive Income Ideas", username: "@passive_income", description: "Passive income strategies, side hustles, and financial independence tips.", members: "340K", type: "channel", category: "Finance", language: "English", link: "https://t.me/passive_income" },
  { id: "tg19", name: "Real Estate Investing", username: "@realestate_inv", description: "Real estate investment tips, property analysis, and market trends.", members: "165K", type: "group", category: "Real Estate", language: "English", link: "https://t.me/realestate_inv" },
  { id: "tg20", name: "E-commerce Tips", username: "@ecom_tips", description: "E-commerce strategies, dropshipping, Amazon FBA, Shopify tutorials.", members: "275K", type: "channel", category: "Business", language: "English", link: "https://t.me/ecom_tips" },
  
  // Education
  { id: "tg21", name: "IELTS Preparation", username: "@ielts_prep", description: "IELTS exam preparation, study materials, tips, and practice tests.", members: "480K", type: "channel", category: "Education", language: "English", link: "https://t.me/ielts_prep" },
  { id: "tg22", name: "English Learning", username: "@learn_english", description: "Learn English grammar, vocabulary, speaking, and writing skills.", members: "620K", type: "channel", category: "Education", language: "English", link: "https://t.me/learn_english" },
  { id: "tg23", name: "Free Online Courses", username: "@free_courses", description: "Free online courses from Coursera, Udemy, edX, and other platforms.", members: "550K", type: "channel", category: "Education", language: "English", link: "https://t.me/free_courses" },
  { id: "tg24", name: "Scholarship Alerts", username: "@scholarships", description: "International scholarship opportunities for students worldwide.", members: "390K", type: "channel", category: "Education", language: "English", link: "https://t.me/scholarships" },
  { id: "tg25", name: "Study Abroad", username: "@study_abroad", description: "Study abroad information, university admissions, visa guides.", members: "285K", type: "group", category: "Education", language: "English", link: "https://t.me/study_abroad" },
  { id: "tg26", name: "Medical Students", username: "@med_students", description: "Medical education resources, USMLE prep, clinical cases.", members: "175K", type: "group", category: "Education", language: "English", link: "https://t.me/med_students" },
  { id: "tg27", name: "Law Students", username: "@law_students", description: "Legal education, bar exam prep, case studies, and legal career advice.", members: "120K", type: "group", category: "Education", language: "English", link: "https://t.me/law_students" },
  { id: "tg28", name: "MBA Preparation", username: "@mba_prep", description: "MBA admission tips, GMAT prep, business school rankings.", members: "145K", type: "channel", category: "Education", language: "English", link: "https://t.me/mba_prep" },
  { id: "tg29", name: "Language Exchange", username: "@lang_exchange", description: "Practice languages with native speakers. Find language partners.", members: "210K", type: "group", category: "Education", language: "English", link: "https://t.me/lang_exchange" },
  { id: "tg30", name: "Free E-Books", username: "@free_ebooks", description: "Free e-books, PDFs, academic papers, and study materials.", members: "890K", type: "channel", category: "Education", language: "English", link: "https://t.me/free_ebooks" },
  
  // Jobs
  { id: "tg31", name: "Remote Jobs", username: "@remote_jobs", description: "Remote work opportunities worldwide. Tech, marketing, design, and more.", members: "420K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/remote_jobs" },
  { id: "tg32", name: "Tech Jobs", username: "@tech_jobs", description: "Software engineering, data science, and IT job opportunities.", members: "350K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/tech_jobs" },
  { id: "tg33", name: "Freelance Jobs", username: "@freelance_jobs", description: "Freelance gigs and project opportunities for freelancers.", members: "280K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/freelance_jobs" },
  { id: "tg34", name: "Internship Alerts", username: "@internships", description: "Internship opportunities at top companies for students.", members: "195K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/internships" },
  { id: "tg35", name: "UAE Jobs", username: "@uae_jobs", description: "Job vacancies in Dubai, Abu Dhabi, and across UAE.", members: "310K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/uae_jobs" },
  
  // Entertainment
  { id: "tg36", name: "Movies & Series", username: "@movies_series", description: "Latest movies, TV series, streaming recommendations, and reviews.", members: "780K", type: "channel", category: "Entertainment", language: "English", link: "https://t.me/movies_series" },
  { id: "tg37", name: "Music Downloads", username: "@music_dl", description: "Latest music releases, albums, playlists, and music news.", members: "650K", type: "channel", category: "Music", language: "English", link: "https://t.me/music_dl" },
  { id: "tg38", name: "Gaming Community", username: "@gamers_hub", description: "Gaming news, reviews, esports, PC and console gaming discussions.", members: "420K", type: "group", category: "Gaming", language: "English", link: "https://t.me/gamers_hub" },
  { id: "tg39", name: "Anime World", username: "@anime_world", description: "Anime series, manga, Japanese culture, and otaku community.", members: "380K", type: "channel", category: "Entertainment", language: "English", link: "https://t.me/anime_world" },
  { id: "tg40", name: "Memes Factory", username: "@memes_factory", description: "Funny memes, viral content, and internet humor.", members: "920K", type: "channel", category: "Entertainment", language: "English", link: "https://t.me/memes_factory" },
  
  // Sports
  { id: "tg41", name: "Football Updates", username: "@football_updates", description: "Football news, transfers, match results, and live scores.", members: "580K", type: "channel", category: "Sports", language: "English", link: "https://t.me/football_updates" },
  { id: "tg42", name: "Premier League", username: "@epl_news", description: "English Premier League news, fixtures, and fan discussions.", members: "390K", type: "channel", category: "Sports", language: "English", link: "https://t.me/epl_news" },
  { id: "tg43", name: "NBA Basketball", username: "@nba_updates", description: "NBA news, scores, trades, and basketball discussions.", members: "320K", type: "channel", category: "Sports", language: "English", link: "https://t.me/nba_updates" },
  { id: "tg44", name: "Cricket World", username: "@cricket_world", description: "Cricket news, IPL, international matches, and player updates.", members: "450K", type: "channel", category: "Sports", language: "English", link: "https://t.me/cricket_world" },
  { id: "tg45", name: "UFC & MMA", username: "@ufc_mma", description: "UFC fights, MMA news, fighter updates, and event schedules.", members: "210K", type: "channel", category: "Sports", language: "English", link: "https://t.me/ufc_mma" },
  
  // News
  { id: "tg46", name: "World News", username: "@world_news", description: "Breaking news from around the world. Politics, economy, and global events.", members: "1.2M", type: "channel", category: "News", language: "English", link: "https://t.me/world_news" },
  { id: "tg47", name: "Tech News", username: "@technews", description: "Technology news, gadget reviews, and innovation updates.", members: "680K", type: "channel", category: "News", language: "English", link: "https://t.me/technews" },
  { id: "tg48", name: "Crypto News", username: "@cryptonews", description: "Cryptocurrency news, market updates, and blockchain developments.", members: "520K", type: "channel", category: "News", language: "English", link: "https://t.me/cryptonews" },
  { id: "tg49", name: "Business News", username: "@biznews", description: "Business and financial news, stock markets, and economic updates.", members: "390K", type: "channel", category: "News", language: "English", link: "https://t.me/biznews" },
  { id: "tg50", name: "Science News", username: "@sci_news", description: "Science discoveries, research updates, and space exploration.", members: "280K", type: "channel", category: "News", language: "English", link: "https://t.me/sci_news" },
  
  // Health & Fitness
  { id: "tg51", name: "Fitness Tips", username: "@fitness_tips", description: "Workout routines, fitness motivation, and exercise tutorials.", members: "340K", type: "channel", category: "Fitness", language: "English", link: "https://t.me/fitness_tips" },
  { id: "tg52", name: "Healthy Recipes", username: "@healthy_recipes", description: "Healthy cooking recipes, nutrition tips, and meal prep ideas.", members: "420K", type: "channel", category: "Health", language: "English", link: "https://t.me/healthy_recipes" },
  { id: "tg53", name: "Yoga & Meditation", username: "@yoga_med", description: "Yoga poses, meditation techniques, and mindfulness practices.", members: "195K", type: "channel", category: "Health", language: "English", link: "https://t.me/yoga_med" },
  { id: "tg54", name: "Weight Loss Journey", username: "@weightloss", description: "Weight loss tips, diet plans, and fitness transformation stories.", members: "280K", type: "group", category: "Fitness", language: "English", link: "https://t.me/weightloss" },
  { id: "tg55", name: "Mental Health", username: "@mentalhealth", description: "Mental health awareness, coping strategies, and support community.", members: "165K", type: "group", category: "Health", language: "English", link: "https://t.me/mentalhealth" },
  
  // Africa Specific
  { id: "tg56", name: "Tanzania Tech", username: "@tz_tech", description: "Teknolojia na ubunifu Tanzania. Developers, startups, na fursa.", members: "45K", type: "group", category: "Technology", language: "Swahili", link: "https://t.me/tz_tech" },
  { id: "tg57", name: "Kenya Jobs", username: "@kenya_jobs", description: "Job opportunities in Kenya. All industries and levels.", members: "180K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/kenya_jobs" },
  { id: "tg58", name: "Nigeria Tech", username: "@naija_tech", description: "Nigerian tech community. Developers, startups, and innovation.", members: "120K", type: "group", category: "Technology", language: "English", link: "https://t.me/naija_tech" },
  { id: "tg59", name: "South Africa Business", username: "@sa_business", description: "South African business community. Entrepreneurs and opportunities.", members: "85K", type: "group", category: "Business", language: "English", link: "https://t.me/sa_business" },
  { id: "tg60", name: "East Africa Crypto", username: "@ea_crypto", description: "Cryptocurrency community for East Africa. Trading and education.", members: "65K", type: "group", category: "Crypto", language: "English", link: "https://t.me/ea_crypto" },
  
  // More categories
  { id: "tg61", name: "Photography", username: "@photography", description: "Photography tips, editing tutorials, and photo sharing community.", members: "290K", type: "group", category: "Photography", language: "English", link: "https://t.me/photography" },
  { id: "tg62", name: "Travel World", username: "@travel_world", description: "Travel destinations, tips, budget travel, and adventure stories.", members: "380K", type: "channel", category: "Travel", language: "English", link: "https://t.me/travel_world" },
  { id: "tg63", name: "Fashion & Style", username: "@fashion_style", description: "Fashion trends, outfit ideas, and style inspiration.", members: "420K", type: "channel", category: "Fashion", language: "English", link: "https://t.me/fashion_style" },
  { id: "tg64", name: "Book Lovers", username: "@book_lovers", description: "Book recommendations, reviews, and literature discussions.", members: "310K", type: "group", category: "Books", language: "English", link: "https://t.me/book_lovers" },
  { id: "tg65", name: "Art & Design", username: "@art_design", description: "Digital art, graphic design, illustrations, and creative inspiration.", members: "245K", type: "channel", category: "Art", language: "English", link: "https://t.me/art_design" },
  { id: "tg66", name: "Motivation Daily", username: "@motivation_daily", description: "Daily motivation, success quotes, and personal development.", members: "680K", type: "channel", category: "Motivation", language: "English", link: "https://t.me/motivation_daily" },
  { id: "tg67", name: "Parenting Tips", username: "@parenting_tips", description: "Parenting advice, child development, and family life.", members: "175K", type: "group", category: "Parenting", language: "English", link: "https://t.me/parenting_tips" },
  { id: "tg68", name: "Pet Lovers", username: "@pet_lovers", description: "Pet care tips, cute animal photos, and pet owner community.", members: "320K", type: "group", category: "Pets", language: "English", link: "https://t.me/pet_lovers" },
  { id: "tg69", name: "Cooking Recipes", username: "@cooking_recipes", description: "Delicious recipes, cooking tutorials, and food inspiration.", members: "490K", type: "channel", category: "Food", language: "English", link: "https://t.me/cooking_recipes" },
  { id: "tg70", name: "DIY Projects", username: "@diy_projects", description: "Do-it-yourself projects, crafts, home improvement ideas.", members: "210K", type: "channel", category: "Other", language: "English", link: "https://t.me/diy_projects" },
  
  // More Global Groups
  { id: "tg71", name: "React Developers", username: "@reactjs_community", description: "React.js community. Hooks, Redux, Next.js tutorials and discussions.", members: "245K", type: "group", category: "Technology", language: "English", link: "https://t.me/reactjs_community" },
  { id: "tg72", name: "Flutter Dev", username: "@flutterdev", description: "Flutter mobile development. Dart programming, widgets, and app design.", members: "310K", type: "group", category: "Technology", language: "English", link: "https://t.me/flutterdev" },
  { id: "tg73", name: "iOS Developers", username: "@ios_dev", description: "iOS app development. Swift, SwiftUI, Xcode tips and resources.", members: "165K", type: "group", category: "Technology", language: "English", link: "https://t.me/ios_dev" },
  { id: "tg74", name: "Rust Programming", username: "@rust_lang", description: "Rust programming language community. Systems programming and WebAssembly.", members: "95K", type: "group", category: "Programming", language: "English", link: "https://t.me/rust_lang" },
  { id: "tg75", name: "Go Language", username: "@golang", description: "Go programming community. Concurrency, microservices, and backend development.", members: "125K", type: "group", category: "Programming", language: "English", link: "https://t.me/golang" },
  { id: "tg76", name: "Java Developers", username: "@java_dev", description: "Java programming community. Spring Boot, microservices, and enterprise development.", members: "280K", type: "group", category: "Programming", language: "English", link: "https://t.me/java_dev" },
  { id: "tg77", name: "C++ Programming", username: "@cpp_dev", description: "C++ programming community. Game development, systems programming.", members: "145K", type: "group", category: "Programming", language: "English", link: "https://t.me/cpp_dev" },
  { id: "tg78", name: "PHP Developers", username: "@php_dev", description: "PHP programming. Laravel, Symfony, WordPress development.", members: "175K", type: "group", category: "Programming", language: "English", link: "https://t.me/php_dev" },
  { id: "tg79", name: "Ruby on Rails", username: "@ruby_rails", description: "Ruby and Rails development community. Web applications and gems.", members: "85K", type: "group", category: "Programming", language: "English", link: "https://t.me/ruby_rails" },
  { id: "tg80", name: "Database Admins", username: "@dba_community", description: "Database administration. MySQL, PostgreSQL, MongoDB, Redis.", members: "110K", type: "group", category: "Technology", language: "English", link: "https://t.me/dba_community" },
  
  // Regional Groups - Africa
  { id: "tg81", name: "Uganda Tech", username: "@ug_tech", description: "Ugandan technology community. Developers and startups.", members: "42K", type: "group", category: "Technology", language: "English", link: "https://t.me/ug_tech" },
  { id: "tg82", name: "Ghana Developers", username: "@ghana_devs", description: "Ghanaian developer community. Tech events and opportunities.", members: "55K", type: "group", category: "Technology", language: "English", link: "https://t.me/ghana_devs" },
  { id: "tg83", name: "Ethiopia Tech", username: "@eth_tech", description: "Ethiopian tech community. Innovation and startups.", members: "38K", type: "group", category: "Technology", language: "English", link: "https://t.me/eth_tech" },
  { id: "tg84", name: "Morocco IT", username: "@morocco_it", description: "Moroccan IT community. Development and digital transformation.", members: "48K", type: "group", category: "Technology", language: "French", link: "https://t.me/morocco_it" },
  { id: "tg85", name: "Egypt Developers", username: "@egypt_devs", description: "Egyptian developer community. Tech jobs and networking.", members: "72K", type: "group", category: "Technology", language: "Arabic", link: "https://t.me/egypt_devs" },
  { id: "tg86", name: "Zambia Tech", username: "@zm_tech", description: "Zambian technology community. IT professionals and developers.", members: "28K", type: "group", category: "Technology", language: "English", link: "https://t.me/zm_tech" },
  { id: "tg87", name: "Zimbabwe IT", username: "@zw_it", description: "Zimbabwean IT community. Tech and innovation.", members: "25K", type: "group", category: "Technology", language: "English", link: "https://t.me/zw_it" },
  { id: "tg88", name: "Senegal Tech", username: "@senegal_tech", description: "Communauté tech du Sénégal. Développeurs et startups.", members: "32K", type: "group", category: "Technology", language: "French", link: "https://t.me/senegal_tech" },
  { id: "tg89", name: "Cameroon IT", username: "@cameroon_it", description: "Communauté IT du Cameroun. Développement et innovation.", members: "35K", type: "group", category: "Technology", language: "French", link: "https://t.me/cameroon_it" },
  { id: "tg90", name: "Algeria Tech", username: "@algeria_tech", description: "Algerian technology community. Developers and entrepreneurs.", members: "45K", type: "group", category: "Technology", language: "Arabic", link: "https://t.me/algeria_tech" },
  
  // Regional Groups - Asia
  { id: "tg91", name: "India Developers", username: "@india_devs", description: "Indian developer community. Tech discussions and job opportunities.", members: "520K", type: "group", category: "Technology", language: "English", link: "https://t.me/india_devs" },
  { id: "tg92", name: "Pakistan IT", username: "@pk_it", description: "Pakistani IT community. Freelancing and development.", members: "280K", type: "group", category: "Technology", language: "English", link: "https://t.me/pk_it" },
  { id: "tg93", name: "Indonesia Tech", username: "@id_tech", description: "Komunitas teknologi Indonesia. Developer dan startup.", members: "195K", type: "group", category: "Technology", language: "Indonesian", link: "https://t.me/id_tech" },
  { id: "tg94", name: "Vietnam IT", username: "@vn_it", description: "Vietnam IT community. Software development and tech news.", members: "145K", type: "group", category: "Technology", language: "Vietnamese", link: "https://t.me/vn_it" },
  { id: "tg95", name: "Thailand Tech", username: "@th_tech", description: "Thai technology community. Developers and startups.", members: "85K", type: "group", category: "Technology", language: "Thai", link: "https://t.me/th_tech" },
  { id: "tg96", name: "Malaysia IT", username: "@my_it", description: "Malaysian IT community. Tech jobs and networking.", members: "95K", type: "group", category: "Technology", language: "English", link: "https://t.me/my_it" },
  { id: "tg97", name: "Singapore Tech", username: "@sg_tech", description: "Singapore technology community. Fintech and innovation.", members: "75K", type: "group", category: "Technology", language: "English", link: "https://t.me/sg_tech" },
  { id: "tg98", name: "Japan Developers", username: "@jp_devs", description: "Japanese developer community. Tech and programming.", members: "68K", type: "group", category: "Technology", language: "Japanese", link: "https://t.me/jp_devs" },
  { id: "tg99", name: "Korea Tech", username: "@kr_tech", description: "Korean technology community. K-Tech and startups.", members: "72K", type: "group", category: "Technology", language: "Korean", link: "https://t.me/kr_tech" },
  { id: "tg100", name: "China IT", username: "@cn_it", description: "Chinese IT community. Development and innovation.", members: "380K", type: "group", category: "Technology", language: "Chinese", link: "https://t.me/cn_it" },
  
  // More Finance & Crypto
  { id: "tg101", name: "Bitcoin News", username: "@btc_news", description: "Bitcoin news, price analysis, and market updates.", members: "890K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/btc_news" },
  { id: "tg102", name: "Ethereum Updates", username: "@eth_updates", description: "Ethereum news, DeFi, and smart contract updates.", members: "620K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/eth_updates" },
  { id: "tg103", name: "Altcoin Signals", username: "@altcoin_signals", description: "Altcoin trading signals and market analysis.", members: "340K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/altcoin_signals" },
  { id: "tg104", name: "DeFi Alpha", username: "@defi_alpha", description: "DeFi protocols, yield farming, and liquidity mining.", members: "185K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/defi_alpha" },
  { id: "tg105", name: "NFT Drops", username: "@nft_drops", description: "Latest NFT drops, art collections, and marketplace updates.", members: "275K", type: "channel", category: "Crypto", language: "English", link: "https://t.me/nft_drops" },
  { id: "tg106", name: "Binance Trading", username: "@binance_trading", description: "Binance trading community. Spot and futures trading.", members: "450K", type: "group", category: "Crypto", language: "English", link: "https://t.me/binance_trading" },
  { id: "tg107", name: "Forex Signals Pro", username: "@fx_signals_pro", description: "Professional forex trading signals and analysis.", members: "320K", type: "channel", category: "Finance", language: "English", link: "https://t.me/fx_signals_pro" },
  { id: "tg108", name: "Day Trading", username: "@day_trading", description: "Day trading strategies, tips, and market analysis.", members: "245K", type: "group", category: "Finance", language: "English", link: "https://t.me/day_trading" },
  { id: "tg109", name: "Options Trading", username: "@options_trading", description: "Options trading strategies and education.", members: "165K", type: "group", category: "Finance", language: "English", link: "https://t.me/options_trading" },
  { id: "tg110", name: "Investing 101", username: "@investing_101", description: "Investment education for beginners. Stocks, bonds, ETFs.", members: "380K", type: "channel", category: "Finance", language: "English", link: "https://t.me/investing_101" },
  
  // More Jobs & Career
  { id: "tg111", name: "Developer Jobs", username: "@dev_jobs", description: "Software developer job opportunities worldwide.", members: "280K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/dev_jobs" },
  { id: "tg112", name: "Design Jobs", username: "@design_jobs", description: "UI/UX and graphic design job opportunities.", members: "145K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/design_jobs" },
  { id: "tg113", name: "Marketing Jobs", username: "@marketing_jobs", description: "Digital marketing and advertising job opportunities.", members: "165K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/marketing_jobs" },
  { id: "tg114", name: "Startup Jobs", username: "@startup_jobs", description: "Job opportunities at startups worldwide.", members: "195K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/startup_jobs" },
  { id: "tg115", name: "Finance Jobs", username: "@finance_jobs", description: "Banking, finance, and accounting job opportunities.", members: "125K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/finance_jobs" },
  { id: "tg116", name: "Healthcare Jobs", username: "@healthcare_jobs", description: "Medical and healthcare job opportunities.", members: "95K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/healthcare_jobs" },
  { id: "tg117", name: "Teaching Jobs", username: "@teaching_jobs", description: "Education and teaching job opportunities.", members: "85K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/teaching_jobs" },
  { id: "tg118", name: "Government Jobs", username: "@govt_jobs", description: "Government and public sector job opportunities.", members: "210K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/govt_jobs" },
  { id: "tg119", name: "NGO Jobs", username: "@ngo_jobs", description: "Non-profit and NGO job opportunities worldwide.", members: "75K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/ngo_jobs" },
  { id: "tg120", name: "Entry Level Jobs", username: "@entry_level", description: "Entry level and graduate job opportunities.", members: "185K", type: "channel", category: "Jobs", language: "English", link: "https://t.me/entry_level" },
  
  // More Education
  { id: "tg121", name: "GRE Preparation", username: "@gre_prep", description: "GRE exam preparation resources and tips.", members: "145K", type: "group", category: "Education", language: "English", link: "https://t.me/gre_prep" },
  { id: "tg122", name: "GMAT Prep", username: "@gmat_prep", description: "GMAT exam preparation and business school admissions.", members: "95K", type: "group", category: "Education", language: "English", link: "https://t.me/gmat_prep" },
  { id: "tg123", name: "SAT Preparation", username: "@sat_prep", description: "SAT exam preparation for college admissions.", members: "125K", type: "group", category: "Education", language: "English", link: "https://t.me/sat_prep" },
  { id: "tg124", name: "TOEFL Tips", username: "@toefl_tips", description: "TOEFL exam preparation and English proficiency.", members: "165K", type: "group", category: "Education", language: "English", link: "https://t.me/toefl_tips" },
  { id: "tg125", name: "Learn Spanish", username: "@learn_spanish", description: "Spanish language learning community.", members: "210K", type: "group", category: "Education", language: "Spanish", link: "https://t.me/learn_spanish" },
  { id: "tg126", name: "Learn French", username: "@learn_french", description: "French language learning community.", members: "185K", type: "group", category: "Education", language: "French", link: "https://t.me/learn_french" },
  { id: "tg127", name: "Learn German", username: "@learn_german", description: "German language learning community.", members: "145K", type: "group", category: "Education", language: "German", link: "https://t.me/learn_german" },
  { id: "tg128", name: "Learn Arabic", username: "@learn_arabic", description: "Arabic language learning community.", members: "165K", type: "group", category: "Education", language: "Arabic", link: "https://t.me/learn_arabic" },
  { id: "tg129", name: "Learn Chinese", username: "@learn_chinese", description: "Mandarin Chinese language learning community.", members: "195K", type: "group", category: "Education", language: "Chinese", link: "https://t.me/learn_chinese" },
  { id: "tg130", name: "Learn Japanese", username: "@learn_japanese", description: "Japanese language learning community.", members: "175K", type: "group", category: "Education", language: "Japanese", link: "https://t.me/learn_japanese" },
  
  // More Entertainment
  { id: "tg131", name: "Netflix Updates", username: "@netflix_updates", description: "Netflix new releases, reviews, and recommendations.", members: "420K", type: "channel", category: "Entertainment", language: "English", link: "https://t.me/netflix_updates" },
  { id: "tg132", name: "Hollywood News", username: "@hollywood_news", description: "Hollywood celebrity news and movie updates.", members: "380K", type: "channel", category: "Entertainment", language: "English", link: "https://t.me/hollywood_news" },
  { id: "tg133", name: "K-Drama Fans", username: "@kdrama_fans", description: "Korean drama fans community. Reviews and recommendations.", members: "290K", type: "group", category: "Entertainment", language: "English", link: "https://t.me/kdrama_fans" },
  { id: "tg134", name: "Manga Universe", username: "@manga_universe", description: "Manga readers community. Latest releases and discussions.", members: "245K", type: "group", category: "Entertainment", language: "English", link: "https://t.me/manga_universe" },
  { id: "tg135", name: "Hip Hop Music", username: "@hiphop_music", description: "Hip hop and rap music community. New releases and discussions.", members: "310K", type: "channel", category: "Music", language: "English", link: "https://t.me/hiphop_music" },
  { id: "tg136", name: "EDM Music", username: "@edm_music", description: "Electronic dance music community. DJs and festivals.", members: "275K", type: "channel", category: "Music", language: "English", link: "https://t.me/edm_music" },
  { id: "tg137", name: "Rock Music", username: "@rock_music", description: "Rock and metal music community. Classic and modern.", members: "185K", type: "group", category: "Music", language: "English", link: "https://t.me/rock_music" },
  { id: "tg138", name: "Afrobeats", username: "@afrobeats_music", description: "Afrobeats and African music community.", members: "165K", type: "channel", category: "Music", language: "English", link: "https://t.me/afrobeats_music" },
  { id: "tg139", name: "Bongo Music", username: "@bongo_music", description: "Bongo Fleva and East African music community.", members: "85K", type: "channel", category: "Music", language: "Swahili", link: "https://t.me/bongo_music" },
  { id: "tg140", name: "Amapiano", username: "@amapiano_music", description: "Amapiano and South African house music.", members: "125K", type: "channel", category: "Music", language: "English", link: "https://t.me/amapiano_music" },
  
  // Gaming
  { id: "tg141", name: "PUBG Mobile", username: "@pubg_mobile", description: "PUBG Mobile community. Tips, tournaments, and team finding.", members: "680K", type: "group", category: "Gaming", language: "English", link: "https://t.me/pubg_mobile" },
  { id: "tg142", name: "Free Fire", username: "@free_fire_game", description: "Free Fire gaming community. Strategies and tournaments.", members: "520K", type: "group", category: "Gaming", language: "English", link: "https://t.me/free_fire_game" },
  { id: "tg143", name: "Call of Duty Mobile", username: "@cod_mobile", description: "COD Mobile community. Gameplay and competitive.", members: "380K", type: "group", category: "Gaming", language: "English", link: "https://t.me/cod_mobile" },
  { id: "tg144", name: "Fortnite", username: "@fortnite_game", description: "Fortnite gaming community. Battle royale and creative.", members: "290K", type: "group", category: "Gaming", language: "English", link: "https://t.me/fortnite_game" },
  { id: "tg145", name: "FIFA Gaming", username: "@fifa_gaming", description: "FIFA and football gaming community.", members: "245K", type: "group", category: "Gaming", language: "English", link: "https://t.me/fifa_gaming" },
  { id: "tg146", name: "Minecraft", username: "@minecraft_game", description: "Minecraft gaming community. Builds and servers.", members: "310K", type: "group", category: "Gaming", language: "English", link: "https://t.me/minecraft_game" },
  { id: "tg147", name: "Valorant", username: "@valorant_game", description: "Valorant gaming community. Competitive and casual.", members: "195K", type: "group", category: "Gaming", language: "English", link: "https://t.me/valorant_game" },
  { id: "tg148", name: "League of Legends", username: "@lol_game", description: "LoL gaming community. Esports and gameplay.", members: "275K", type: "group", category: "Gaming", language: "English", link: "https://t.me/lol_game" },
  { id: "tg149", name: "Dota 2", username: "@dota2_game", description: "Dota 2 gaming community. Strategies and tournaments.", members: "185K", type: "group", category: "Gaming", language: "English", link: "https://t.me/dota2_game" },
  { id: "tg150", name: "Steam Games", username: "@steam_games", description: "Steam gaming community. Deals and discussions.", members: "340K", type: "channel", category: "Gaming", language: "English", link: "https://t.me/steam_games" },
];

const categories = [
  "All",
  "Technology",
  "Programming",
  "Business",
  "Finance",
  "Crypto",
  "Marketing",
  "Jobs",
  "Education",
  "Entertainment",
  "Music",
  "Gaming",
  "Sports",
  "News",
  "Health",
  "Fitness",
  "Travel",
  "Fashion",
  "Photography",
  "Art",
  "Books",
  "Food",
  "Parenting",
  "Pets",
  "Motivation",
  "Real Estate",
  "Other",
];

export default function TelegramSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState<"all" | "group" | "channel">("all");
  const [results, setResults] = useState<TelegramResult[]>(telegramDatabase);

  const handleSearch = () => {
    let filtered = telegramDatabase;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.username.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    if (selectedType !== "all") {
      filtered = filtered.filter((item) => item.type === selectedType);
    }

    setResults(filtered);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const openTelegramSearch = () => {
    const query = searchQuery || "groups";
    window.open(`https://t.me/s/${query}`, "_blank");
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-700 dark:text-blue-400 text-sm mb-4">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
          </svg>
          Telegram Directory
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Search Telegram Groups & Channels
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Find and join Telegram communities from around the world. Search by topic, category, or browse popular groups.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search groups, channels, topics..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            Search
          </button>
          <button
            onClick={openTelegramSearch}
            className="px-4 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
            title="Search directly on Telegram"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline">Open Telegram</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Filters:</span>
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setTimeout(handleSearch, 0);
            }}
            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat}
              </option>
            ))}
          </select>

          <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => {
                setSelectedType("all");
                setTimeout(handleSearch, 0);
              }}
              className={`px-3 py-2 text-sm transition-colors ${
                selectedType === "all"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              All
            </button>
            <button
              onClick={() => {
                setSelectedType("group");
                setTimeout(handleSearch, 0);
              }}
              className={`px-3 py-2 text-sm transition-colors flex items-center gap-1 ${
                selectedType === "group"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Groups
            </button>
            <button
              onClick={() => {
                setSelectedType("channel");
                setTimeout(handleSearch, 0);
              }}
              className={`px-3 py-2 text-sm transition-colors flex items-center gap-1 ${
                selectedType === "channel"
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <Megaphone className="w-3.5 h-3.5" />
              Channels
            </button>
          </div>

          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setSelectedType("all");
              setResults(telegramDatabase);
            }}
            className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </button>

          <div className="ml-auto text-sm text-gray-500 dark:text-gray-400">
            {results.length} results
          </div>
        </div>
      </div>

      {/* Popular Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Technology", "Crypto", "Jobs", "Education", "Entertainment", "News"].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              handleSearch();
            }}
            className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-full text-sm transition-colors flex items-center gap-1"
          >
            <TrendingUp className="w-3 h-3" />
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400">{item.username}</p>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium ${
                  item.type === "channel"
                    ? "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
                    : "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                }`}
              >
                {item.type}
              </span>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              {item.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {item.members}
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  {item.language}
                </span>
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                  {item.category}
                </span>
              </div>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5"
              >
                Join
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {results.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-7 h-7 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No results found</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Try different keywords or browse categories
          </p>
          <button
            onClick={openTelegramSearch}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
          >
            Search on Telegram
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
