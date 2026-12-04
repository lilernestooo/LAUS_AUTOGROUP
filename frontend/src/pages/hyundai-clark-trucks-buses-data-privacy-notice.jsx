import { useEffect, useState } from 'react'

/* Hyundai Clark (Trucks and Buses) – Data Privacy Notice (Aerotropolis Automotive Resource Corporation)
   Stand-alone page: everything for this notice lives in this file. */

const COMPANY = 'AEROTROPOLIS AUTOMOTIVE RESOURCE CORPORATION'
const COMPANY_SHORT = 'Aerotropolis Automotive Resource Corporation'
const DPO = {
  address: ['LGC Automotive Services Bldg., M. A. Roxas Highway, Clark Freeport Zone 2009'],
  email: 'dpo.aarc@lausgroup.com.ph',
}

/* ---------- CONTENT ---------- */
const principles = [
  'We will ensure the security and confidentiality of any personal data you share with us;',
  'We will limit the collection and use of personal data to a minimum;',
  'We will only authorize employees, who are knowledgeable in the handling of customer data, to have access thereto;',
  'We will not disclose personal data to any external organization unless we have previously informed you in disclosures or agreements, have been expressly authorized by you, or are required by law. For purposes of credit reporting, sales verification and other related and legitimate purposes, we will exchange information about you with reputable reference sources.',
]

/* block types: p = paragraph, ul = bullet list, note = callout, rights = numbered cards, contact = DPO box */
const sections = [
  {
    id: 'what-we-collect',
    title: 'What We May Collect From You',
    blocks: [
      {
        type: 'ul',
        items: [
          'Basic personal information including your full name, date of birth, gender and marital status as well as supporting documents such as government ID details;',
          'Your contact details including your residential and business addresses, mobile and telephone numbers, e-mail address as well as supporting documents such as utility records;',
          'Specimen signatures;',
          'Images via closed-circuit television cameras (CCTVs) and other similar recording devices which may be observed when visiting our dealerships, business units and/or using our other facilities;',
          'Voice recordings of our conversations with you, where applicable;',
          'Financial information (such as income, expenses, balances, investments, tax, insurance, financial and transaction history, etc.); and,',
          'Business interests, assets and credit information.',
        ],
      },
      {
        type: 'p',
        text: 'References, as necessary, to verify or augment the above personal data, may be made with third parties including government regulators, supervisory bodies, tax authorities or courts of competent jurisdiction and, in the process, gain additional information about you.',
      },
    ],
  },
  {
    id: 'how-we-collect',
    title: 'How We Collect Your Personal Data',
    blocks: [
      {
        type: 'ul',
        items: [
          `When you submit any form, including but not limited to application forms or other documents relating to any of our products and services which you avail at or through ${COMPANY};`,
          'When you enter into any agreement or provide other documentation or information with regard to your transactions with us, or when you avail of our products and services;',
          'When you interact with our personnel, including business managers, sales heads and their assistants, and all other authorized personnel via telephone calls (which may be recorded), letters, fax, face-to-face meetings and e-mails;',
          'When your images are captured by us via CCTVs or other equipment or devices while you are within our premises;',
          'When you use some of our products and services provided through online and other technology platforms, such as websites and apps;',
          'When you request that we contact you, or include you in an e-mail or other mailing list; or when you respond to our request for additional personal data, promotional campaigns and other marketing activities;',
          'When you are contacted by, and respond to our marketing representatives, agents and other service providers;',
          'When we seek information about you and receive your personal data from third parties in connection with your relationship and transactions with us, for example, from referrers, business partners, public agencies or the relevant authorities;',
          'When in connection with any investigation, litigation, or inquiry which may relate to you or any connected person; and,',
          'When you submit your personal data to us for any other reason.',
        ],
      },
    ],
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Personal Data',
    blocks: [
      {
        type: 'ul',
        items: [
          'To identify you;',
          'To process your applications and transactions;',
          'To document and record your information for sales transaction and available third party financing, if applicable;',
          'To facilitate warranty registration, processing and payment of claims as determined in accordance with existing company procedures;',
          'To bill and collect your payments;',
          'To facilitate release and delivery of your vehicles, parts and accessories, contracts and policies and other deliverables;',
          'To allow the availment and processing of your after-sales concerns and claims services;',
          'To determine your financial capacity;',
          'To continuously engage you in connection with our new products and offerings as well as events and services;',
          'To conduct studies and researches for the purpose of reviewing, developing and improving our products and services;',
          'To perform profile analysis, behavioral modeling and analytics to understand the market’s needs, preferences and trends for the improvements and recommendations of suitable products and services;',
          'To establish certain protective safeguards against the improper use or abuse of our products and services, including fraud prevention;',
          'To be used for referral to LGC’s affiliates and subsidiaries;',
          `To be employed in report generation, consolidation and business review of ${COMPANY};`,
          'To be submitted as part of reports to, and as required by, the government and/or any regulating bodies;',
          'To receive, address and verify your inquiries, complaints, or feedback for appropriate action;',
          'To perform other activities using your personal data for any other legitimate purpose as permitted by law and/or with your express consent.',
        ],
      },
    ],
  },
  {
    id: 'how-we-share',
    title: 'How We May Share Your Personal Data',
    blocks: [
      { type: 'p', text: 'We will not share your personal information with third parties unless:' },
      { type: 'ul', items: ['necessary for the above-mentioned purposes; and,', 'you give your express consent thereto.'] },
      { type: 'p', text: 'Such third parties include, but are not limited to:' },
      {
        type: 'ul',
        items: [
          'LGC’s business units, subsidiaries, affiliates;',
          'Principals;',
          'Third party suppliers and service providers; and,',
          'Government authorities, regulating bodies and/or courts of competent jurisdiction.',
        ],
      },
      { type: 'p', text: 'We engage third parties for the following reasons:' },
      {
        type: 'ul',
        items: [
          'To offer you additional products and services that we believe you might find interesting;',
          'To support us in delivering our services. This may involve anonymous or aggregated information to help improve our products, services, and content;',
          'To validate, consolidate or update your information records and/or credit history;',
          'To send reminders, announcements, promotions, offers, invitations and other notifications;',
          'To enrol you in, and/or renew your enlistment in our loyalty and similar client-oriented programs;',
          'To aid us in the conduct and performance of our business operations;',
          'To assist us in research or to design other related products or services;',
          'To promote promotional and/or marketing activities;',
          `To comply with a legal obligation to which ${COMPANY}, is subject;`,
          'To enable us to fulfill our contractual obligations with the said third party;',
          'To enforce our terms of use including, among others, our rights as creditor to those availing of our loan or credit products, or such other applicable policies with respect to the products and services that we provide;',
          'To address fraud, security or technical issues, and respond to an emergency or otherwise protect your rights, property or security or that of said third parties; and,',
          'To carry out all other legitimate and related purposes set out above.',
        ],
      },
      {
        type: 'p',
        text: 'We may process, store and/or transfer your personal data outside the Philippines. In doing so, we will comply with the Data Privacy Act of 2012 and its Implementing Rules and Regulations, and other related issuances of the NPC.',
      },
      {
        type: 'note',
        text: 'We wish to assure you that we do not, and will not, sell personal data to any third parties. All our engagements with third parties shall be fully compliant with our obligation of confidentiality imposed on us under the applicable agreements and/or terms and conditions or any applicable laws that govern our relationship with you.',
      },
    ],
  },
  {
    id: 'how-we-protect',
    title: 'How We Protect Your Personal Data',
    blocks: [
      {
        type: 'p',
        text: 'Your privacy and security are important to us. We recognize the value of your personal data. Thus, we strictly enforce physical, occupational and security safeguards to maintain the confidentiality, integrity and availability of your personal information against loss, misuse, wrongful modification, unauthorized or accidental access or disclosure, illicit alteration or destruction. These safeguards include, but are not limited to the following:',
      },
      {
        type: 'ul',
        items: [
          'Your personal data are kept and maintained by using a secured server behind a firewall, deploying encryption on computing devices and establishing physical security controls;',
          'Access to your personal data is restricted only to qualified and authorized personnel who hold your personal data with strict confidentiality;',
          'Our employees are well-trained to properly handle your personal data; and,',
          'Our third parties are required to protect your personal data conforming with our own security standards.',
        ],
      },
    ],
  },
  {
    id: 'retention',
    title: 'How We Retain and Dispose Your Personal Data',
    blocks: [
      { type: 'p', text: 'We keep and retain your personal data on our databases and physical storage facilities.' },
      {
        type: 'p',
        text: 'We retain personal data only according to our operational needs and in compliance with legal and regulatory purposes. We shall retain your personal data for a period of ten (10) years from the date your information was first processed and collected, unless otherwise still necessary:',
      },
      {
        type: 'ul',
        items: ['To continue legitimate business purposes;', 'To establish, exercise or defend legal claims; or,', 'As provided by law.'],
      },
      {
        type: 'p',
        text: 'Such retention shall be without prejudice to the exercise of your rights as data subject as protected under the Data Privacy Act of 2012.',
      },
    ],
  },
  {
    id: 'your-rights',
    title: 'What Your Rights Are',
    blocks: [
      {
        type: 'p',
        text: 'Please ensure that the personal data you submit to us are complete, correct and accurate. Failure on your part to do so may result in our inability to provide you with products and services you have requested. Kindly inform us immediately of any change of facts or circumstances which may render any personal data previously provided incomplete, incorrect or inaccurate, and provide any information or documentation we may reasonably require for the purposes of verifying the accuracy of the updated personal data.',
      },
      { type: 'p', text: 'Under the Data Privacy Act of 2012, you have the following rights:' },
      {
        type: 'rights',
        items: [
          'Right to be informed',
          'Right to object',
          'Right to access',
          'Right to rectify or correct erroneous data',
          'Right to erase or block',
          'Right to secure data portability',
          'Right to be indemnified for damages',
          'Right to file a complaint',
        ],
      },
      { type: 'p', text: 'In connection therewith, you may opt to tell us:' },
      {
        type: 'ul',
        items: [
          'Not to send you marketing materials via e-mail, SMS or to your registered address;',
          'To opt you out of our customer or marketing list;',
          'Not to share your information with our affiliates or other companies that we have business with, provided that such information is not critical or required by applicable laws, contractual obligations and company regulations to maintain the products and services that you have availed with us;',
          'To provide you with information that we currently have about you, subject to restrictions applied to us and certain laws and regulations;',
          'To update your information;',
          'About your other concerns relating to how we collect, use, share, protect or dispose your personal data; and,',
          'To have your information deleted in our system, subject to restrictions imposed by law on erasure of your personal data.',
        ],
      },
      { type: 'p', text: 'Your rights, however, shall be subject to applicable internal policies, relevant laws and regulations.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes or Modifications to This Notice',
    blocks: [
      {
        type: 'p',
        text: 'We reserve the right to change, modify, revise or update this Notice from time to time to ensure that it is consistent with industry trends, relevant laws and regulations applicable to us. These changes will be posted in our premises, as well as in our website and other social networking platforms for your information and guidance.',
      },
    ],
  },
  { id: 'contact-dpo', title: 'How You May Contact Us', blocks: [{ type: 'contact' }] },
]

/* ---------- SMALL PIECES ---------- */
function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-neutral-700">
          <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-lag-red" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

function Block({ b }) {
  if (b.type === 'p') return <p className="text-[15px] leading-relaxed text-neutral-700">{b.text}</p>
  if (b.type === 'ul') return <Bullets items={b.items} />
  if (b.type === 'note')
    return (
      <p className="border-l-4 border-lag-red bg-neutral-100 p-4 text-[15px] leading-relaxed font-medium text-neutral-800">
        {b.text}
      </p>
    )
  if (b.type === 'rights')
    return (
      <ul className="grid gap-2 sm:grid-cols-2">
        {b.items.map((t, i) => (
          <li key={t} className="flex items-center gap-3 border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800">
            <span className="grid h-6 w-6 shrink-0 place-items-center bg-lag-dark text-[11px] text-white">{i + 1}</span>
            {t}
          </li>
        ))}
      </ul>
    )
  if (b.type === 'contact')
    return (
      <div className="bg-lag-dark p-6 text-white">
        <p className="mb-4 text-sm leading-relaxed text-neutral-300">
          For any questions, comments, or queries, or if you want to report what you reasonably believe is a compromise to
          the security and privacy of your personal data, or you wish to exercise any of your rights mentioned in this
          Notice, you may reach our Data Protection Officer at:
        </p>
        <address className="not-italic">
          <p className="text-lg font-semibold">Data Protection Officer</p>
          <p className="mt-1 text-sm text-neutral-300">
            {DPO.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <a
            href={`mailto:${DPO.email}`}
            className="mt-4 inline-block border-b-2 border-lag-red pb-0.5 text-sm font-semibold tracking-wide transition-colors hover:text-lag-red"
          >
            {DPO.email}
          </a>
        </address>
      </div>
    )
  return null
}

/* ---------- PAGE ---------- */
export default function HyundaiClarkTrucksBusesDataPrivacyNotice() {
  const [active, setActive] = useState(sections[0].id)

  // highlight the table-of-contents entry for the section currently on screen
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
  }

  return (
    <main className="bg-neutral-50">
      {/* hero: black, centered, red eyebrow with lines on both sides */}
      <section className="bg-black px-6 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.3em] text-lag-red uppercase md:text-xs">
            <span aria-hidden className="h-px w-8 bg-lag-red" />
            Your Privacy Matters
            <span aria-hidden className="h-px w-8 bg-lag-red" />
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-wide uppercase md:text-4xl">Data Privacy Notice</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-400 md:text-[15px]">
            How {COMPANY_SHORT} collects, uses, and protects your personal data in accordance with the Data Privacy Act
            of 2012.
          </p>
        </div>
      </section>

      <div className="mx-auto grid w-[92%] max-w-[1180px] gap-10 py-10 lg:grid-cols-[260px_1fr] lg:py-14">
        {/* table of contents */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Privacy notice sections" className="border border-neutral-200 bg-white">
            <h2 className="bg-lag-darker px-4 py-3 text-xs font-semibold tracking-[0.2em] text-white uppercase">
              On this page
            </h2>
            <ol className="max-h-[260px] overflow-y-auto lg:max-h-[calc(100vh-14rem)]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <button
                    onClick={() => goTo(s.id)}
                    className={`flex w-full cursor-pointer items-start gap-3 border-b border-l-2 border-b-neutral-100 px-4 py-2.5 text-left text-[13px] leading-snug transition-all duration-200 hover:bg-neutral-100 ${
                      active === s.id
                        ? 'border-l-lag-red bg-neutral-100 font-semibold text-black'
                        : 'border-l-transparent text-neutral-600'
                    }`}
                  >
                    <span className="text-lag-red">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* content */}
        <article className="min-w-0">
          {/* intro */}
          <div className="mb-10 space-y-4 border-b border-neutral-200 pb-10">
            <p className="text-[15px] leading-relaxed text-neutral-700">
              We, at <strong>{COMPANY}</strong>, a member of the Laus Group of Companies (LGC), care about the privacy and
              security of your personal data.
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700">
              We aim to establish and implement fair information practices as part of our commitment and guarantee to
              product and service quality that go beyond your expectations. Thus, we warrant that our services are guided
              by the following principles:
            </p>
            <Bullets items={principles} />
            <p className="text-[15px] leading-relaxed text-neutral-700">
              This Data Privacy Notice (“Notice”) carefully and thoroughly explains: a) what and why personal data may be
              collected from you; b) why we process your personal data and who has access to the same; c) how we protect
              and safeguard the personal data that we collect, process, disclose and dispose; and, d) what privacy rights
              you have and how you can exercise them as mandated by Republic Act (RA) No. 10173, also known as The Data
              Privacy Act of 2012, its Implementing Rules and Regulations, and other related issuances from the National
              Privacy Commission (NPC).
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700">
              This Notice covers both our online and offline data collection activities, including those we collect and
              process through our various channels such as, but not limited to, websites, social networking sites,
              telephone conversations, consumer engagement services, points of sale and events, and other similar
              activities. This Notice likewise outlines and streamlines the general practice of Carworld, Inc. in relation
              to our processes and contents which are made available through the foregoing networks. It also includes the
              privacy practices for our customers and guests who apply for and obtain products and services from us.
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700">
              We collect personal data when you interact with our employees and authorized representatives through our
              various dealerships, business units, social media, electronic channels and other similar activities. By
              filling out and signing the log documents, customer sheets, registration and/or application forms, survey
              questionnaires, sales invoices and repair orders, you express your consent to the collection, processing,
              use and disclosure of your personal data.
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700">
              When accessing our websites, online applications, and social media pages and/or availing of our services from
              outside the Philippines, you acknowledge and agree that your personal information may be transferred to and
              processed in the Philippines, following legal and regulatory standards for data protection that may differ
              from your current or home jurisdiction.
            </p>
          </div>

          {/* numbered sections */}
          <div className="space-y-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="mb-5 flex items-center gap-4 text-xl font-bold tracking-wide text-black uppercase md:text-2xl">
                  <span className="grid h-10 w-10 shrink-0 place-items-center bg-lag-red text-base text-white">
                    {i + 1}
                  </span>
                  {s.title}
                </h2>
                <div className="space-y-4">
                  {s.blocks.map((b, j) => (
                    <Block key={j} b={b} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  )
}