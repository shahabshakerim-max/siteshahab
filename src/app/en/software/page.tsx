import Link from "next/link";import {ExternalLink} from "lucide-react";import BrandLogo from "@/components/BrandLogo";
export const metadata={title:"Hospitality Software & AI Tools | Fardachi",description:"A unified directory of hotel software, AI tools, hospitality apps and integrations."};
const items=[
["Oracle OPERA Cloud","Hotel PMS","Reservations, room inventory, front desk, housekeeping, billing and operational reporting.","https://www.oracle.com/hospitality/hotel-property-management/","https://cdn.simpleicons.org/oracle"],
["Mews","Cloud PMS & guest operations","Guest profiles, unified conversations, automation and connected hotel workflows.","https://www.mews.com/en/products/hotel-guest-management-software","https://mews.com/favicon.ico"],
["Cloudbeds","PMS, distribution & guest experience","Reservations, channel distribution, guest profiles and connected guest-experience tools.","https://www.cloudbeds.com/property-management-system/","https://cloudbeds.com/favicon.ico"],
["HiJiffy","AI guest communications","Hospitality-focused conversations across web, messaging, email and booking channels.","https://www.hijiffy.com/","https://hijiffy.com/favicon.ico"],
["Canary Technologies","Digital guest experience & AI","Digital check-in, guest messaging, AI voice and web chat for hotel operations.","https://www.canarytechnologies.com/products/hospitality-ai","https://canarytechnologies.com/favicon.ico"],
["Oracle Integration Platform","APIs & integrations","Controlled connections between OPERA Cloud and approved partner applications.","https://www.oracle.com/hospitality/integration-platform/","https://cdn.simpleicons.org/oracle"],
["SiteMinder","Channel management","Sync room rates and inventory across online distribution channels and the direct booking engine.","https://www.siteminder.com/","https://siteminder.com/favicon.ico"],
["Duetto","Hotel revenue management","Forecast demand and support pricing decisions across rooms, segments and dates.","https://www.duettocloud.com/en-us/","https://duettocloud.com/favicon.ico"],
["IDeaS","Revenue management","Demand forecasting and revenue optimization tools for hotels.","https://ideas.com/","https://ideas.com/favicon.ico"],
["Revinate","Hotel CRM and marketing","Guest data, marketing communication and post-stay relationship management.","https://www.revinate.com/","https://revinate.com/favicon.ico"],
["TrustYou","Guest feedback and reputation","Analyze guest reviews and identify recurring service themes.","https://www.trustyou.com/","https://trustyou.com/favicon.ico"],
["Oracle MICROS","Restaurant POS","Manage restaurant orders, point-of-sale activity and operational reports.","https://www.oracle.com/hospitality/restaurant-pos-systems/","https://cdn.simpleicons.org/oracle"],
["Power BI","Business intelligence","Build dashboards from operational, revenue and guest-feedback data.","https://learn.microsoft.com/power-bi/","https://cdn.simpleicons.org/powerbi"],
["Zapier","Workflow automation","Connect everyday apps and automate low-risk repetitive tasks.","https://zapier.com/","https://cdn.simpleicons.org/zapier"],
["Make","Visual automation","Build multi-step workflows using connected apps and logic.","https://www.make.com/","https://cdn.simpleicons.org/make"],
["n8n","AI and workflow automation","Connect APIs, databases and AI tools in controlled workflows.","https://n8n.io/","https://cdn.simpleicons.org/n8n"],
["ChatGPT","AI assistant","Draft, research, summarize and analyze approved non-sensitive hotel information.","https://chatgpt.com/","https://cdn.simpleicons.org/openai"],
["Gemini","AI assistant","Support research, analysis and multimodal work depending on the selected product.","https://gemini.google.com/","https://cdn.simpleicons.org/googlegemini"],
["Claude","AI assistant","Work with long documents, draft internal guidance and analyze text.","https://claude.ai/","https://cdn.simpleicons.org/anthropic"]
];
const pluginItems=[
["ALL Accor","Hotel discovery and booking","Explore the Accor guest booking journey, compare public and member rates, and continue reservations through the official ALL platform.","https://all.accor.com/","https://all.accor.com/favicon.ico"],
["Tripsy","Travel planning","Organise itineraries, reservations, activities and day-by-day travel plans; useful for studying destination and guest journeys, not as a hotel PMS.","https://tripsy.app/","https://tripsy.app/favicon.ico"],
["OpenTable","Restaurant reservations","Discover restaurant availability and booking workflows relevant to hotel restaurants and independent dining operations.","https://www.opentable.com/","https://cdn.simpleicons.org/opentable"],
["HubSpot","CRM and customer follow-up","Manage contacts, corporate accounts, group-sales leads, service tickets and follow-up workflows; it does not replace a PMS.","https://www.hubspot.com/","https://cdn.simpleicons.org/hubspot"],
["Notion","Knowledge and documentation","Create staff playbooks, shift checklists, service standards, project spaces and searchable internal knowledge bases.","https://www.notion.com/","https://cdn.simpleicons.org/notion"],
["Slack","Team coordination","Route operational conversations and notifications between front desk, housekeeping, maintenance and food-and-beverage teams.","https://slack.com/","https://cdn.simpleicons.org/slack"],
["Supermetrics","Marketing analytics","Collect advertising, social, GA4 and Search Console data to assess hotel campaign performance; booking data needs an authorised integration.","https://supermetrics.com/","https://supermetrics.com/favicon.ico"],
["Canva","Content and design","Prepare menus, guest guides, destination content, brochures, presentations and social-media assets for hospitality teams.","https://www.canva.com/","https://cdn.simpleicons.org/canva"],
["Make","Visual workflow automation","Connect forms, messaging, CRM and approved AI tools through multi-step workflows with human approval for sensitive actions.","https://www.make.com/","https://cdn.simpleicons.org/make"],
["n8n","API and AI workflow automation","Build controlled workflows connecting APIs, databases and AI services; protect credentials and use least-privilege access.","https://n8n.io/","https://cdn.simpleicons.org/n8n"],
["Firecrawl","Web content extraction","Retrieve and structure public hotel, destination, policy and official-source information while respecting site terms and privacy.","https://www.firecrawl.dev/","https://firecrawl.dev/favicon.ico"]
];
const domesticItems=[
["Asa System (AAC)","Iranian hotel PMS","Local hotel-management software for reservations, reception, room status, billing and operational reports.","https://aacir.com/","https://aacir.com/favicon.ico"],
["Musafir | Cycass","Iranian PMS · front office and hotel operations","Hotel-management software for reception, reservations and front-office workflows. Cycass also presents complementary accounting, inventory and restaurant products.","https://cycass.com/","https://cycass.com/favicon.ico"],
["NPZ — Hotel Management","Iranian hotel PMS","Persian hotel operations for reservations, front desk, room status, guest accounts, restaurant, inventory and reporting. No separate AI capability is independently verified.","https://www.npz.co/product.php?slug=Web-Hotel-Manager","https://npz.co/favicon.ico"],
["Roomexa","Iranian web-based PMS","Local reservations and hotel operations for rooms, front desk, housekeeping, finance and reporting. Confirm which forecasting and intelligent-pricing features are live.","https://roomexa.ir/","https://roomexa.ir/favicon.ico"],
["Mida","Iranian reservation platform","Web-based booking, payment, guest arrival and departure workflows. Check secure data export and integration options before an AI pilot.","https://mida-co.ir/product/17/سیستم-هتل-داری-و-گردشگری","https://mida-co.ir/favicon.ico"],
["Nexoura","Iranian hotel management","Hotel booking, room capacity, front desk, services, payments and reporting with multilingual support. Confirm integration options with the provider.","https://nexoura.ir/p/سامانه-مدیریت-و-رزرو-هتل","https://nexoura.ir/favicon.ico"]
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