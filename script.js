// Work Experience Dynamic Role Lens + Relevance Sorting
// All work = chronological (newest first); Role filters = ordered & highlighted by relevance

const ROLE_LENSES = {
  rz: {
    all: {
      summary: "Architected full-funnel B2B acquisition on £5,000/month ad spend across Meta, TikTok, and WhatsApp, alongside an n8n/Make automated content pipeline.",
      figures: [
        { val: "-85%", desc: "CPC in 2 months (£5K/mo spend)" },
        { val: "+200%", desc: "B2B bookings in 45 days" },
        { val: "3K+", desc: "AI search citations" }
      ],
      bullets: [
        "Defined ICP segments and deployed automated nurturing across Meta, TikTok, ManyChat, and WhatsApp on £5,000/month ad spend; partnered with Innovator International on co-marketing campaigns.",
        "Reduced CPC by 85% in 2 months with structured A/B testing and creative experimentation.",
        "Increased qualified B2B lead bookings by 200% in 45 days using automated social and WhatsApp workflows.",
        "Scraped Reddit for Voice of Customer insights to power an n8n/Make automated content pipeline, lifting organic clicks by 60.7% and growing AI search citations to 3K+."
      ]
    },
    performance: {
      summary: "Cut paid social CPC by 85% in 2 months on £5,000/month ad spend and lifted qualified B2B bookings by 200% in 45 days across Meta, TikTok, and WhatsApp.",
      figures: [
        { val: "-85%", desc: "CPC in 2 months (£5K/mo spend)" },
        { val: "+200%", desc: "Qualified B2B bookings in 45d" },
        { val: "+60.7%", desc: "Organic Search Console clicks" }
      ],
      bullets: [
        "Reduced CPC by 85% in 2 months through structured creative A/B testing and ICP audience segmentation across Meta and TikTok (£5,000/month spend).",
        "Increased qualified B2B lead bookings by 200% in 45 days via ManyChat and WhatsApp automated nurturing.",
        "Built an n8n/Make VoC content pipeline from Reddit insights, lifting organic clicks by 60.7% (6% CTR, avg rank 9.3) and AI citations to 3K+."
      ]
    }
  },
  bistro: {
    all: {
      summary: "Advised 5+ UK SME and hospitality clients across London, Cambridge, Manchester, and Birmingham on £5,000/month ad spend, aggregator economics, and direct orders.",
      figures: [
        { val: "+40%", desc: "Aggregator net payouts (5+ clients)" },
        { val: "+110%", desc: "Direct website orders" },
        { val: "3.3x", desc: "Profit lift per direct order" }
      ],
      bullets: [
        "Built a custom Google Review Generator app (2024 to 2026) prompting customers to write detailed, keyword-rich reviews, lifting local ratings and driving AI search citations.",
        "Audited POS and delivery aggregator channels (Deliveroo, Uber Eats) across 5+ UK clients, overhauling targeting, pricing, and discounts to lift net payouts by 40% in 2 months.",
        "Managed £5,000/month in 3km-radius Meta/TikTok ads alongside 11-week seasonal forecasting and QR conversion mechanics, increasing direct orders by 110%+ (3.3x profit lift per order).",
        "Managed client relationships end-to-end from GTM audit through to performance reporting and budget allocation."
      ]
    },
    performance: {
      summary: "Managed £5,000/month in hyper-local 3km Meta and TikTok paid acquisition campaigns, lifting direct website orders by 110%+ and profit per order by 3.3x.",
      figures: [
        { val: "+110%", desc: "Direct website orders (£5K/mo spend)" },
        { val: "3.3x", desc: "Profit lift per direct order" },
        { val: "3km", desc: "Hyper-local Meta/TikTok radius" }
      ],
      bullets: [
        "Managed £5,000/month in 3km-radius Meta and TikTok paid acquisition campaigns paired with QR conversion mechanics to lift direct orders by 110%+.",
        "Built a custom Google Review Generator app (2024 to 2026) to lift local search rankings and drive AI search citations."
      ]
    },
    accounts: {
      summary: "Managed 5+ UK SME and hospitality client accounts end-to-end across London, Cambridge, Manchester, and Birmingham from GTM audit to reporting.",
      figures: [
        { val: "5+ clients", desc: "London, Cambridge, Manchester, Bham" },
        { val: "+40%", desc: "Client aggregator payouts" },
        { val: "E2E", desc: "Audit, strategy & reporting" }
      ],
      bullets: [
        "Owned 5+ UK SME client relationships end-to-end, from GTM audit and aggregator negotiations to weekly performance reporting and budget allocation.",
        "Audited Deliveroo and Uber Eats partner accounts, restructuring targeting and promotions to lift client net payouts by 40% in 2 months.",
        "Delivered 11-week seasonal demand forecasts and custom Review Generator tooling (2024 to 2026) to retain and grow multi-site SME accounts."
      ]
    },
    commercial: {
      summary: "Overhauled POS and delivery aggregator pricing, discount structures, and direct-channel unit economics across 5+ UK hospitality clients.",
      figures: [
        { val: "+40%", desc: "Aggregator net payouts" },
        { val: "3.3x", desc: "Profit lift per direct order" },
        { val: "11-wk", desc: "Seasonal P&L forecasting" }
      ],
      bullets: [
        "Audited POS and delivery aggregator P&L (Deliveroo, Uber Eats) for 5+ UK brands, overhauling pricing and discount structures to lift net payouts by 40% in 2 months.",
        "Shifted order mix toward owned web channels (+110% direct orders), delivering a 3.3x profit lift per direct order.",
        "Built 11-week seasonal forecasting models to guide client inventory, promotions, and budget allocation."
      ]
    }
  },
  unacademy: {
    all: {
      summary: "Led user acquisition, educator/influencer GTM launches, and lifecycle strategy for a $3.4B peak-valuation consumer subscription app serving 60M+ registered learners.",
      figures: [
        { val: "+212%", desc: "Revenue growth in 4 months" },
        { val: "25x", desc: "ROAS on Google Ads & Meta" },
        { val: "750K+", desc: "Leads in 2 months" }
      ],
      bullets: [
        "Achieved 212% revenue growth in 4 months via cross-channel app acquisition campaigns and loyalty programmes.",
        "Generated 750,000+ leads and £96K+ revenue within 2 months through timed paid media campaigns.",
        "Optimised Google Ads and Meta spend to deliver 25x ROAS, tracking downloads, engagement, and CPA in real time.",
        "Collaborated with educators and category influencers on joint GTM campaigns and product launches (e.g. Kreatryx GATE, 50K views in 48 hours).",
        "Analysed AppsFlyer attribution, SQL funnel/cohort data, and Voice of Customer insights to shape C-level acquisition strategy and cut CPC by 75%."
      ]
    },
    performance: {
      summary: "Delivered 25x ROAS across Google Ads and Meta, generating 750K+ leads and cutting CPC by 75% via continuous A/B testing and AppsFlyer attribution.",
      figures: [
        { val: "25x", desc: "ROAS (Google Ads & Meta)" },
        { val: "750K+", desc: "Leads generated in 2 months" },
        { val: "-75%", desc: "CPC reduction via A/B tests" }
      ],
      bullets: [
        "Optimised paid media spend across Google Ads and Meta to deliver 25x ROAS, tracking downloads, engagement, and CPA in real time.",
        "Generated 750,000+ leads and £96K+ revenue within 2 months through timed app user acquisition campaigns.",
        "Improved CPC efficiency by 75% via continuous A/B testing of ad creative, audience targeting, and landing pages.",
        "Analysed AppsFlyer attribution and SQL funnel/cohort data to reallocate budgets toward highest-converting user segments."
      ]
    },
    accounts: {
      summary: "Partnered with educators and category influencers on joint GTM campaigns and product launches across a 10,000+ educator ecosystem.",
      figures: [
        { val: "10,000+", desc: "Educator ecosystem" },
        { val: "50K", desc: "Kreatryx GATE views in 48h" },
        { val: "C-level", desc: "Acquisition strategy reporting" }
      ],
      bullets: [
        "Collaborated with educators and category influencers on joint GTM campaigns and product launches (e.g. Kreatryx GATE, reaching 50K views in 48 hours).",
        "Aligned educator-led content calendars with lifecycle campaigns to accelerate learner progression through the subscription funnel.",
        "Produced C-level insights from Voice of Customer and SQL cohort analysis to guide category and partner priorities."
      ]
    },
    commercial: {
      summary: "Delivered 212% category revenue growth in 4 months for a $3.4B consumer subscription platform through funnel optimisation and loyalty programmes.",
      figures: [
        { val: "+212%", desc: "Category revenue in 4 months" },
        { val: "£96K+", desc: "Campaign revenue in 2 months" },
        { val: "60M+", desc: "Registered learner base" }
      ],
      bullets: [
        "Achieved 212% revenue growth in 4 months by aligning paid acquisition with loyalty schemes and subscription funnel optimisation.",
        "Generated £96K+ revenue within 2 months through commercially timed seasonal campaigns.",
        "Used SQL cohort and VoC insights to identify high-LTV user segments and brief C-level commercial strategy."
      ]
    }
  },
  swiggy: {
    all: {
      summary: "Owned commercial growth and £1.7M+ annual paid media for Swiggy’s strategic enterprise accounts, personally managing 2,000+ merchant partners across 10 key cities.",
      figures: [
        { val: "£35M+", desc: "Annual partner portfolio" },
        { val: "+25%", desc: "Revenue growth" },
        { val: "+7%", desc: "Market share via C-level JBPs" }
      ],
      bullets: [
        "Managed a £3M/month (£35M+ annual) partner revenue portfolio and £1.7M+ in annual ad spend across 10 key cities.",
        "Drove 25% revenue growth through full-funnel campaign strategy, audience targeting, and multi-channel promotions across acquisition and retention.",
        "Delivered 7% market share growth through Joint Business Planning (JBP) with C-level stakeholders and weekly funnel reporting.",
        "Reallocated paid media budgets continuously based on conversion, engagement, and cost-per-acquisition signals.",
        "Briefed product and data teams on audience behaviour insights so paid and organic strategies stayed aligned."
      ]
    },
    performance: {
      summary: "Managed £1.7M+ in annual partner paid media across 10 cities, continuously reallocating budgets on CPA, conversion, and engagement signals.",
      figures: [
        { val: "£1.7M+", desc: "Annual ad spend managed" },
        { val: "10 cities", desc: "Multi-market paid execution" },
        { val: "+25%", desc: "Full-funnel revenue growth" }
      ],
      bullets: [
        "Managed £1.7M+ in annual paid media budgets with continuous performance tracking across acquisition and retention stages.",
        "Reallocated spend weekly based on conversion, engagement, and cost-per-acquisition signals across 10 key cities.",
        "Briefed product and data teams on audience behaviour insights to keep paid and organic acquisition aligned."
      ]
    },
    accounts: {
      summary: "Steered a £35M+ annual strategic enterprise account portfolio across 2,000+ merchant partners, leading C-level Joint Business Planning (Hall of Fame x2).",
      figures: [
        { val: "£35M+", desc: "Annual partner portfolio" },
        { val: "2,000+", desc: "Merchant partners" },
        { val: "Hall of Fame", desc: "Awarded x2 at Swiggy" }
      ],
      bullets: [
        "Owned strategic enterprise account relationships across 2,000+ merchant partners and 10 key cities (£3M/month revenue book).",
        "Delivered 7% market share growth through Joint Business Planning (JBP) with C-suite stakeholders and weekly executive reporting.",
        "Built long-term C-suite brand partnerships, loyalty initiatives, and lifecycle programmes recognised with Hall of Fame (x2)."
      ]
    },
    commercial: {
      summary: "Drove +25% partner revenue growth and +7% market share on a £35M+ annual commercial portfolio through JBP and category promotions.",
      figures: [
        { val: "£35M+", desc: "Annual commercial portfolio" },
        { val: "+25%", desc: "Partner revenue growth" },
        { val: "+7%", desc: "Market share gain" }
      ],
      bullets: [
        "Owned commercial P&L growth for a £3M/month (£35M+ annual) strategic partner portfolio across 10 key cities.",
        "Drove 25% revenue growth and 7% market share gain via C-level JBPs, multi-channel promotions, and retention initiatives.",
        "Optimised commercial budget allocation across paid media and loyalty incentives to maximise partner ROI."
      ]
    }
  }
};

const filterButtons = document.querySelectorAll(".filter-btn");
const experienceList = document.getElementById("experience-list");
const experienceEntries = Array.from(document.querySelectorAll("#experience-list .case-entry"));

function getRank(entry, filter) {
  const key = `rank${filter.charAt(0).toUpperCase()}${filter.slice(1)}`;
  const raw = entry.dataset[key];
  return raw ? parseInt(raw, 10) : 999;
}

function applyRoleLens(entry, filter) {
  const roleId = entry.dataset.roleId;
  const lens = ROLE_LENSES[roleId]?.[filter] || ROLE_LENSES[roleId]?.all;
  if (!lens) return;

  const summaryEl = entry.querySelector('[data-lens-part="summary"]');
  const figuresEl = entry.querySelector('[data-lens-part="figures"]');
  const bulletsEl = entry.querySelector('[data-lens-part="bullets"]');

  if (summaryEl) summaryEl.textContent = lens.summary;
  if (figuresEl) {
    figuresEl.innerHTML = lens.figures
      .map((f) => `<div class="figure"><span class="figure-val">${f.val}</span><span class="figure-desc">${f.desc}</span></div>`)
      .join("");
  }
  if (bulletsEl) {
    bulletsEl.innerHTML = lens.bullets.map((b) => `<li>${b}</li>`).join("");
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const sorted = [...experienceEntries].sort((a, b) => getRank(a, filter) - getRank(b, filter));
    sorted.forEach((entry) => {
      const tags = entry.dataset.tags.split(" ");
      const visible = filter === "all" || tags.includes(filter);
      entry.hidden = !visible;
      if (visible) {
        applyRoleLens(entry, filter);
      }
      experienceList.appendChild(entry);
    });
  });
});

// One-Click Copy Email
function attachCopyEmail(buttonId) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  const originalText = btn.textContent.trim();

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = originalText;
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

attachCopyEmail("copy-email-btn");
attachCopyEmail("copy-email-footer");

// Scroll-spy for left spine navigation
const navLinks = document.querySelectorAll(".spine-link");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// Workflow Image Lightbox Popup
const openLightboxBtn = document.getElementById("open-workflow-lightbox");
const lightbox = document.getElementById("image-lightbox");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxStage = document.getElementById("lightbox-stage");
let lastLightboxFocus = null;

function openLightbox() {
  if (!lightbox || !lightboxStage) return;
  const svg = openLightboxBtn?.querySelector("svg");
  if (svg) {
    lightboxStage.innerHTML = "";
    const clone = svg.cloneNode(true);
    clone.removeAttribute("class");
    lightboxStage.appendChild(clone);
  }
  lastLightboxFocus = document.activeElement;
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  lastLightboxFocus?.focus();
}

openLightboxBtn?.addEventListener("click", openLightbox);
lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
});
