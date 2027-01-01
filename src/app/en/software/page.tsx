import Link from "next/link";import {ExternalLink} from "lucide-react";import BrandLogo from "@/components/BrandLogo";
export const metadata={title:"Hospitality Software & AI Tools | Fardachi",description:"A unified directory of hotel software, AI tools, hospitality apps and integrations."};
const items=[
["Oracle OPERA Cloud","Hotel PMS","Reservations, room inventory, front desk, housekeeping, billing and operational reporting.","https://www.oracle.com/hospitality/hotel-property-management/","/brands/oracle.svg"],
["Mews","Cloud PMS & guest operations","Guest profiles, unified conversations, automation and connected hotel workflows.","https://www.mews.com/en/products/hotel-guest-management-software",""],
["Cloudbeds","PMS, distribution & guest experience","Reservations, channel distribution, guest profiles and connected guest-experience tools.","https://www.cloudbeds.com/property-management-system/",""],
["HiJiffy","AI guest communications","Hospitality-focused conversations across web, messaging, email and booking channels.","https://www.hijiffy.com/",""],
["Canary Technologies","Digital guest experience & AI","Digital check-in, guest messaging, AI voice and web chat for hotel operations.","https://www.canarytechnologies.com/products/hospitality-ai",""],
["Oracle Integration Platform","APIs & integrations","Controlled connections between OPERA Cloud and approved partner applications.","https://www.oracle.com/hospitality/integration-platform/","/brands/oracle.svg"],
["SiteMinder","Channel management","Sync room rates and inventory across online distribution channels and the direct booking engine.","https://www.siteminder.com/",""],
["Duetto","Hotel revenue management","Forecast demand and support pricing decisions across rooms, segments and dates.","https://www.duettocloud.com/en-us/",""],
["IDeaS","Revenue management","Demand forecasting and revenue optimization tools for hotels.","https://ideas.com/",""],
["Revinate","Hotel CRM and marketing","Guest data, marketing communication and post-stay relationship management.","https://www.revinate.com/",""],
["TrustYou","Guest feedback and reputation","Analyze guest reviews and identify recurring service themes.","https://www.trustyou.com/",""],
["Oracle MICROS","Restaurant POS","Manage restaurant orders, point-of-sale activity and operational reports.","https://www.oracle.com/hospitality/restaurant-pos-systems/","/brands/oracle.svg"],
["Power BI","Business intelligence","Build dashboards from operational, revenue and guest-feedback data.","https://learn.microsoft.com/power-bi/","/brands/microsoft-power-bi.svg"],
["Zapier","Workflow automation","Connect everyday apps and automate low-risk repetitive tasks.","https://zapier.com/","/brands/zapier.svg"],
["Make","Visual automation","Build multi-step workflows using connected apps and logic.","https://www.make.com/","/brands/make.svg"],
["n8n","AI and workflow automation","Connect APIs, databases and AI tools in controlled workflows.","https://n8n.io/","/brands/n8n.svg"],
["ChatGPT","AI assistant","Draft, research, summarize and analyze approved non-sensitive hotel information.","https://chatgpt.com/","/brands/openai.svg"],
["Gemini","AI assistant","Support research, analysis and multimodal work depending on the selected product.","https://gemini.google.com/","/brands/google-gemini.svg"],
["Claude","AI assistant","Work with long documents, draft internal guidance and analyze text.","https://claude.ai/","/brands/anthropic.svg"]
];
const pluginItems=[
["ALL Accor","Hotel discovery and booking","Explore the Accor guest booking journey, compare public and member rates, and continue reservations through the official ALL platform.","https://all.accor.com/",""],
["Tripsy","Travel planning","Organise itineraries, reservations, activities and day-by-day travel plans; useful for studying destination and guest journeys, not as a hotel PMS.","https://tripsy.app/",""],
["OpenTable","Restaurant reservations","Discover restaurant availability and booking workflows relevant to hotel restaurants and independent dining operations.","https://www.opentable.com/",""],
["HubSpot","CRM and customer follow-up","Manage contacts, corporate accounts, group-sales leads, service tickets and follow-up workflows; it does not replace a PMS.","https://www.hubspot.com/","/brands/hubspot.svg"],
["Notion","Knowledge and documentation","Create staff playbooks, shift checklists, service standards, project spaces and searchable internal knowledge bases.","https://www.notion.com/","/brands/notion.svg"],
["Slack","Team coordination","Route operational conversations and notifications between front desk, housekeeping, maintenance and food-and-beverage teams.","https://slack.com/","/brands/slack.svg"],
["Supermetrics","Marketing analytics","Collect advertising, social, GA4 and Search Console data to assess hotel campaign performance; booking data needs an authorised integration.","https://supermetrics.com/",""],
["Canva","Content and design","Prepare menus, guest guides, destination content, brochures, presentations and social-media assets for hospitality teams.","https://www.canva.com/",""],
["Make","Visual workflow automation","Connect forms, messaging, CRM and approved AI tools through multi-step workflows with human approval for sensitive actions.","https://www.make.com/","/brands/make.svg"],
["n8n","API and AI workflow automation","Build controlled workflows connecting APIs, databases and AI services; protect credentials and use least-privilege access.","https://n8n.io/","/brands/n8n.svg"],
["Firecrawl","Web content extraction","Retrieve and structure public hotel, destination, policy and official-source information while respecting site terms and privacy.","https://www.firecrawl.dev/","/brands/firecrawl.svg"],
];
const domesticItems=[
["Asa System (AAC)","Iranian hotel PMS","Local hotel-management software for reservations, reception, room status, billing and operational reports.","https://aacir.com/",""],
["Musafir | Cycass","Iranian PMS · front office and hotel operations","Hotel-management software for reception, reservations and front-office workflows. Cycass also presents complementary accounting, inventory and restaurant products.","https://cycass.com/",""],
["NPZ — Hotel Management","Iranian hotel PMS","Persian hotel operations for reservations, front desk, room status, guest accounts, restaurant, inventory and reporting. No separate AI capability is independently verified.","https://www.npz.co/product.php?slug=Web-Hotel-Manager",""],
["Roomexa","Iranian web-based PMS","Local reservations and hotel operations for rooms, front desk, housekeeping, finance and reporting. Confirm which forecasting and intelligent-pricing features are live.","https://roomexa.ir/",""],
["Mida","Iranian reservation platform","Web-based booking, payment, guest arrival and departure workflows. Check secure data export and integration options before an AI pilot.","https://mida-co.ir/product/17/سیستم-هتل-داری-و-گردشگری","/brands/mida.svg"],
["Nexoura","Iranian hotel management","Hotel booking, room capacity, front desk, services, payments and reporting with multilingual support. Confirm integration options with the provider.","https://nexoura.ir/p/سامانه-مدیریت-و-رزرو-هتل",""],
];
const directoryItems=[...domesticItems,...items,...pluginItems];
export default function EnglishSoftwarePage(){return <main className="software-directory" dir="ltr">
  <section className="software-directory-hero"><div className="container">
    <span className="eyebrow">HOSPITALITY SOFTWARE & PLUGINS</span>
    <h1>Hotel software & plugins</h1>
    <p>A unified directory of hotel systems, AI tools, guest-experience platforms and connected apps. Each listing includes a brand mark, a concise description and its official website.</p>
    <div className="software-directory-count">{directoryItems.length} tools and platforms in one directory</div>
  </div></section>
  <section className="container section software-directory-section" aria-label="Software and plugin directory">
    <div className="software-directory-grid">
      {directoryItems.map((x,index)=><article className="software-directory-card" key={x[0]} id={index === domesticItems.length + items.length ? "integrations" : "catalog-" + (index+1)}>
        <div className="software-directory-card-top"><span className="software-directory-logo"><BrandLogo src={x[4]} name={x[0]} websiteUrl={x[3]} width={40} height={40}/></span>
          <span className="software-directory-kind">{index < domesticItems.length ? "Regional hotel software" : index < domesticItems.length + items.length ? "Hospitality software" : "Connected app & plugin"}</span></div>
        <div className="software-directory-copy"><span className="software-directory-type">{x[1]}</span><h2>{x[0]}</h2><p>{x[2]}</p></div>
        <Link className="software-directory-link" href={x[3]} target="_blank" rel="noopener noreferrer">Official website <ExternalLink size={15}/></Link>
      </article>)}
    </div>
    <p className="software-directory-note">Brand names and marks do not imply partnership or endorsement. Features, languages, pricing, regional availability and integration permissions vary by provider and plan; verify current details with the official vendor.</p>
  </section>
</main>;}