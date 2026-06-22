import { 
  Music, Radio, Disc, Globe, Shield, MessageSquare, 
  Users, Target, Megaphone, Share2, Search, FileText, 
  TrendingUp, PlayCircle, Star
} from "lucide-react";

export interface Service {
  id: string;
  title: string;
  slug: string;
  icon: any;
  category: "streaming" | "distribution" | "marketing" | "ads";
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  whatsIncluded: string[];
  pricing: {
    basic: { price: string; features: string[] };
    premium: { price: string; features: string[] };
  };
  faqs: { question: string; answer: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  category: string;
  metricBefore: string;
  metricAfter: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: "Music Marketing" | "Streaming Tips" | "Promotion" | "Distribution" | "Industry News";
  summary: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
}

export const stats = [
  { value: "500+", label: "Campaigns Completed" },
  { value: "100+", label: "Active Artists" },
  { value: "50M+", label: "Streams Generated" },
  { value: "Worldwide", label: "Global Reach" }
];

export const partners = [
  { name: "Spotify", logo: "/logos/spotify.svg" },
  { name: "Apple Music", logo: "/logos/apple.svg" },
  { name: "Audiomack", logo: "/logos/audiomack.svg" },
  { name: "Boomplay", logo: "/logos/boomplay.svg" },
  { name: "YouTube Music", logo: "/logos/youtube.svg" },
  { name: "Tidal", logo: "/logos/tidal.svg" }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rexxie B",
    role: "Afrobeats Producer & Artist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&fit=crop&q=80",
    text: "OfofoLoaded Media transformed my release campaign. We generated over 2M streams in 3 weeks and landed on 4 official playlists. Absolute game-changers!",
    rating: 5
  },
  {
    id: "2",
    name: "Teniola Gold",
    role: "Singer-Songwriter",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&fit=crop&q=80",
    text: "Their WhatsApp communication is incredibly fast, and their music blog promotion got me featured on top African platforms. Highly recommended!",
    rating: 5
  },
  {
    id: "3",
    name: "DJ Skrypt",
    role: "Independent Producer",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300&fit=crop&q=80",
    text: "I used their Apple Music Editorial Playlist Pitching service and got placed on the New Music Daily. This service is worth every single dime.",
    rating: 5
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Bad Boy Vibe Campaign",
    artist: "Starboy Danny",
    artwork: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=500&fit=crop&q=80",
    category: "Spotify & Apple Music",
    metricBefore: "10K Monthly Listeners",
    metricAfter: "250K Monthly Listeners",
    description: "Multi-layered streaming campaign combined with TikTok influencer promotion that pushed Danny's single to top viral charts."
  },
  {
    id: "2",
    title: "Love Story EP Launch",
    artist: "Bella Rose",
    artwork: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&fit=crop&q=80",
    category: "Digital Distribution & PR",
    metricBefore: "0 streams (New release)",
    metricAfter: "1.2 Million Streams",
    description: "Complete roll-out strategy from licensing and distribution to PR campaigns in leading music blogs."
  },
  {
    id: "3",
    title: "Street Anthem TikTok Push",
    artist: "Lil K-Z",
    artwork: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&fit=crop&q=80",
    category: "TikTok Marketing",
    metricBefore: "500 Video Creations",
    metricAfter: "45K+ Video Creations",
    description: "Designed a viral challenge using prominent dancers that led to massive organic growth on Spotify."
  },
  {
    id: "4",
    title: "No Limits Album Campaign",
    artist: "The Vibe Collective",
    artwork: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&fit=crop&q=80",
    category: "Audiomack & Boomplay",
    metricBefore: "50K Total Plays",
    metricAfter: "3.5 Million Plays",
    description: "Targeted localized promotion strategies that ranked the album on Boomplay and Audiomack trending feeds."
  }
];

export const generalFaqs = [
  {
    question: "How long does it take for my playlist promotion campaign to start?",
    answer: "Most campaigns start within 24 to 48 hours after order placement and creative assets are received. We immediately review your music and pitch to matching curators."
  },
  {
    question: "Are your streams organic?",
    answer: "Yes, 100%. We do not use bots or click farms. All promotional services are driven by real user engagement through playlist pitching, social ads, influencer campaigns, and press outreach."
  },
  {
    question: "Do you guarantee playlist placements?",
    answer: "While we cannot guarantee editorial placements (as the platforms make the final decision), we have a success rate of over 85% for playlist pitches due to our strong relations with curators."
  },
  {
    question: "What platforms do you support for distribution?",
    answer: "We distribute your music to all major global digital platforms including Apple Music, Spotify, Audiomack, Boomplay, TikTok, Instagram, YouTube Music, Tidal, Amazon, and 150+ other outlets."
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "How to Land Your Music on Spotify Editorial Playlists in 2026",
    slug: "how-to-land-spotify-editorial-playlists",
    category: "Streaming Tips",
    summary: "Discover the step-by-step pitching process that independent artists are using to land placements on massive editorial lists.",
    content: "Landing a spot on a Spotify editorial playlist is one of the most effective ways to catapult your music career. Curated by Spotify's internal music experts, these playlists have millions of followers. The key is in the pitch timeline and metadata clarity. We recommend pitching at least 3-4 weeks before release date to give curators enough time to listen.",
    image: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=600&fit=crop&q=80",
    date: "June 15, 2026",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "The Power of TikTok: Creating a Viral Music Challenge",
    slug: "power-of-tiktok-viral-music-challenge",
    category: "Music Marketing",
    summary: "TikTok is the primary driver of music discovery today. Learn how to launch a viral challenge on a budget.",
    content: "TikTok has changed how the music industry operates. Today, a single 15-second snippet can launch an artist to the top of the Billboard charts. To build a successful TikTok music campaign, focus on high-energy hooks and easy-to-replicate movement. Influencer matching matters more than follower count.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&fit=crop&q=80",
    date: "June 10, 2026",
    readTime: "4 min read"
  },
  {
    id: "3",
    title: "Understanding Music Distribution: Publishing vs. Master Royalties",
    slug: "understanding-music-distribution-publishing-master-royalties",
    category: "Distribution",
    summary: "Don't leave money on the table. Make sure you understand the difference between master royalties and publishing administration.",
    content: "Every time a song is played, two distinct copyrights generate royalties: the recording itself (the master) and the composition (the publishing). Independent artists often collect master royalties through distributors but fail to register composition rights, leaving performance and mechanical royalties unclaimed.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&fit=crop&q=80",
    date: "June 02, 2026",
    readTime: "7 min read"
  }
];

export const services: Service[] = [
  {
    id: "spotify-promotion",
    title: "Spotify Playlist Promotion",
    slug: "spotify-playlist-promotion",
    icon: Music,
    category: "streaming",
    shortDescription: "Get your tracks placed on active, organic Spotify user playlists to explode your monthly listeners.",
    longDescription: "Our Spotify Playlist Promotion focuses on targeting real listeners by pitching your music directly to organic curators. We analyze your genre, target demographic, and vibe to place your music on playlists where listeners are actively looking for new music.",
    benefits: [
      "100% Organic streams and real monthly listeners.",
      "Placements on highly active user-curated playlists.",
      "Increased visibility to trigger Spotify Algorithmic playlists (Release Radar, Discover Weekly).",
      "Detailed reporting on placement URLs and performance."
    ],
    whatsIncluded: [
      "Direct pitching to 50+ playlist curators.",
      "Strategic targeting matching your song's genre.",
      "2-4 weeks of playlist placement duration.",
      "Daily stream tracking and analytics report."
    ],
    pricing: {
      basic: {
        price: "$149",
        features: ["15K - 30K Est. Reach", "3-5 Curators Pitched", "2 Weeks Placement", "Basic Reporting"]
      },
      premium: {
        price: "$399",
        features: ["50K - 100K Est. Reach", "15+ Curators Pitched", "4 Weeks Placement", "Full Algorithmic Setup", "Priority Support"]
      }
    },
    faqs: [
      { question: "How long will my song stay on the playlists?", answer: "Usually, our placements last between 3 to 6 weeks, depending on user feedback and engagement." },
      { question: "Will this trigger my Release Radar?", answer: "Yes! High early-stage engagement from organic playlist placements signals the Spotify algorithm to push the track to listeners' Release Radar." }
    ]
  },
  {
    id: "apple-music-pitching",
    title: "Apple Music Editorial Pitching",
    slug: "apple-music-editorial-playlist-pitching",
    icon: Radio,
    category: "streaming",
    shortDescription: "Professional pitching to Apple Music editorial playlist teams for official placements.",
    longDescription: "Stand out in Apple Music's ecosystem. Our experts review your release profile and submit professional editorial pitches to curators for official Apple Music playlists like New Music Daily, Today's Easy Hits, and specialized genre lists.",
    benefits: [
      "Opportunity for official Apple Music editorial placement.",
      "Establish high industry authority and credibility.",
      "Reach millions of premium Apple Music subscribers.",
      "Optimized release documentation for editorial standards."
    ],
    whatsIncluded: [
      "Custom press sheet design.",
      "Professional editorial submission form preparation.",
      "Delivery directly to regional Apple Music curators.",
      "Strategic release date guidance."
    ],
    pricing: {
      basic: {
        price: "$299",
        features: ["Standard Pitch Document", "1 Region submission", "1 Song Pitch", "Pitch Confirmation"]
      },
      premium: {
        price: "$599",
        features: ["Deluxe Press Kit", "Global submission", "Up to 3 songs pitched", "Priority Follow-up", "PR Backing Pitch"]
      }
    },
    faqs: [
      { question: "When should I order Apple Music pitching?", answer: "We require orders to be completed at least 3 weeks before the release date to meet Apple's editorial guidelines." },
      { question: "Is the placement guaranteed?", answer: "Official editorial placements are determined solely by Apple's editors. We guarantee a professional pitch and maximum reach, but cannot buy placements." }
    ]
  },
  {
    id: "pandora-promotion",
    title: "Pandora Playlist Promotion",
    slug: "pandora-playlist-promotion",
    icon: PlayCircle,
    category: "streaming",
    shortDescription: "Target listener stations and playlists on Pandora to grow your USA listener base.",
    longDescription: "Expand your listeners in the United States. We submit your tracks to Pandora's curators and program directors to secure placements on radio stations and popular user playlists.",
    benefits: [
      "Reach targeted audiences on Pandora Radio stations.",
      "Increase royalties from US-based premium listeners.",
      "Optimize your track's AMP (Artist Marketing Platform) profile.",
      "Drive permanent algorithmic recommendations."
    ],
    whatsIncluded: [
      "Pitching to Pandora's music programming team.",
      "Pandora AMP campaign activation.",
      "Featured track submission for immediate station play.",
      "Weekly performance analytics."
    ],
    pricing: {
      basic: {
        price: "$120",
        features: ["Single track submission", "AMP Setup guide", "Station pitching"]
      },
      premium: {
        price: "$280",
        features: ["Multiple tracks submission", "Full AMP management", "Priority station pitching", "Analytics report"]
      }
    },
    faqs: [
      { question: "Does Pandora require custom registration?", answer: "Yes, you need to register on Pandora AMP, which we can assist with or manage as part of our premium package." }
    ]
  },
  {
    id: "tidal-promotion",
    title: "Tidal Editorial Promotion",
    slug: "tidal-editorial-promotion",
    icon: Disc,
    category: "streaming",
    shortDescription: "Get featured on high-fidelity audio editorial playlists on Tidal.",
    longDescription: "Position your music for audiophiles. Our Tidal promotion submits your track to Tidal's curation team for playlisting in high-definition playlists, supporting your prestige as an artist.",
    benefits: [
      "Target high-paying streaming tiers (Hifi / MQA).",
      "Get placed on Tidal Rising and genre-specific playlists.",
      "Gain traction with premium audiences in North America & Europe."
    ],
    whatsIncluded: [
      "Editorial presentation document creation.",
      "Genre-specific submission to Tidal editors.",
      "Social media share kit design."
    ],
    pricing: {
      basic: {
        price: "$150",
        features: ["Single Track Pitch", "1 Region submission", "Pitch Confirmation"]
      },
      premium: {
        price: "$350",
        features: ["EP/Album Curation", "Multi-region submission", "Featured artist highlight", "PR Support"]
      }
    },
    faqs: [
      { question: "What is Tidal Rising?", answer: "Tidal Rising is a dedicated program to promote emerging artists. We specialize in tailoring pitches to fit Tidal Rising standards." }
    ]
  },
  {
    id: "audiomack-promotion",
    title: "Audiomack Promotion",
    slug: "audiomack-promotion",
    icon: Disc,
    category: "streaming",
    shortDescription: "Trend on Audiomack and capture the growing Afrobeats and hip-hop listeners.",
    longDescription: "Audiomack is the hub of independent street vibes and Afrobeats. Our Audiomack promotion helps your song trend on the homepage, secure placement on popular playlists, and get featured in trending feeds.",
    benefits: [
      "Secure trending spots on the Audiomack homepage.",
      "Build huge viral numbers in West Africa and North America.",
      "Gain verified creator status faster.",
      "Drive massive organic downloads."
    ],
    whatsIncluded: [
      "Pitching for Audiomack editorial playlists.",
      "Influencer download campaigns.",
      "Homepage slider & trending feed placement strategies.",
      "Promotion across partner Audiomack channels."
    ],
    pricing: {
      basic: {
        price: "$99",
        features: ["10K - 25K Plays", "Trending feed pitch", "1 Week Placement"]
      },
      premium: {
        price: "$249",
        features: ["50K - 100K Plays", "Homepage feature pitch", "Verified badge assistance", "3 Weeks Placement"]
      }
    },
    faqs: [
      { question: "Is this safe for my Audiomack account?", answer: "Absolutely. We only use organic outreach, email newsletters, and premium embeds to generate views." }
    ]
  },
  {
    id: "boomplay-promotion",
    title: "Boomplay Promotion",
    slug: "boomplay-promotion",
    icon: PlayCircle,
    category: "streaming",
    shortDescription: "Dominate the African music market with Boomplay playlisting and banner displays.",
    longDescription: "Boomplay is Africa's largest music streaming app. Our Boomplay promotion gets your music into top African playlists, trending charts, and features visual banner displays inside the app.",
    benefits: [
      "Dominate key African markets (Nigeria, Kenya, Ghana, Tanzania).",
      "Get placed on top Boomplay editorial playlists.",
      "Get listed on Buzz Section and trending news pages."
    ],
    whatsIncluded: [
      "Submission to Boomplay curators.",
      "Buzz Section feature post.",
      "Playlist embeds on popular African blogs.",
      "Monthly listener boost strategy."
    ],
    pricing: {
      basic: {
        price: "$110",
        features: ["Single track submission", "Trending section pitch", "2 Weeks placement"]
      },
      premium: {
        price: "$290",
        features: ["EP/Album promo", "Banner display campaign", "Playlist positioning", "Buzz interview article"]
      }
    },
    faqs: [
      { question: "How does Boomplay pay royalties?", answer: "Boomplay pays based on streaming activity. Generating organic plays through playlists significantly increases your African payout." }
    ]
  },
  {
    id: "youtube-music-promotion",
    title: "YouTube Music Promotion",
    slug: "youtube-music-promotion",
    icon: PlayCircle,
    category: "streaming",
    shortDescription: "Boost your official music video views and YouTube Music stream counts organically.",
    longDescription: "Combine sight and sound. We run targeted Google Video Ads and embed your YouTube videos on popular music blogs to boost views, comments, and push your song into YouTube Music algorithmic playlists.",
    benefits: [
      "100% compliant with YouTube's terms of service.",
      "Increase search ranking and organic suggestions.",
      "Generate engagement (likes, comments, subscribers).",
      "Qualify for YouTube charts."
    ],
    whatsIncluded: [
      "Google Video Ads setup and optimization.",
      "High-traffic music blog embeds.",
      "Targeted demographic reach.",
      "Full analytics transparency."
    ],
    pricing: {
      basic: {
        price: "$130",
        features: ["5K - 10K Target Views", "Targeted demographics", "1 Week Campaign", "Audience analysis"]
      },
      premium: {
        price: "$380",
        features: ["25K - 50K Target Views", "Global scaling", "Subscribers boost strategy", "3 Weeks Campaign", "Conversion tracking"]
      }
    },
    faqs: [
      { question: "Are these views from real people?", answer: "Yes, views come from Google Ads and blog embeds, meaning real music lovers are watching and interacting with your video." }
    ]
  },
  {
    id: "digital-distribution",
    title: "Digital Music Distribution",
    slug: "digital-music-distribution",
    icon: Globe,
    category: "distribution",
    shortDescription: "Distribute your music to 150+ digital stores globally while retaining 100% of your rights.",
    longDescription: "Get your music out everywhere. We handle the technical delivery of your songs to Spotify, Apple Music, TikTok, Amazon Music, and all global platforms. We ensure your metadata is flawless for seamless royalty tracking.",
    benefits: [
      "Deliver to 150+ platforms worldwide.",
      "Retain 100% ownership of your masters.",
      "Fast-track delivery (under 5 days).",
      "ISRC and UPC codes provided automatically."
    ],
    whatsIncluded: [
      "Complete release setup and validation.",
      "Hi-Res audio format conversion.",
      "Lyrics distribution to Musixmatch & Apple Lyrics.",
      "Content ID setup for YouTube, TikTok, and Instagram."
    ],
    pricing: {
      basic: {
        price: "$49",
        features: ["Single Release", "150+ Stores", "100% Royalties to you", "Standard Delivery"]
      },
      premium: {
        price: "$149",
        features: ["Unlimited Releases / Year", "Priority Store Delivery (24-48h)", "YouTube Content ID inclusion", "Splits Setup", "Dedicated account manager"]
      }
    },
    faqs: [
      { question: "How long does it take for my song to go live?", answer: "Normally stores take 3 to 7 days, but with our premium priority distribution, it can go live in as little as 48 hours." }
    ]
  },
  {
    id: "music-publishing",
    title: "Music Publishing Administration",
    slug: "music-publishing",
    icon: Shield,
    category: "distribution",
    shortDescription: "Collect all composition, mechanical, and performance royalties worldwide.",
    longDescription: "Don't leave royalties on the table. When your song is streamed, played on radio, or performed, you generate publishing royalties. We register your works globally with PROs and mechanical agencies to collect every cent.",
    benefits: [
      "Collect global mechanical royalties from streams.",
      "Register with BMI, ASCAP, PRS, and global societies.",
      "Sync licensing representation for TV, films, and games.",
      "Complete metadata protection."
    ],
    whatsIncluded: [
      "Global composition registration.",
      "Mechanical royalty collection setup.",
      "Retroactive royalty check (up to 2 years).",
      "Sync pitch catalog listing."
    ],
    pricing: {
      basic: {
        price: "$199",
        features: ["Up to 10 Songs registered", "Mechanical collection setup", "Lifetime registry"]
      },
      premium: {
        price: "$449",
        features: ["Unlimited Song Catalog", "Global collection + Retroactive search", "Sync representation", "Quarterly audits"]
      }
    },
    faqs: [
      { question: "What is the difference between distribution and publishing?", answer: "Distribution collects royalties for the sound recording (master). Publishing collects royalties for the underlying composition (lyrics and melody)." }
    ]
  },
  {
    id: "pr-campaigns",
    title: "PR Campaigns",
    slug: "pr-campaigns",
    icon: MessageSquare,
    category: "marketing",
    shortDescription: "Get featured on top-tier music publications, blogs, and online news sites.",
    longDescription: "Tell your story to the world. We craft professional press releases and pitch them to editors at major music blogs, newspapers, and online platforms to build search authority and buzz.",
    benefits: [
      "Features on authoritative music websites.",
      "Build Google Knowledge Panel data.",
      "Improve Instagram & Facebook blue badge verification eligibility.",
      "Gain SEO backlinks for your artist brand."
    ],
    whatsIncluded: [
      "Professional press release writing.",
      "Pitching to 30+ custom blog editors.",
      "Guaranteed coverage on premium blogs.",
      "Clipping report of all published articles."
    ],
    pricing: {
      basic: {
        price: "$299",
        features: ["3 Guaranteed Blog Features", "Press Release writing", "Standard distribution", "1 Week duration"]
      },
      premium: {
        price: "$799",
        features: ["8+ Guaranteed Blog Features", "High-tier media pitching", "Founder interviews", "Press release syndication", "Full social sharing"]
      }
    },
    faqs: [
      { question: "Which blogs will I be featured on?", answer: "Depending on your genre, we feature you on top platforms like OfofoLoaded, NotJustOk, BellaNaija, Pulse, and global independent blogs." }
    ]
  },
  {
    id: "influencer-marketing",
    title: "Influencer Marketing",
    slug: "influencer-marketing",
    icon: Users,
    category: "marketing",
    shortDescription: "Get top content creators to use your sound in their social media posts.",
    longDescription: "Get your music heard through viral content. We connect you with verified content creators and dancers who will create trends, reels, and stories using your song to generate organic virality.",
    benefits: [
      "Direct sound usage in popular short-form videos.",
      "High organic click-through to streaming apps.",
      "Cross-platform virality (Instagram Reels, YouTube Shorts).",
      "Highly engaging visual promotions."
    ],
    whatsIncluded: [
      "Influencer match based on genre and target demo.",
      "Challenge concept development.",
      "Campaign execution and coordination.",
      "Reach & engagement reporting."
    ],
    pricing: {
      basic: {
        price: "$350",
        features: ["5 Micro-influencers", "1 Platform focus", "Challenge concept design", "Engagement report"]
      },
      premium: {
        price: "$950",
        features: ["15+ Mid-tier influencers", "Multi-platform distribution", "Top dancer placements", "Guaranteed content reach", "Viral trending pushes"]
      }
    },
    faqs: [
      { question: "Can I review the influencer concepts before they post?", answer: "Yes, our team aligns on concepts, and we approve all creative assets before they go live." }
    ]
  },
  {
    id: "social-media-ads",
    title: "Facebook & Instagram Ads",
    slug: "facebook-instagram-ads",
    icon: Target,
    category: "ads",
    shortDescription: "Highly optimized Meta advertising campaigns to drive conversion streams.",
    longDescription: "Stop wasting money on boosted posts. We build advanced Meta Ads funnels targeting Spotify and Apple Music users who listen to artists in your genre, sending traffic straight to your streaming links.",
    benefits: [
      "Target active music listeners of specific genres.",
      "Optimize cost-per-click to under $0.05.",
      "Build custom retargeting audiences.",
      "Drive traffic to smartlinks (Linktree, Feature.fm)."
    ],
    whatsIncluded: [
      "Ad creative design (video/graphics editing).",
      "Meta Pixel and conversion API assistance.",
      "Targeting and lookalike audience setups.",
      "A/B testing of ad creatives."
    ],
    pricing: {
      basic: {
        price: "$199",
        features: ["Ad Setup & Target Curation", "2 Creative edits", "1 Week management", "Basic report"]
      },
      premium: {
        price: "$499",
        features: ["Full Funnel Strategy", "5 Creative edits", "4 Weeks management", "Pixel troubleshooting", "Weekly strategy updates"]
      }
    },
    faqs: [
      { question: "Is the ad spend included in the package price?", answer: "No, the package price is our management fee. The ad budget is paid directly to Meta." }
    ]
  },
  {
    id: "tiktok-promotion",
    title: "TikTok Music Promotion",
    slug: "tiktok-music-promotion",
    icon: Share2,
    category: "marketing",
    shortDescription: "Push your track on TikTok through creator sound-use campaigns.",
    longDescription: "Make your sound go viral. We launch campaigns targeting TikTok's leading trends, coordinating sound-use videos to push your track into the algorithmic sweet spot.",
    benefits: [
      "Increase sound usage metrics on TikTok.",
      "Get listed on TikTok Viral lists.",
      "Push tracks onto user FYPs organically."
    ],
    whatsIncluded: [
      "Sound catalog registration audit.",
      "Creator network pitch.",
      "Sound-use challenge coordination."
    ],
    pricing: {
      basic: {
        price: "$250",
        features: ["5 Sound-use creators", "Standard trend mapping", "Basic performance report"]
      },
      premium: {
        price: "$650",
        features: ["15+ Custom creators", "Top trend placement", "Video editing assistance", "Full scaling support"]
      }
    },
    faqs: [
      { question: "Can I choose which sound snippet is promoted?", answer: "Yes, we analyze the track to identify the catchiest 15-second hook for the promotion." }
    ]
  },
  {
    id: "google-ads",
    title: "Google Ads",
    slug: "google-ads",
    icon: Megaphone,
    category: "ads",
    shortDescription: "Strategic Google and YouTube search advertising to capture high-intent users.",
    longDescription: "Target users when they search. We setup and run search and display ads on Google and YouTube to funnel music buyers, booking agents, and dedicated fans directly to your platforms.",
    benefits: [
      "Rank #1 on Google search for your brand queries.",
      "Promote tours, merchandise, and music videos.",
      "Capture high-intent traffic."
    ],
    whatsIncluded: [
      "Keywords research & bidding setups.",
      "Search copy writing.",
      "Performance display ad designs."
    ],
    pricing: {
      basic: {
        price: "$180",
        features: ["Search ad setup", "Keyword mapping", "1 Week management"]
      },
      premium: {
        price: "$450",
        features: ["Search + Display ads", "Retargeting Setup", "4 Weeks management", "Competitor keyword bidding"]
      }
    },
    faqs: [
      { question: "What is high-intent traffic?", answer: "High-intent traffic refers to users actively searching for keywords related to your music, such as 'new Afrobeats songs' or booking terms." }
    ]
  },
  {
    id: "music-blog-promotion",
    title: "Music Blog Promotion",
    slug: "music-blog-promotion",
    icon: Search,
    category: "marketing",
    shortDescription: "Get permanent blog posts, reviews, and homepage placement on OfofoLoaded and partner blogs.",
    longDescription: "Leverage our own massive media reach. We place your songs, music videos, and bios directly on OfofoLoaded Media's homepage and distribute them to our network of top music websites in Africa and beyond.",
    benefits: [
      "Direct placement on OfofoLoaded Media homepage.",
      "Permanent SEO backlink for your release.",
      "Push-notifications sent to blog subscribers (50K+ reach).",
      "Professional track review writing."
    ],
    whatsIncluded: [
      "OfofoLoaded editorial post.",
      "Artist banner placement (7 days).",
      "Social media shares across blog handles.",
      "Email newsletter blast."
    ],
    pricing: {
      basic: {
        price: "$80",
        features: ["Blog Post feature", "Social share", "Permanent link"]
      },
      premium: {
        price: "$220",
        features: ["Homepage Banner (7 Days)", "Featured track review", "Push notifications blast", "Newsletter mention", "Featured video embed"]
      }
    },
    faqs: [
      { question: "Is the blog post permanent?", answer: "Yes, the post remains archived on our platform forever, maintaining its SEO value." }
    ]
  },
  {
    id: "press-release-distribution",
    title: "Press Release Distribution",
    slug: "press-release-distribution",
    icon: FileText,
    category: "marketing",
    shortDescription: "Distribute your press releases to national and international news agencies.",
    longDescription: "Announce your milestones. We syndicate your press release to wire services, national entertainment editors, and international syndicates to make your announcements official.",
    benefits: [
      "Syndication to Google News and Yahoo Finance (on select premium options).",
      "Reach editors at radio stations and newspaper entertainment desks.",
      "Establish official corporate presence."
    ],
    whatsIncluded: [
      "Press release wire submission.",
      "Distribution to entertainment industry contacts.",
      "PDF reporting with links."
    ],
    pricing: {
      basic: {
        price: "$199",
        features: ["Standard wire distribution", "Guaranteed news indexing", "PDF distribution report"]
      },
      premium: {
        price: "$499",
        features: ["Premium wire syndication", "Major outlet pitching (TV/Radio)", "Custom editorial edit", "Guaranteed Google News placement"]
      }
    },
    faqs: [
      { question: "Will this get me on radio?", answer: "We send the press release to music directors at radio stations, which can lead to interview opportunities and airplay." }
    ]
  }
];
