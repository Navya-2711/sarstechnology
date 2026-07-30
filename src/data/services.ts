import { BarChart3, Code2, MousePointerClick, Search, Share2, type LucideIcon } from "lucide-react";
import svcMarketing from "@/assets/svc-marketing.jpg";
import svcSeo from "@/assets/svc-seo.jpg";
import svcPpc from "@/assets/svc-ppc.jpg";
import svcSocial from "@/assets/svc-social.jpg";
import svcWeb from "@/assets/svc-web.jpg";
import gal1 from "@/assets/gal-1.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  image: string;
  description: string;
  intro: string;
  points: string[];
  features: { title: string; body: string }[];
  benefits: string[];
  whyChooseUs?: { title: string; body: string }[];
  process: { step: string; title: string; body: string }[];
  industries: string[];
  faqs: { q: string; a: string }[];
  gallery: string[];
  platformAds?: { name: string; description: string; icon: string }[];
  serviceOfferings?: { name: string; description: string; image: string }[];
}

const sharedProcess = (a: string, b: string, c: string, d: string) => [
  { step: "01", title: "Discovery & audit", body: a },
  { step: "02", title: "Strategy & roadmap", body: b },
  { step: "03", title: "Build & launch", body: c },
  { step: "04", title: "Measure & scale", body: d },
];

const industries = [
  "E-commerce & retail",
  "SaaS & technology",
  "Healthcare",
  "Finance & fintech",
  "Real estate",
  "Education",
  "Travel & hospitality",
  "Professional services",
];

export const services: Service[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Digital Marketing",
    icon: BarChart3,
    image: svcMarketing,
    description:
      "Full-funnel growth programmes combining content, email, CRO and analytics into one accountable roadmap.",
    intro:
      "Our digital marketing practice connects every channel into a single, measurable growth engine. Instead of isolated campaigns, you get one roadmap where content, email, paid media, lifecycle and conversion optimisation all pull toward the same revenue target — reported in numbers your board understands.",
    points: ["Growth strategy", "Marketing automation", "Attribution & analytics"],
    features: [
      { title: "Full-funnel strategy", body: "Awareness through retention mapped to real buying behaviour, not vanity stages." },
      { title: "Marketing automation", body: "Lifecycle flows, lead scoring and CRM hygiene that keep pipeline moving without manual effort." },
      { title: "Conversion optimisation", body: "Continuous experimentation on landing pages, offers and messaging to lift revenue per visitor." },
      { title: "Clean attribution", body: "Server-side tracking and dashboards that show what actually drives revenue." },
    ],
    benefits: [
      "One accountable roadmap instead of disconnected campaigns",
      "Lower blended cost per acquisition quarter over quarter",
      "Board-ready reporting on pipeline and revenue",
      "Senior strategists on your account from day one",
    ],
    process: sharedProcess(
      "We audit channels, analytics, funnel data and competitor positioning to find the fastest levers.",
      "You get a prioritised 90-day roadmap with forecast impact, owners and budget allocation.",
      "Campaigns, automations and landing pages go live in weekly sprints with full documentation.",
      "Weekly reporting, experimentation and budget reallocation compound results month after month.",
    ),
    industries,
    faqs: [
      { q: "How quickly will we see results?", a: "Most clients see measurable movement within 30–60 days, with compounding gains from quarter two onward." },
      { q: "Do you work with our in-house team?", a: "Yes. We regularly operate as an embedded extension of internal marketing teams." },
      { q: "What is the minimum engagement?", a: "We recommend at least three months so strategy, build and optimisation cycles can complete." },
    ],
    gallery: [svcMarketing, gal1, work2, svcSeo, work1, svcPpc],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    short: "SEO",
    icon: Search,
    image: svcSeo,
    description:
      "Best SEO Services in Hyderabad India - SARS Technologies offers cutting-edge Search Engine Optimization strategies for maximum leads and growth.",
    intro:
      "With the rapid shift towards digitalization, establishing a robust online presence is more crucial than ever. SARS Technologies, one of Hyderabad's leading digital marketing agencies, is at the forefront of this transformation. As brands seek to grow and expand, the online platform has emerged as a game-changer for businesses of all sizes.\n\nWith users spending most of their time on mobile phones and laptop screens, Google searches have become a go-to for everything—from finding the best SEO services in Hyderabad to locating a reliable automobile mechanic. Search engine results guide users toward specific brands, making SEO a powerful tool for organic lead generation. The key to both lead generation and effective branding lies in the proper application of SEO techniques. SARS Technologies, the top SEO agency in Hyderabad, offers cutting-edge Search Engine Optimization strategies developed by our team of dedicated SEO experts, ensuring maximum leads and growth for your business.\n\nIf you're searching for a top SEO company in Hyderabad, SARS Technologies is the perfect solution for all your SEO needs.\n\nTo effectively reach your target customers and grab your audience's attention, partnering with the best SEO company in Hyderabad is crucial for appearing higher on search engine result pages and staying visible to users. This is where SEO makes all the difference. SARS Technologies offers free SEO audit services along with powerful, integrated solutions to optimize search engines and enhance your brand's visibility. Searching for SEO services near me? SARS Technologies is your ideal solution—a creative marketing agency in Hyderabad ready to meet your SEO needs.\n\nWhen discussing SEO services in Hyderabad, SARS Technologies, the leading SEO company in the city, has a proven track record of delivering best-in-class experiences to its clients, helping them achieve outstanding results. As the leading advertising agency in Hyderabad, SARS Technologies is dedicated to driving success for businesses through top-tier SEO strategies.",
    points: ["On-Page SEO Services", "Off-Page SEO Services", "Technical SEO", "Local SEO Services"],
    features: [
      { title: "On-Page SEO Services in Hyderabad", body: "SARS Technologies has extensive experience in providing the best on-page SEO services in Hyderabad to its clients. This crucial optimization technique has helped businesses grow and expand their reach. If you're looking for one-time SEO services in Hyderabad, SARS Technologies is your go-to solution for driving results.\n\nWhen evaluating SEO services in Hyderabad, on-page optimization is essential for assessing the metrics that impact your brand's visibility. SARS Technologies offers the most effective SEO packages in Hyderabad, focusing on optimizing all page elements that influence your website's ranking, ensuring maximum visibility and growth.\n\nOur dedicated team carefully monitors all the visible elements on your website, including content, headers, page titles, and meta descriptions. As a leading website development company in Hyderabad, SARS Technologies provides integrated solutions that make it one of the best SEO companies in Hyderabad, ensuring your site is fully optimized for success.\n\nThe passionate professionals at SARS Technologies, a leading digital marketing agency in Hyderabad, focus on the technical aspects of search optimization. Leveraging years of experience, they ensure your entire webpage content is search engine friendly. This expertise has helped clients' websites get recognized by Google's complex algorithms, leading to higher rankings on search engine results pages!" },
      { title: "Off-Page SEO Services in Hyderabad", body: "SARS Technologies has extensive experience in providing not only the best on-page SEO services in Hyderabad but also top-tier off-page SEO services. To grow your business and expand brand outreach, it's essential to target all channels for optimization, not just your website. SARS Technologies's SEO services in Hyderabad ensure that off-page SEO is implemented with maximum effectiveness, driving results beyond your site.\n\nThe dual strategies employed by SARS Technologies to deliver the best SEO services in Hyderabad include social media services and smart backlink usage. By harnessing the power of social media platforms, we optimize your brand's visibility, providing a significant boost in Google search rankings. Backlinks, one of the most valued metrics by search engines, hold tremendous power in influencing your site's ranking. With SARS Technologies's top link-building services in Hyderabad, your search rankings will see a strong upward trajectory.\n\nSARS Technologies, the best SEO expert in Hyderabad, stands out as the most reliable SEO services company in the region due to its strong focus on enhancing your website's credibility and authenticity to attract Google's attention. Additionally, SARS Technologies offers top-notch backlink building services in Hyderabad to further boost your online presence." },
      { title: "Technical SEO", body: "SARS Technologies is one of the best Technical SEO services in Hyderabad.\n\nWhen it comes to Google My Business services in Hyderabad, SARS Technologies, the leading provider of professional SEO services, is at the forefront. We help businesses optimize their websites on all technical fronts to ensure higher rankings. From improving site loading times and securing SSL certificates to ensuring mobile responsiveness, SARS Technologies is the best technical SEO services company in Hyderabad, addressing every detail to deliver top-notch results.\n\nThe expert technical team at SARS Technologies ensures your website's coding efficiency is optimized, helping to expand your reach and boost your search rankings!" },
      { title: "Local SEO Services in Hyderabad", body: "SARS Technologies is one of the best local SEO services agencies in Hyderabad, offering top-notch local SEO services to help your business rank higher on Google SERP and Maps. With local SEO services, you can drive more calls and visits to your business. Get high-quality, affordable local SEO solutions from the best local SEO company in Hyderabad.\n\nImagine you own a car repair shop—your target customers are likely to be from your local area, not overseas. SARS Technologies offers specialized local SEO services in Hyderabad, helping you connect with nearby customers effortlessly.\n\nAs one of the best local SEO companies in Hyderabad, SARS Technologies effectively implements local SEO strategies to help clients target specific areas and optimize rankings within their local pack.\n\nBusinesses with specific demographic needs have greatly benefited from the exceptional local SEO services provided by SARS Technologies, recognized as the best local SEO company in 2024. These services have played a key role in expanding their brand's reach.\n\nWant to learn more about how we can help your business grow? Contact us today, and we'll be happy to assist!" },
    ],
    benefits: [
      "Customized Strategy - We recognize that every business is unique, and so are its needs. Our dedicated teams work tirelessly to deliver customized solutions tailored to your specific business requirements and preferences. If you're searching for free SEO audit services in Hyderabad, SARS Technologies is the perfect choice for you.",
      "Vast Experience - SARS Technologies's extensive experience serving diverse clients has given us a deep understanding of the many intricate aspects of different businesses. With this expertise, we offer you the most effectively implemented SEO packages in Hyderabad to drive success for your brand.",
      "Goal-Oriented Actions - At SARS Technologies, we prioritize result-driven actions tailored to meet the specific needs of your business. Our focused approach ensures that every aspect is addressed, delivering a service that leaves you fully satisfied.",
      "Technical Excellence - The expert technical team at SARS Technologies, the best technical SEO agency in Hyderabad, ensures your website's coding efficiency is optimized to enhance your reach and improve your search rankings!",
    ],
    process: sharedProcess(
      "A full technical, content and backlink audit benchmarked against your top three competitors.",
      "Keyword-to-page mapping, content calendar and a prioritised technical backlog.",
      "Fixes shipped with your developers (or ours), plus publishing and digital PR outreach.",
      "Monthly rank, traffic and conversion reviews feeding the next content and link sprint.",
    ),
    industries,
    faqs: [
      { q: "How do you optimize searches for maps?", a: "We optimize your Google My Business profile, ensure consistent NAP (Name, Address, Phone) across all directories, and implement local SEO strategies to improve your visibility on Google Maps and local search results." },
      { q: "Can you target area-specific searches for a brand?", a: "Yes, we specialize in local SEO services that help businesses target specific geographic areas. Our strategies include location-based keywords, local content optimization, and area-specific link building to reach your target audience in particular regions." },
      { q: "Can I have all the SEO services implemented together?", a: "Absolutely! We offer comprehensive SEO packages that include on-page, off-page, technical, and local SEO services. Our integrated approach ensures all aspects of your SEO work together seamlessly to maximize your online visibility and search rankings." },
    ],
    gallery: [svcSeo, work2, gal1, svcMarketing, work3, svcWeb],
  },
  {
    slug: "google-ads-ppc",
    title: "Google Ads (PPC)",
    short: "Google Ads (PPC)",
    icon: MousePointerClick,
    image: svcPpc,
    description:
      "Google Ads Agency in Hyderabad! Discover the Leading Google Ads Agency in Hyderabad with SARS Technologies for targeted advertising solutions.",
    intro:
      "As a business owner, managing an online business comes with its fair share of challenges. One of the primary hurdles is staying up-to-date with the latest search engine algorithms while keeping your business operations in line. Another crucial aspect is ensuring customer satisfaction—retaining loyal customers while also attracting new ones. These challenges can be effectively handled with the expertise and support of a trusted Google Ads agency in Hyderabad.\n\nThough there are numerous techniques and trends that businesses adopt to streamline processes, enhance operations, and target the right audience, one of the most effective ways to reach your audience and highlight your brand's unique offerings is through Google Ads. This platform allows businesses to connect with potential customers at the right moment, driving visibility and engagement. An experienced Google Ads Specialist in Hyderabad, such as those at SARS Technologies, can significantly elevate your business by optimizing campaigns and delivering targeted results beyond your expectations.\n\nTo dive deeper into how Google Ads can transform your marketing efforts, you might find it useful to explore resources on Google Ads best practices and targeted advertising strategies. Research papers on the impact of PPC advertising can also provide valuable insights into maximizing ad performance.",
    points: ["Shopping Ads", "Video Ads", "App Ads", "Search Ads", "Display Ads"],
    features: [
      { title: "Shopping Ads", body: "If you're looking to promote a specific product or a collection, Shopping Ads are an excellent choice. By partnering with a certified Google display ads agency, you can provide key details about your products, which Google then uses to create the shopping campaign. These ads include images, product descriptions, pricing, and other relevant information, making it easier for potential customers to browse and buy. You can also adjust or remove the details as needed." },
      { title: "Video Ads", body: "For brands seeking high conversion rates and enhanced visibility, video ads are the way to go. YouTube, as a popular search engine, offers a powerful platform for video ad campaigns. You've probably encountered these ads while watching or searching for videos on YouTube. Video ads help increase brand awareness and customer engagement by placing your promotional content right in front of your target audience during their search or viewing sessions." },
      { title: "App Ads", body: "If you're looking to promote a mobile app, Google's App Ads are the ideal solution. Whether for Android or iOS, App Ads allow you to showcase your app without having to design a complex campaign. Simply provide the app's details and your target audience information, and Google will handle the rest. App ads can encourage users to download your app or prompt existing users to take specific actions within the app." },
      { title: "Search Ads", body: "Search Ads are an excellent way to reach your audience through text-based ads that appear in Google search results. Certified Google Search Ads partners in Hyderabad can help place your brand's promotional ads at the top of search results, making it easier for users to discover your products or services while searching for related information. These ads look like regular search results, making them less intrusive and more likely to attract clicks." },
      { title: "Display Ads", body: "When it comes to capturing attention, Display Ads are highly effective. These ads use eye-catching images to attract users to your brand or product. Display ad campaigns typically operate on a pay-per-click or pay-per-impression basis, meaning you only pay when users interact with your ads. With visually appealing graphics, display ads are a powerful way to showcase your brand and engage potential customers." },
    ],
    benefits: [
      "Cost Regulation - One of the biggest advantages of using Google Shopping Ads services in Hyderabad is cost control. Running an online business often involves significant expenses without guaranteed success. However, PPC and Google Ads solutions offer a different path. These services allow you to regulate your spending by paying for specific days, months, or campaigns. There's no minimum budget requirement—you only pay per click, making it a highly flexible option for any business.",
      "Instant Progress - Engaging reliable Google Ads Account Management Services in Hyderabad can bring immediate benefits to your business. While other digital marketing solutions like social media marketing, SEO, and content creation may take time to yield results, Google Ads provides quick outcomes. These ads are specifically designed to capture users' attention and generate clicks, leading to faster customer conversions.",
      "Measurable Results - With Google Ads services, tracking your campaign's progress is straightforward. Business owners can easily access detailed reports on clicks, campaign success rates, and user actions like app downloads or website visits. This transparency allows you to adjust campaigns, optimize costs, and invest in what works best for your business.",
      "Improved ROI - Google Ads offer an effective strategy for achieving higher returns in a shorter period. The platform provides data on expected conversions, helping business owners evaluate the potential returns for their investment. With this insight, you can make smarter decisions and improve your ROI while keeping your expenses low.",
      "Extended Reach - One of the most powerful features of Google Ads is its ability to target specific audience segments. Whether you are a startup or a growing business, Google Ads allow you to limit your campaigns to specific areas or audiences, ensuring your ad reaches only the most relevant users. This increases the chances of clicks and conversions.",
    ],
    whyChooseUs: [
      { title: "You Say, We Listen", body: "At SARS Technologies, we prioritize our clients' voices. Our dedicated team, composed of hardworking and honest professionals from various tech domains, genuinely values the input we receive—be it requirements, compliments, or feedback on our performance." },
      { title: "We Know SEO/SMM", body: "In today's competitive landscape, finding a digital marketing agency is easy, but discovering one that is honest, dedicated, and professional can be challenging. We are that standout choice for you. Our SEO and SMM experts are experienced and knowledgeable, ready to provide you with practical and comprehensive digital marketing solutions." },
      { title: "Top-Class Management", body: "Whether it involves web design, online marketing, or other services, we maintain the highest efficiency standards while trusting in our team's competence. Our approach consolidates everything on a single platform for greater ease and convenience." },
      { title: "Admirable Skill Set & Expertise", body: "Our capabilities encompass managing crucial processes and developing, implementing, and integrating applications. Thanks to our extensive knowledge and commendable skills, we deliver outstanding results, even in challenging conditions, saving our clients countless hours in the process." },
      { title: "Committed to Quality", body: "We deeply care about our clients. You can rest assured that you won't encounter incompetence with us, as we have zero tolerance for it. We are committed to delivering on our promises." },
      { title: "On-Time Deliverability & Affordable Packages", body: "We complete projects ahead of schedule, within budget, and precisely according to design specifications. Our goal is to offer valuable, cost-effective solutions tailored to our clients' needs and budgets. We aim to foster lasting relationships with everyone who chooses to invest their trust in us, whether on a monthly or annual basis." },
      { title: "Proven Success Record", body: "Our track record speaks for itself. We have collaborated with numerous major organizations across India and beyond. If you'd like to see what our genuine clients have to say about our solutions, feel free to check out our reviews and testimonials." },
      { title: "Safety & Security at Their Peaks", body: "At SARS Technologies, ensuring the security of your network is our top priority. We provide high-end, robust protection against cybercrimes and data breaches. However, security is a collaborative effort. No matter how many protective measures we implement, their effectiveness can be compromised if even one employee inadvertently allows a hacker, malware, or data leakage into your organization." },
    ],
    process: sharedProcess(
      "Account, conversion-tracking and competitor audit with a wasted-spend breakdown.",
      "Target ROAS modelling, account restructure plan and creative/landing page brief.",
      "New campaigns, ad copy, feeds and landing pages launched with rigorous tracking.",
      "Weekly bid, budget and creative iteration against your profitability targets.",
    ),
    industries,
    faqs: [
      { q: "What Are Google Ads Services?", a: "Google Ads refers to online advertising campaigns aimed at maximizing brand visibility. These campaigns are run on Google, and the platform charges a fee to promote your brand or business. In addition to online advertising, a PPC management company in Hyderabad can help you drive significant traffic to your website, reach your target audience, boost product or service sales, and enhance your ROI." },
      { q: "How flexible are Google Ads campaigns?", a: "One of the key advantages of Google Ads is the flexibility it offers. You can modify, edit, remove, or update your campaign as needed, including adjusting your budget and the ad's text. This gives you complete control over your spending and the ability to measure the impact of your ad campaigns. Additionally, you can pause your Google Ads investment once you've achieved your desired results from previous campaigns." },
      { q: "Is SARS Technologies really worth it?", a: "You'll be pleased to know that SARS Technologies is an ISO-certified, professional, and reputable firm specializing in lead generation for both B2B and B2C businesses across India. With over 11 years of experience, SARS Technologies has established itself as a competent digital marketing agency, starting in 2011 with the aim of becoming a key player in the IT sector." },
    ],
    gallery: [svcPpc, work1, svcMarketing, gal1, work3, svcSeo],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Social Media Marketing",
    icon: Share2,
    image: svcSocial,
    description:
      "Best Instagram marketing in Hyderabad - SARS Technologies is the No. 1 social media marketing company offering exceptional SMM services.",
    intro:
      "If you want to establish yourself as a thought leader, why not start with the best Instagram marketing in Hyderabad?\n\nPosting an ad on social media allows you to promote your brand to a vast audience within seconds and at a fraction of the cost. The days of expensive promotional methods like gifts, canopies, banners, pamphlets, and TV ads with uncertain sales outcomes are long gone. SARS Technologies is here to help you leverage modern, cost-effective digital marketing strategies for reliable results.\n\nYour customers are already online, so entrusting your social media marketing to the top social media marketing agency in Hyderabad is crucial for engaging and interacting with them effectively.\n\nWhen your content is on social media, at least 5 out of 7 customers are likely to click on your website for more information. Sharing high-quality content consistently helps drive traffic and engagement.\n\nSARS Technologies is the No. 1 social media marketing company in Hyderabad, offering the perfect social media services to elevate your brand.\n\nTo get your business noticed and valued on social media, you need the best digital marketing services. With the right strategy, techniques, and analysis, top-notch digital marketing can propel your company forward. SARS Technologies is a leader in SMM in Hyderabad, offering exceptional digital marketing services at budget-friendly rates, even in competitive markets.\n\nSARS Technologies, one of the top 10 social media marketing companies in Hyderabad, helps build a strong platform for your brand by enhancing its digital presence and growing your business online. Dreaming of achieving that influencer status for your brand on social media? SARS Technologies's SMM services in Hyderabad can make that dream a reality.",
    points: ["Organic Social Media Strategy", "Social Media Audit", "Paid Social Ads", "Campaign Amplification"],
    features: [
      { title: "Organic Social Media Strategy", body: "Instead of paying for social media apps to boost brand recognition, SARS Technologies will help you build your brand and engage with customers online for free. As a leading social media strategy agency in Hyderabad, we focus on optimizing your social media profiles for hashtag and industry-related searches, ensuring you reach the right audience.\n\nEvery business aims to promote its products or services as soon as they enter the social media space. With years of experience as an organic social media marketing agency in Hyderabad, we know that SMM isn't just about promotion. To build trust, you first need to share valuable content with your audience. That's why we focus on targeting the right audiences, ensuring your posts reach the people who matter most." },
      { title: "Social Media Audit", body: "Creating a social media profile is the first step to promoting your brand online. At SARS Technologies, we offer top-notch organic social media marketing services in Hyderabad by collecting and analyzing data from all your social media accounts. We closely monitor your activity, audience engagement, financial investments, and results to ensure our SMM services in Hyderabad align with your business goals.\n\nManaging multiple social media accounts and tracking growth trends can be challenging. With SARS Technologies, you can take advantage of our free SMM audit services, knowing you're in the hands of the best social media management company in Hyderabad. Our experts will conduct a thorough social media audit, analyzing your metrics to boost brand awareness, generate more leads and sales, and enhance audience engagement and traffic." },
      { title: "Paid Social Ads", body: "Social media ads are recognized as one of the most effective marketing strategies for both small and large businesses. While paid social media ads target audiences and drive sales similarly to organic methods, they accelerate market entry, enhance campaign sustainability, and increase the frequency of brand messages delivered to customers.\n\nSARS Technologies's affordable SMM services in Hyderabad will help your business gain social media traction quickly through paid social media ads. If you're looking to launch new promotional offers and market your products to a broader audience in a short time, we are the ideal social media marketing agency in Hyderabad to partner with.\n\nSARS Technologies will strengthen values and messages in your paid campaigns to ensure that promotional content resonates with a wide audience. By utilizing paid social ads, we'll help you reach a broader audience, and combining both paid and organic ads will showcase the true potential of social media marketing." },
      { title: "Campaign Amplification Services", body: "Establishing a social media profile is the first step to marketing your brand on these platforms. At SARS Technologies, we offer premier organic social media marketing services in Hyderabad. We collect and analyze valuable data from all your social media accounts while closely monitoring your activity, audience engagement, financial investments, and results. This comprehensive approach helps us determine whether our SMM services in Hyderabad align with your goals.\n\nManaging multiple social media accounts while tracking growth and decline trends can be challenging. With SARS Technologies, you can take advantage of our free SMM audit services, knowing that you are in the hands of the best social media management company in Hyderabad. Our experts will conduct a thorough social media audit, analyzing your metrics to boost brand awareness, generate more leads and sales, and enhance audience engagement and traffic to the fullest extent." },
    ],
    benefits: [
      "Increased Brand Awareness - Social media is one of the most cost-effective marketing methods for syndicating content and enhancing your business's visibility. By entrusting this to a leading social media strategy agency in Hyderabad, you can significantly boost brand recognition and engage with a wider audience.",
      "Generate Inbound Traffic - By choosing SMM services in Hyderabad, you can reach consumers worldwide instead of limiting yourself to familiar customers. SARS Technologies, the best branding agency in Hyderabad, will enhance your brand recognition and boost inbound traffic.",
      "Higher Conversion Rates - With increased visibility, your business opens up more opportunities for conversion. Every blog post, image, video, or comment can attract numerous viewers to your company's website and boost traffic. SARS Technologies, the No. 1 marketing agency in Hyderabad, will make this a reality.",
    ],
    process: sharedProcess(
      "Audit of channels, creative history, audiences and competitor positioning.",
      "Channel mix, messaging territories and a testing roadmap with clear KPIs.",
      "Creative production and campaign launch with structured naming and tracking.",
      "Weekly creative iteration and budget shifts toward the winning concepts.",
    ),
    industries,
    faqs: [
      { q: "Do you produce the creative?", a: "Yes — strategy, copy, design and short-form video editing are all handled in-house." },
      { q: "Which platforms do you cover?", a: "Meta, Instagram, LinkedIn, TikTok, YouTube, X and Pinterest depending on where your buyers are." },
      { q: "Can you manage community too?", a: "Yes, community management and inbox response can be included in the retainer." },
    ],
    gallery: [svcSocial, gal1, work3, svcMarketing, work1, svcWeb],
    platformAds: [
      { name: "YouTube Ads", description: "Reach millions of viewers with video ads that appear before, during, or after YouTube videos. Perfect for brand awareness and engagement.", icon: "Youtube" },
      { name: "Instagram Ads", description: "Visual storytelling through Stories, Reels, Feed, and Explore ads. Ideal for fashion, lifestyle, and visually-driven brands.", icon: "Instagram" },
      { name: "LinkedIn Ads", description: "B2B marketing powerhouse with precise professional targeting. Great for lead generation and corporate branding.", icon: "Linkedin" },
      { name: "Facebook Ads", description: "Comprehensive advertising platform with detailed demographic targeting. Suitable for all business types and objectives.", icon: "Facebook" },
    ],
  },
  {
    slug: "web-design-development",
    title: "Website Design & Development",
    short: "Web Design & Development",
    icon: Code2,
    image: svcWeb,
    description:
      "Top web designing agency in Hyderabad - SARS Technologies offers the best web development services with skilled professionals.",
    intro:
      "As people become more sophisticated, so do businesses. Establishing an online presence is essential for standing out in a competitive market. Technology has significantly simplified our lives and those of businesses. The power of the web is especially evident during online transactions. SARS Technologies is the top web designing agency in Hyderabad, offering the best web development services in the region.\n\nIf you're considering starting a business venture in Hyderabad or aiming to reach a global audience, web design and development should be at the forefront of your strategy. While planning your business may seem straightforward, finding a professional web development service in Hyderabad can be challenging. SARS Technologies is the best website design company in Hyderabad, delivering top-notch services in this technologically advanced field.\n\nSARS Technologies is one of the top web designing companies in Hyderabad, featuring a team of highly skilled professionals who collaborate closely with clients to deliver satisfying results. This commitment to excellence is what sets them apart in the competitive landscape of Hyderabad. The team utilizes the latest technology available to provide optimal solutions and top-notch service. Their mission is to keep businesses connected with their customers in today's high-tech world. Recognizing that every business is unique with distinct requirements, SARS Technologies doesn't just build websites; their eCommerce web design services add value by delivering tailored solutions that meet your business's specific needs.\n\nSARS Technologies is an eCommerce website development company in Hyderabad that collaborates with local, national, and global organizations in both B2B and B2C sectors to address their marketing needs. They work closely with clients to understand the challenges they face and assist in developing strategies that enable them to reach their target customers effectively.",
    points: ["Web Development", "Mobile App Development", "UI/UX Development", "Responsive Design"],
    features: [
      { title: "Web Development", body: "As technology advances, it becomes both easier and more challenging for companies to establish their online presence. The most crucial aspect is having a well-designed website. Without a professional and appealing website, attracting a substantial audience can be difficult. At SARS Technologies, a leading web development company in Hyderabad, we ensure that your business website is developed to the highest standards.\n\nWe begin by consulting with the client to understand their requirements and the target audience they aim to reach. After a thorough team discussion, we brainstorm several ideas. Once the client approves a concept, we create an interactive wireframe that facilitates easy navigation for customers, allowing them to connect with the company effortlessly.\n\nWe collaborate with our technological and web design teams to develop a user-friendly website that fosters a strong connection with users. At SARS Technologies, a mobile app development company in Hyderabad, our primary focus is to create the best products in the industry through strategic planning. After designing the web layout and setting up the website, we conduct thorough testing on our end before launching it locally, nationally, or globally. This ensures that the product we deliver is of the highest quality." },
      { title: "Mobile App Development", body: "SARS Technologies is a forward-thinking and creative website development agency in Hyderabad, offering a comprehensive range of mobile enterprise solutions. With our expertise in Enterprise Mobility Solutions, we design top-notch mobile apps tailored to meet both client and customer needs.\n\nOur skilled mobile app developers at SARS Technologies, the leading mobile app service provider in Hyderabad, specialize in creating applications using the latest programming and hybrid languages. As technology evolves with new tools and advancements, our team ensures they stay updated and equipped with the best technological resources to deliver exceptional mobile apps for businesses." },
      { title: "UI/UX Development", body: "All visual designs begin with graphic designers who conceptualize how the application should appear. Among various design roles, UI/UX designers are currently in high demand. SARS Technologies is recognized as one of the leading UI/UX design companies in Hyderabad. Our expert UI/UX designers excel at bridging the gap between aesthetics and functionality, creating exceptional digital products for our clients.\n\nOur UI designers bring years of diverse experience, equipping them with the skills necessary to deliver outstanding results. We have crafted a wide range of apps and websites, from simple to complex designs. Our team is adept at creating user-friendly and innovative interface designs for mobile applications. With a focus on optimal and flexible UI interface design, we strive to develop outstanding applications that truly resonate with users." },
      { title: "Responsive Design", body: "SARS Technologies, the leading branding company in Hyderabad, ensures that every website we create is displayed with optimal dimensions across various devices, including smartphones, tablets, laptops, and desktops. We prioritize delivering a consistent shopping experience for customers interacting with your brand globally, ensuring every touchpoint reflects the same quality.\n\nImplementing a responsive design for a website is a complex task, but with SARS Technologies, a top design and branding agency in Hyderabad, you can trust that the final product will exceed your expectations. Before we deliver, we thoroughly test the application to ensure it meets and surpasses your satisfaction. If you're searching for the best branding companies nearby, SARS Technologies is your ideal choice." },
    ],
    benefits: [
      "Faster load times and better Core Web Vitals",
      "Higher conversion rate from the same traffic",
      "A design system your team can extend",
      "SEO-ready structure from launch day",
    ],
    process: sharedProcess(
      "Stakeholder interviews, analytics review and a content and technical inventory.",
      "Sitemap, wireframes, design system and a technical architecture document.",
      "Design, build, QA and accessibility testing followed by a monitored launch.",
      "Post-launch CRO, performance monitoring and iterative improvements.",
    ),
    industries,
    faqs: [
      { q: "How long does a website take?", a: "Most marketing sites ship in six to ten weeks; larger platforms are scoped in phases." },
      { q: "Do you migrate existing content?", a: "Yes, including redirect mapping so hard-earned SEO equity is preserved." },
      { q: "Can we edit the site ourselves?", a: "Absolutely — we ship with a friendly CMS and hand over documentation and training." },
    ],
    gallery: [svcWeb, work1, work2, work3, gal1, svcSeo],
    serviceOfferings: [
      { name: "Web Development", description: "Professional website development with interactive wireframes and user-friendly designs.", image: work1 },
      { name: "Mobile App Development", description: "Enterprise mobility solutions using the latest programming and hybrid languages.", image: work2 },
      { name: "UI/UX Development", description: "Exceptional digital products bridging aesthetics and functionality.", image: work3 },
      { name: "Responsive Design", description: "Optimal display across all devices with consistent shopping experience.", image: gal1 },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
