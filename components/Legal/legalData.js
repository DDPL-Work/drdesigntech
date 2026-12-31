import Link from 'next/link';

const CO = 'DR. DESIGN PVT. LTD.';
const SITE = 'https://drdesigntech.com';
const MAIL = 'contact@drdesigntech.com';
const PH = '+91 7217052558';
const ADDR =
  'Near Survey Chowk, 11, East Canal Road, Above Arora Medical Store, Dehradun – 248001, Uttarakhand, India';
const CIN = 'U45202UR2020PTC011284';
const GST = '05AAHCD8950G1ZJ';
export const LEGAL_UPDATED = '31 December 2026';

export const PRIVACY_PAGE = {
  route: '/privacy-policy',
  crumb: 'Privacy Policy',
  eyebrow: 'Legal',
  titleStart: 'Privacy',
  titleHl: 'Policy',
  lead: `How ${CO} collects, uses and protects your personal data when you use drdesigntech.com and our services.`,
  other: {
    href: '/terms-and-conditions',
    crumb: 'Terms & Conditions',
  },
  sections: [
    {
      id: 'who',
      title: 'Who we are',
      content: (
        <>
          <p>
            This website is operated by <b>{CO}</b> (“Dr. Design”, “we”, “us”), a company
            incorporated in India (CIN {CIN}, GSTIN {GST}), with its registered office at {ADDR}{' '}
            and an office in Delhi.
          </p>
          <p>
            For the personal data described here we act as the <b>Data Fiduciary</b> under
            India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”), and follow the
            Information Technology Act, 2000 and the rules made under it.
          </p>
        </>
      ),
    },
    {
      id: 'collect',
      title: 'Data we collect',
      content: (
        <>
          <p>
            <b>Information you give us</b> through our contact, enquiry, callback, booking,
            proposal, growth-plan, checklist and referral forms, by WhatsApp, phone or email:
          </p>
          <ul>
            <li>Name, phone / WhatsApp number, email address, company or website</li>
            <li>
              Details about your project: services selected, options, budget range, messages and
              files you share
            </li>
            <li>
              Call booking times, referral codes and your answers to our service-finder questions
            </li>
          </ul>
          <p>
            <b>Unfinished forms.</b> If you type your name and phone number into one of our forms
            and leave without submitting, we may save those details so our team can follow up once.
            You can ask us to delete them at any time.
          </p>
          <p>
            <b>Information collected automatically:</b> pages viewed, the page you came from,
            campaign tags (UTM), approximate device and browser type, screen size, time spent and
            the buttons you click. We do not collect payment card details on this website.
          </p>
        </>
      ),
    },
    {
      id: 'use',
      title: 'How we use your data',
      content: (
        <>
          <ul>
            <li>
              To reply to your enquiry, call you back, hold a booked call and prepare quotations or
              proposals
            </li>
            <li>To deliver, support and invoice the services you engage us for</li>
            <li>
              To send a limited number of follow-up messages about your enquiry (you can stop them
              at any time)
            </li>
            <li>To credit referrals made through our referral programme</li>
            <li>
              To understand how the website is used and improve our pages, services and marketing
            </li>
            <li>
              To keep the website secure, prevent spam and fraud, and meet legal, tax and
              accounting obligations
            </li>
          </ul>
          <p>
            We process your data on the basis of your <b>consent</b> (given when you submit a form
            or contact us) and for the legitimate uses permitted by law, such as performing a
            contract you request or complying with legal duties.
          </p>
        </>
      ),
    },
    {
      id: 'share',
      title: 'Who we share it with',
      content: (
        <>
          <p>
            We <b>do not sell</b> your personal data. We share it only with service providers who
            help us run our business, under confidentiality obligations, and only as much as each
            needs:
          </p>
          <ul>
            <li>
              <b>Form and email delivery</b> (e.g. Resend, Google Workspace / Gmail)
            </li>
            <li>
              <b>Our internal CRM and scheduling</b> (Google Sheets, Google Calendar and Google
              Drive)
            </li>
            <li>
              <b>Team notifications</b> (Telegram) and <b>messaging</b> (WhatsApp / Meta)
            </li>
            <li>
              <b>Analytics and advertising</b> (Google Analytics, Google Ads and Meta Pixel, where
              enabled)
            </li>
            <li>
              Our hosting provider, and professional advisers such as accountants or lawyers
            </li>
          </ul>
          <p>
            We may also disclose data where required by law, a court or a government authority. Some
            providers store data on servers outside India; where they do, we use reputable providers
            that protect it with appropriate safeguards.
          </p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies & browser storage',
      content: (
        <>
          <p>
            We use cookies and your browser’s local storage to remember the details you have typed
            (so you don’t have to re-enter them), your saved proposals and bookings, your referral
            code and basic visit information. Analytics and advertising tools such as Google
            Analytics and Meta Pixel may set their own cookies when enabled.
          </p>
          <p>
            You can clear or block cookies and site data in your browser settings at any time. Some
            features, such as saved proposals, may then not work.
          </p>
        </>
      ),
    },
    {
      id: 'keep',
      title: 'How long we keep it',
      content: (
        <>
          <ul>
            <li>
              Enquiries and leads that do not become projects: up to <b>24 months</b> from our last
              contact
            </li>
            <li>
              Client, project, quotation and invoice records: as long as required by tax and
              company law (generally <b>8 years</b>)
            </li>
            <li>
              Unfinished-form details: up to <b>6 months</b>
            </li>
            <li>Analytics data: according to the retention settings of the analytics tool</li>
          </ul>
          <p>When data is no longer needed, we delete or anonymise it.</p>
        </>
      ),
    },
    {
      id: 'rights',
      title: 'Your rights',
      content: (
        <>
          <p>Under the DPDP Act and applicable law you can:</p>
          <ul>
            <li>
              <b>Access</b> a summary of the personal data we hold about you and how we use it
            </li>
            <li>
              <b>Correct, complete or update</b> inaccurate or outdated data
            </li>
            <li>
              <b>Erase</b> data that is no longer needed
            </li>
            <li>
              <b>Withdraw consent</b> at any time — this does not affect processing already done
            </li>
            <li>
              <b>Opt out</b> of follow-up and marketing messages (reply “STOP” on WhatsApp or
              “unsubscribe” by email)
            </li>
            <li>
              <b>Nominate</b> another person to exercise your rights in case of death or incapacity
            </li>
            <li>
              <b>Raise a grievance</b> with us, and if unresolved, with the Data Protection Board
              of India
            </li>
          </ul>
          <p>
            To use any of these rights, email <a href={`mailto:${MAIL}`}>{MAIL}</a> with the
            subject “Privacy request”. We may ask you to verify your identity.
          </p>
        </>
      ),
    },
    {
      id: 'security',
      title: 'How we protect it',
      content: (
        <p>
          We use HTTPS encryption, access controls limited to staff who need the data, secure cloud
          providers, strong passwords and two-step verification on our business accounts. No method
          of transmission or storage is completely secure, but we work to protect your data and
          will notify you and the authorities of a personal data breach as the law requires.
        </p>
      ),
    },
    {
      id: 'children',
      title: 'Children',
      content: (
        <p>
          Our website and services are meant for businesses and adults. We do not knowingly collect
          personal data of anyone under 18. If you believe a child has shared data with us, contact
          us and we will delete it.
        </p>
      ),
    },
    {
      id: 'links',
      title: 'Other websites',
      content: (
        <p>
          Our pages link to other sites such as WhatsApp, LinkedIn, Instagram, Google and our
          client portal (clients.drdesigntech.com). Their own privacy policies apply when you use
          them.
        </p>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      content: (
        <p>
          We may update this policy from time to time. The “Last updated” date at the top shows the
          latest version. Significant changes will be highlighted on this page.
        </p>
      ),
    },
    {
      id: 'grievance',
      title: 'Contact & Grievance Officer',
      content: (
        <>
          <p>
            For any question, request or complaint about your personal data, contact our Grievance
            Officer:
          </p>
          <div className="dda-lg-card">
            <b>Grievance Officer — {CO}</b>
            <span>{ADDR}</span>
            <span>
              Email: <a href={`mailto:${MAIL}`}>{MAIL}</a> · Phone / WhatsApp:{' '}
              <a href="tel:+917217052558">{PH}</a>
            </span>
            <span>Monday – Saturday, 10 AM – 6 PM IST</span>
          </div>
          <p>
            We acknowledge grievances within <b>48 hours</b> and aim to resolve them within{' '}
            <b>30 days</b>.
          </p>
        </>
      ),
    },
  ],
  footerCrossText: (
    <>
      Read it together with our <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
    </>
  ),
};

export const TERMS_PAGE = {
  route: '/terms-and-conditions',
  crumb: 'Terms & Conditions',
  eyebrow: 'Legal',
  titleStart: 'Terms &',
  titleHl: 'Conditions',
  lead: `The terms that apply when you use drdesigntech.com and when you work with ${CO}`,
  other: {
    href: '/privacy-policy',
    crumb: 'Privacy Policy',
  },
  sections: [
    {
      id: 'accept',
      title: 'About these terms',
      content: (
        <>
          <p>
            These Terms and Conditions (“Terms”) apply to your use of{' '}
            <b>{SITE.replace('https://', '')}</b> and to the services provided by <b>{CO}</b> (CIN{' '}
            {CIN}, GSTIN {GST}), {ADDR}. By using the website or engaging our services you agree
            to these Terms.
          </p>
          <p>
            If you sign a separate quotation, proposal, agreement or statement of work with us,{' '}
            <b>that document prevails</b> over these Terms where they differ.
          </p>
        </>
      ),
    },
    {
      id: 'services',
      title: 'Our services',
      content: (
        <p>
          We provide website and e-commerce development, mobile apps, CRM, ERP and AI automation,
          chatbots, SEO, performance marketing (Google and Meta ads), social media, graphic design
          and geospatial / GIS solutions. The exact scope, deliverables and timeline for your
          project are those written in your approved quotation or agreement.
        </p>
      ),
    },
    {
      id: 'quotes',
      title: 'Proposals, estimates & quotations',
      content: (
        <p>
          Proposals, growth plans, estimates, calculators and recommendations on this website are{' '}
          <b>for guidance only</b> and are not binding offers. A project starts only after you
          approve a written quotation and the agreed advance payment is received. Quotations are
          valid for <b>15 days</b> unless stated otherwise.
        </p>
      ),
    },
    {
      id: 'payment',
      title: 'Fees & payment',
      content: (
        <ul>
          <li>
            Fees, milestones and payment terms are as stated in your quotation.{' '}
            <b>GST is charged extra</b> as applicable.
          </li>
          <li>
            Work begins after the advance payment; later milestones are invoiced as they are
            reached.
          </li>
          <li>
            Invoices are payable within <b>7 days</b> unless agreed otherwise. We may pause work on
            overdue accounts.
          </li>
          <li>
            <b>Third-party costs</b> — domain names, hosting, paid themes or plugins, app-store
            accounts, API and SMS/WhatsApp charges, and <b>advertising spend</b> — are paid by the
            client unless the quotation says otherwise.
          </li>
          <li>
            Advance payments are non-refundable once work has started; fees for work already
            delivered are not refundable.
          </li>
        </ul>
      ),
    },
    {
      id: 'client',
      title: 'Your responsibilities',
      content: (
        <ul>
          <li>
            Provide content, logos, images, product details, access and feedback on time. Delays
            in these may move the delivery timeline.
          </li>
          <li>
            Make sure the material you give us is yours or licensed to you, and is lawful.
          </li>
          <li>
            Review and approve each stage; changes outside the agreed scope are quoted separately.
          </li>
          <li>Keep your account passwords and admin access secure once handed over.</li>
        </ul>
      ),
    },
    {
      id: 'ip',
      title: 'Ownership & intellectual property',
      content: (
        <>
          <p>
            On <b>full payment</b>, ownership of the final deliverables made specifically for you
            (designs, website or app code, content we write for you) passes to you, except
            third-party components (themes, plugins, libraries, stock media, fonts), which remain
            under their own licences. Until full payment, all deliverables remain our property.
          </p>
          <p>
            We keep ownership of our own pre-existing tools, templates and know-how, and may show
            the work in our portfolio and case studies unless you ask us in writing to keep it
            confidential.
          </p>
        </>
      ),
    },
    {
      id: 'results',
      title: 'Marketing & SEO results',
      content: (
        <p>
          We work to best industry practice, but search rankings, traffic, leads, sales and return
          on ad spend depend on factors outside our control — such as search engine and platform
          algorithms, competition, budget, your offer and website.{' '}
          <b>We do not guarantee specific results.</b> Case studies and figures on this website
          describe past client results and are not a promise of future performance. Ad platforms’
          own policies and decisions (for example, ad rejections or account suspensions) are outside
          our control.
        </p>
      ),
    },
    {
      id: 'support',
      title: 'Support & maintenance',
      content: (
        <p>
          Support is available <b>Monday to Saturday, 10 AM – 6 PM IST</b>, excluding public
          holidays. Free support periods, maintenance plans, response times and what they cover are
          as stated in your quotation or maintenance agreement. Fixes for problems caused by
          changes made by you or third parties, or new features, are chargeable.
        </p>
      ),
    },
    {
      id: 'confid',
      title: 'Confidentiality',
      content: (
        <p>
          Both parties will keep confidential any non-public business information received from the
          other and use it only for the project. On request we can sign a separate non-disclosure
          agreement.
        </p>
      ),
    },
    {
      id: 'referral',
      title: 'Referral programme',
      content: (
        <p>
          Referral codes are personal. A referral counts only when the referred business is new to
          us, uses your code or link, and becomes a paid project. Rewards, if any, are confirmed by
          our team and paid at our discretion; we may change or end the programme at any time.
        </p>
      ),
    },
    {
      id: 'site',
      title: 'Using this website',
      content: (
        <ul>
          <li>
            All content on this website — text, design, graphics, logos and code — belongs to {CO}{' '}
            or its licensors. Do not copy, reproduce or republish it without written permission.
          </li>
          <li>
            Do not misuse the website: no spam, false enquiries, scraping, hacking or attempts to
            disrupt it.
          </li>
          <li>
            We try to keep information accurate and up to date but do not warrant that the website
            is error-free or always available.
          </li>
          <li>
            Links to third-party websites are for convenience; we are not responsible for their
            content.
          </li>
        </ul>
      ),
    },
    {
      id: 'liability',
      title: 'Limitation of liability',
      content: (
        <p>
          To the extent permitted by law, we are not liable for indirect or consequential losses
          such as loss of profit, revenue, data or business opportunity. Our total liability for
          any claim relating to a project is limited to the fees you paid us for that project in
          the <b>three months</b> before the claim.
        </p>
      ),
    },
    {
      id: 'term',
      title: 'Ending a project',
      content: (
        <p>
          Either party may end a project with written notice if the other seriously breaches these
          Terms or the agreement and does not fix it within 15 days. You pay for all work
          completed up to the end date; on payment we hand over the deliverables completed so far.
        </p>
      ),
    },
    {
      id: 'law',
      title: 'Governing law & disputes',
      content: (
        <p>
          These Terms are governed by the laws of India. We will first try to resolve any dispute
          amicably by discussion. Failing that, the courts at <b>Dehradun, Uttarakhand</b> will
          have exclusive jurisdiction.
        </p>
      ),
    },
    {
      id: 'changes',
      title: 'Changes & contact',
      content: (
        <>
          <p>
            We may update these Terms from time to time; the “Last updated” date shows the current
            version. For questions, contact us:
          </p>
          <div className="dda-lg-card">
            <b>{CO}</b>
            <span>{ADDR}</span>
            <span>
              Email: <a href={`mailto:${MAIL}`}>{MAIL}</a> · Phone / WhatsApp:{' '}
              <a href="tel:+917217052558">{PH}</a>
            </span>
          </div>
        </>
      ),
    },
  ],
  footerCrossText: (
    <>
      Read it together with our <Link href="/privacy-policy">Privacy Policy</Link>.
    </>
  ),
};
