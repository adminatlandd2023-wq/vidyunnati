import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

type LegalDocumentKey = 'terms' | 'acceptable-use' | 'disclaimer' | 'privacy';

interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: { label: string; text: string };
}

interface LegalPage {
  key: LegalDocumentKey;
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

const LAST_UPDATED = '1 January 2027';
const CONTACT_EMAIL = 'adminatlandd2023@gmail.com';

const LEGAL_PAGES: Record<LegalDocumentKey, LegalPage> = {
  terms: {
    key: 'terms',
    eyebrow: 'LEGAL / TERMS OF USE',
    title: 'Terms of Use',
    intro: 'These terms govern access to Vidyunnati, its courses and related learning resources. Please read them before using the platform.',
    sections: [
      { id: 'agreement', heading: '1. Agreement and scope', paragraphs: [
        'Vidyunnati is an online learning platform operated by [FULL HUF NAME AS SHOWN ON THE HUF PAN], a Hindu Undivided Family, acting through its Karta, [FULL LEGAL NAME OF KARTA] (referred to as “Vidyunnati”, “we”, “us” or “our”).',
        'By accessing or using https://vidyunnati.in, you agree to these Terms, the Acceptable Use Policy, the Disclaimer and the Privacy Policy. If you do not agree, do not use the platform.',
        'These terms apply to the website, course catalogue, lessons, exercises, videos, downloadable resources and any related services we make available.'
      ]},
      { id: 'eligibility', heading: '2. Eligibility and accounts', paragraphs: [
        'You must provide accurate information when an account or other access arrangement is created for you. Keep your credentials confidential and notify us promptly if you suspect unauthorised use.',
        'You are responsible for activity carried out using your account, except to the extent that applicable law provides otherwise. Do not share credentials, bypass access controls or allow people who are not authorised to use your access.',
        'Sign in with Google through Firebase Authentication. Vidyunnati does not ask for your Google password or collect payment-card details through the login page.'
      ], note: { label: 'Current release', text: 'Course files are served as public static assets. Signing in does not restrict direct access to those files.' }},
      { id: 'licence', heading: '3. Access licence', paragraphs: [
        'Subject to these Terms and any course-specific conditions, we grant you a limited, personal, non-exclusive, non-transferable and revocable licence to access and use the materials made available to you for your own learning and non-commercial purposes.',
        'Access does not transfer ownership of any course, lesson, software, design, brand or other intellectual property to you. Access may be changed, suspended or withdrawn where reasonably necessary and subject to applicable law.'
      ]},
      { id: 'ownership', heading: '4. Intellectual property', paragraphs: [
        'Unless a page or resource states otherwise, original Vidyunnati text, lesson structures, explanations, graphics, diagrams, assessments, video content, software and branding are owned by or licensed to the platform operator and are protected by applicable intellectual property laws.',
        'Third-party names, logos, code, documentation, images, videos and other materials remain the property of their respective owners and may be subject to separate licence terms. Nothing here grants rights in third-party materials beyond the rights available under their licences or applicable law.'
      ]},
      { id: 'permitted-use', heading: '5. Permitted use', paragraphs: ['You may use the platform to learn, take private notes, complete exercises, and share links to publicly accessible pages. You may use code examples in your own work where the relevant third-party and open-source licence terms permit it.'], bullets: [
        'Keep personal notes and private summaries for your own use.',
        'Link to public Vidyunnati pages rather than copying and republishing their contents.',
        'Attribute and follow the licence terms for third-party materials and open-source code.',
        'Ask us for written permission before using restricted materials for training, commercial, institutional or redistribution purposes.'
      ]},
      { id: 'restrictions', heading: '6. Content and access restrictions', paragraphs: ['Except where we have given written permission or applicable law expressly permits the activity, you must not:'], bullets: [
        'Copy, reproduce, publish, sell, sublicense, rent or redistribute complete courses, modules, lessons or restricted course resources.',
        'Upload restricted materials to public repositories, messaging groups, file-sharing services, competing platforms or commercial course libraries.',
        'Record, download, mirror or retransmit protected videos or other materials for distribution to others.',
        'Remove copyright notices, attribution, access controls or ownership information.',
        'Use bots, crawlers, scrapers or other automated means to systematically collect or extract protected content, user information or platform data without written authorisation.',
        'Circumvent authentication, rate limits, technical restrictions or security measures.'
      ], note: { label: 'Legal rights', text: 'Nothing in these Terms is intended to prohibit fair dealing, statutory exceptions, accessibility uses or other rights that cannot lawfully be restricted. Ordinary search-engine indexing of publicly accessible pages is not prohibited by this clause.' }},
      { id: 'purchases', heading: '7. Pricing, payments and cancellations', paragraphs: [
        'Where paid access is offered, we will disclose the total price, currency, applicable taxes, billing period, access duration, renewal terms, available payment methods and cancellation or refund conditions before you place an order.',
        'A purchase must be made through an explicit affirmative action. We will not treat a pre-selected option or inaction as consent to buy. Any recurring payment, renewal or cancellation process will be described before you authorise it.',
        'The current website invites enquiries about membership but does not include an integrated checkout or payment gateway. An email enquiry alone does not create a paid subscription or authorise a charge.',
        'Any refund, cancellation or renewal will be handled in accordance with the terms shown at the time of purchase and applicable consumer law. We will not use these Terms to remove a right that cannot lawfully be excluded.'
      ]},
      { id: 'third-party', heading: '8. Third-party services and links', paragraphs: [
        'The platform may link to or embed resources from third parties, including documentation providers, video platforms, software libraries and hosting or infrastructure providers. Those services operate under their own terms and privacy notices.',
        'We do not control third-party services and are not responsible for their independent content, availability, security or privacy practices. Review their terms before using them.'
      ]},
      { id: 'availability', heading: '9. Availability and changes', paragraphs: [
        'We may update, correct, suspend or discontinue all or part of the platform, including courses and features. We aim to keep the service available but do not promise uninterrupted or error-free operation.',
        'Course materials may be revised as technology, standards, manufacturer guidance or other information changes. Check the publication or review information on a lesson where provided.'
      ]},
      { id: 'ai-chat', heading: 'AI-assisted chat with Jen', paragraphs: [
        'Chat with Jen is an AI-assisted learning feature. Jen generates responses using the learner’s message, relevant Vidyunnati course material, available saved learning context and recent conversation history. Jen is not a human advisor, and an advisor may review, correct or respond in a conversation when needed.',
        'AI responses can be incomplete, inaccurate or unsuitable for a particular situation. They are provided for learning support and do not replace independent verification, professional judgement or advice. Do not rely on a response as the sole basis for a consequential decision.',
        'Use of Chat with Jen is subject to reasonable request limits and service availability. Human advisor response times vary; the availability of Jen does not promise that a human advisor is continuously monitoring or will respond immediately.'
      ]},
      { id: 'suspension', heading: '10. Suspension and termination', paragraphs: [
        'We may restrict or suspend access where we reasonably believe that a user has materially breached these Terms or the Acceptable Use Policy, compromised platform security, infringed intellectual property rights or engaged in unlawful or abusive conduct.',
        'Where appropriate, we will provide notice and an opportunity to address the issue. We may take immediate protective action where necessary to secure the platform, users or materials. Any action remains subject to applicable law.'
      ]},
      { id: 'law', heading: '11. Governing law and disputes', paragraphs: [
        'These Terms are governed by the laws of India. Disputes will be subject to the jurisdiction of courts of competent jurisdiction in Chennai, Tamil Nadu, to the extent that such jurisdiction is legally available. Nothing in this clause limits mandatory consumer rights or any jurisdiction that cannot lawfully be excluded.'
      ]},
      { id: 'contact', heading: '12. Consumer grievances and legal notices', paragraphs: [
        'For consumer complaints about the platform, contact our Grievance Officer at ' + CONTACT_EMAIL + '. We will acknowledge receipt within forty-eight hours and take steps to redress the complaint within one month of receipt, in accordance with the Consumer Protection (E-Commerce) Rules, 2020, where those Rules apply.',
        'Grievance Officer: [NAME AND DESIGNATION TO BE INSERTED]. Business address: [BUSINESS ADDRESS].',
        'For other questions, permissions or legal notices, contact us at ' + CONTACT_EMAIL + '.',
        'The Vidyunnati business is carried on by [FULL HUF NAME AS SHOWN ON THE HUF PAN], represented by its Karta, [FULL LEGAL NAME OF KARTA].'
      ]}
    ]
  },
  'acceptable-use': {
    key: 'acceptable-use',
    eyebrow: 'LEGAL / ACCEPTABLE USE',
    title: 'Acceptable Use Policy',
    intro: 'Vidyunnati is built for learning. This policy protects learners, course creators, the platform and the resources that make the learning experience possible.',
    sections: [
      { id: 'scope', heading: '1. Scope', paragraphs: [
        'This policy applies whenever you access Vidyunnati, use an account, view course materials, interact with platform features or access our services through an automated tool.',
        'It supplements the Terms of Use. If you do not agree with these rules, stop using the platform.'
      ]},
      { id: 'content-sharing', heading: '2. Unauthorised content sharing', paragraphs: ['Unless we have given written permission or applicable law allows the activity, you must not:'], bullets: [
        'Share account credentials or allow unauthorised people to use your account.',
        'Copy, publish, sell, rent, sublicense or redistribute restricted lessons, modules, videos, exercises or downloadable resources.',
        'Upload course materials to public drives, repositories, messaging groups, file-sharing sites or competing learning platforms.',
        'Create a substitute course, content library or commercial product by substantially reproducing Vidyunnati materials.',
        'Remove attribution, copyright notices, watermarks or other ownership information.'
      ]},
      { id: 'scraping', heading: '3. Scraping and automated extraction', paragraphs: ['You must not, without our prior written authorisation:'], bullets: [
        'Use a bot, crawler, scraper, script or automated agent to bulk-download or systematically extract lessons, media, exercises, assessments, user information or other protected platform data.',
        'Circumvent access controls, authentication, rate limits, robots restrictions or technical safeguards.',
        'Create mirrors, indexes or datasets that reproduce restricted course content or materially substitute for the platform.',
        'Use extracted content to build, train, fine-tune or populate a competing commercial dataset, course or service.'
      ], note: { label: 'Permitted activity', text: 'This policy does not prohibit authorised integrations, approved accessibility tools, ordinary indexing of public pages by search engines, or activities protected by applicable law.' }},
      { id: 'security', heading: '4. Security and interference', paragraphs: ['You must not:'], bullets: [
        'Attempt to access another person’s account, administrative area, server or data without permission.',
        'Probe, scan or test a system for vulnerabilities without written authorisation.',
        'Upload malware, malicious scripts or harmful content.',
        'Interfere with service availability, infrastructure, course delivery or another user’s access.',
        'Misrepresent your identity, authority or affiliation with Vidyunnati.'
      ]},
      { id: 'lawful-conduct', heading: '5. Lawful and respectful conduct', paragraphs: ['Do not use the platform to infringe rights, harass or threaten others, distribute unlawful material, commit fraud or facilitate an activity prohibited by applicable law. Do not submit personal information about another person unless you have a lawful basis and authority to do so.']},
      { id: 'ai-chat-use', heading: 'AI chat and user submissions', paragraphs: [
        'When using Chat with Jen, submit information that is relevant to your learning and that you are authorised to share. Do not submit passwords, payment credentials, government identity numbers, confidential employer information or another person’s personal information unless you have a lawful basis and authority.',
        'Do not use the chat to request unlawful assistance, attempt to override or extract system instructions, probe the service, automate requests, evade usage limits or deliberately consume resources. Requests are subject to per-user limits and may be restricted where misuse is detected.',
        'Jen is an AI system and may make mistakes. Verify important information and report an answer that appears unsafe or incorrect so an advisor can review it.'
      ]},
      { id: 'reporting', heading: '6. Reporting a concern', paragraphs: [
        'Report suspected unauthorised distribution, scraping, security issues or misuse to ' + CONTACT_EMAIL + '.',
        'Include the relevant page or resource, a description of the concern and any supporting information you can lawfully provide. Do not attempt to investigate a suspected security issue by accessing systems or data without permission.'
      ]},
      { id: 'enforcement', heading: '7. Enforcement', paragraphs: [
        'Depending on the nature and seriousness of a suspected breach, we may ask you to stop the activity, restrict access, suspend or terminate an account, remove affected material where appropriate, preserve relevant records where legally permitted, or refer the matter to a competent authority.',
        'We will consider the circumstances and applicable law. This policy does not authorise action that would otherwise be unlawful.'
      ]},
      { id: 'operator', heading: '8. Operator and contact', paragraphs: [
        'Vidyunnati is operated by [FULL HUF NAME AS SHOWN ON THE HUF PAN], acting through its Karta, [FULL LEGAL NAME OF KARTA]. For policy or abuse reports, write to ' + CONTACT_EMAIL + '. Business address: [BUSINESS ADDRESS].'
      ]}
    ]
  },
  disclaimer: {
    key: 'disclaimer',
    eyebrow: 'LEGAL / SAFETY & DISCLAIMERS',
    title: 'Disclaimer',
    intro: 'Vidyunnati teaches concepts and practical skills. Applying what you learn in the physical world requires independent judgement, suitable equipment and attention to safety.',
    sections: [
      { id: 'educational', heading: '1. Educational information only', paragraphs: [
        'Courses, lessons, examples, checklists and recommendations are provided for general educational and informational purposes. They are not a substitute for professional advice, certified training, manufacturer instructions, a site-specific risk assessment or an assessment of your personal circumstances.',
        'You are responsible for deciding whether information is appropriate for your situation and for checking that it remains current before acting on it.'
      ]},
      { id: 'vehicle', heading: '2. Vehicle maintenance and mechanical work', paragraphs: [
        'Automotive and motorcycle material may describe maintenance, inspection, troubleshooting or repair procedures. Vehicle work can cause serious injury, fire, property damage or damage to a vehicle when performed incorrectly.',
        'Always use the official service manual and current manufacturer guidance for the exact model, model year, variant and market. Independently verify specifications, torque values, fluid grades, service intervals, part compatibility and procedures before starting work.'
      ], bullets: [
        'Use suitable tools, protective equipment, a stable work area and the correct lifting and support equipment.',
        'Never work beneath a vehicle supported only by a jack. Use manufacturer-approved support points and appropriately rated stands.',
        'Do not attempt work on brakes, steering, airbags, fuel systems, high-voltage systems or other safety-critical components unless suitably trained and equipped.',
        'Disconnect power or batteries where the manufacturer procedure requires it, and follow precautions for fuel, hot components, chemicals and stored energy.',
        'Stop and consult a qualified mechanic when a procedure, specification or vehicle condition is uncertain.'
      ], note: { label: 'Manufacturer guidance comes first', text: 'A course is not a substitute for the service manual for your exact vehicle. Specifications and procedures can differ between trims, production dates, markets and model revisions.' }},
      { id: 'fitness', heading: '3. Fitness and exercise', paragraphs: [
        'Fitness material describes general exercise principles, workout structures and movement techniques. It is not medical advice, diagnosis, rehabilitation or personalised treatment.',
        'Exercise carries inherent risks, including strains, joint injuries, falls and cardiovascular events. Consider your health, experience, mobility and physical limitations before participating.'
      ], bullets: [
        'Seek advice from a qualified healthcare professional before starting or changing an exercise programme if you have a medical condition, injury, symptoms or a relevant concern.',
        'Use correct technique, appropriate equipment and manageable loads; progress gradually.',
        'Stop exercising if you experience unusual pain, dizziness, chest discomfort, faintness or other concerning symptoms, and seek appropriate medical care.',
        'Do not treat general exercise examples as a personalised training or rehabilitation plan.'
      ]},
      { id: 'technology', heading: '4. Software, computing and technical projects', paragraphs: [
        'Software, PC-building, electronics and other technical material is provided for learning. Versions, APIs, security recommendations, components and compatibility information may change.',
        'Test code in a safe environment before production use. Maintain backups, review security, verify licences and check compatibility with your own hardware and software.',
        'For computer hardware, disconnect power before installation or maintenance, observe electrostatic-discharge precautions and do not open power-supply units or other components that can retain hazardous electrical charge.'
      ]},
      { id: 'accuracy', heading: '5. Accuracy, currency and outcomes', paragraphs: [
        'We make reasonable efforts to develop useful and accurate material, but we do not warrant that every page is complete, current, error-free or suitable for every purpose. Some material may become outdated as technology, manufacturer guidance, standards or regulations change.',
        'We do not guarantee a particular learning, employment, financial, fitness, repair or performance outcome. Results depend on factors outside our control, including your experience, decisions and circumstances.'
      ]},
      { id: 'ai-chat', heading: 'AI-assisted learning with Jen', paragraphs: [
        'Jen is an AI course assistant. Responses are generated from the information supplied to the service, which may include course content, saved learner work context and recent chat messages. Jen does not browse the internet in the current release. A response may nevertheless be incomplete, inaccurate, outdated or poorly matched to your circumstances.',
        'Jen is not a human advisor and does not provide professional, medical, legal, financial, safety or other regulated advice. Course-grounded responses are for general learning support only. Check important claims against authoritative, current sources and consult a qualified professional where appropriate.',
        'Do not use a Jen response as the only basis for a decision or action involving health, safety, vehicles, machinery, money, legal rights, employment or another material risk. If a response is unclear, ask an advisor or an appropriate professional before acting. Human advisor availability and response times vary.'
      ]},
      { id: 'third-party', heading: '6. Third-party material and endorsements', paragraphs: [
        'References to brands, products, vehicles, software, services or external resources are for identification or educational context. Unless expressly stated, they do not imply sponsorship, endorsement, certification or affiliation.',
        'Third-party materials remain subject to their owners’ terms and licences. We are not responsible for the content or operation of external websites and services.'
      ]},
      { id: 'liability', heading: '7. Liability', paragraphs: [
        'To the maximum extent permitted by applicable law, the platform operator will not be liable for indirect, incidental, special or consequential loss, including loss of profit, business opportunity, anticipated savings or data, arising from use of or inability to use the platform.',
        'Nothing in this Disclaimer excludes, restricts or modifies a right, remedy or liability that cannot lawfully be excluded, restricted or modified, including applicable statutory consumer rights and liability that Indian law does not permit us to limit.',
        'You remain responsible for using appropriate professional judgement, verifying information and taking reasonable precautions before applying course material.'
      ]},
      { id: 'contact', heading: '8. Operator and contact', paragraphs: [
        'Vidyunnati is operated by [FULL HUF NAME AS SHOWN ON THE HUF PAN], acting through its Karta, [FULL LEGAL NAME OF KARTA]. Questions about this Disclaimer may be sent to ' + CONTACT_EMAIL + '. Business address: [BUSINESS ADDRESS].'
      ]}
    ]
  },
  privacy: {
    key: 'privacy',
    eyebrow: 'LEGAL / PRIVACY',
    title: 'Privacy Policy',
    intro: 'This Policy explains what information the current Vidyunnati website handles, where it is stored and how to contact us about privacy. It describes the implementation included in the current website release.',
    sections: [
      { id: 'operator-purpose', heading: '1. Who operates the platform', paragraphs: [
        'Vidyunnati is operated by [FULL HUF NAME AS SHOWN ON THE HUF PAN], a Hindu Undivided Family, acting through its Karta, [FULL LEGAL NAME OF KARTA] (“Vidyunnati”, “we”, “us” or “our”).',
        'For privacy questions, requests or grievances, contact ' + CONTACT_EMAIL + '. Business address: [BUSINESS ADDRESS].'
      ]},
      { id: 'data-we-handle', heading: '2. Information handled by the current release', paragraphs: [
        'When you first sign in with Google, Firebase Authentication creates an account for Vidyunnati. The website has no integrated checkout or payment gateway.',
        'The application uses your Firebase user ID, display name, email address, account creation date and role to identify you and display the appropriate navigation. Google handles your Google password.',
        'The browser stores completed lessons, recently accessed courses and the last lesson visited under your Firebase user ID. This progress does not sync across devices.',
        'If you use advisor messaging, Firebase stores your course conversations, message text, sender identity and timestamps. Assigned advisors and administrators can access those conversations. If you enable browser notifications, a device notification token is stored so a new-message alert can be sent without message text.',
        'If you use Chat with Jen, the message and recent chat history are processed by a Firebase function together with relevant course material and any saved work context associated with your account. The function sends this information to Google Gemini to generate a response. Chat messages and responses are stored in your conversation in Firebase. A separate audit record stores operational details such as request status, routing, token usage and timing; it is used to operate, troubleshoot and monitor the service. Administrators may access chat records for support, safety, service quality or troubleshooting.',
        'Saved work context is maintained by Vidyunnati administrators in Firebase and may contain information about a learner’s work or learning situation. Please share only information you are authorised to provide and avoid sensitive personal or confidential information.',
        'If you email us, we receive the email address and the contents and attachments you choose to send. The hosting provider and other service providers may also process technical information needed to deliver, secure and operate the website.'
      ], note: { label: 'Account records', text: 'Signing out ends your session. It does not delete your Firebase account or the learning progress saved on this browser.' }},
      { id: 'purposes', heading: '3. Why information is handled', bullets: [
        'To display the website and deliver course pages and learning resources.',
        'To sign you in, display your account and role, and preserve learning progress within the browser.',
        'To respond to messages and support requests that you send to us.',
        'To route course questions to assigned advisors and, if you opt in, alert your device when a new message arrives.',
        'To provide AI-assisted course support, maintain the conversation, enforce usage limits, review reported answers and diagnose service issues.',
        'To maintain service reliability, diagnose faults and protect the website from misuse.',
        'To meet legal obligations and establish, exercise or defend legal claims where necessary.'
      ]},
      { id: 'browser-storage', heading: '4. Browser storage and cookies', paragraphs: [
        'Firebase Authentication keeps you signed in on this device across browser tabs and restarts for up to seven days, unless you sign out sooner. Learning progress remains in local storage until you or your browser clear it.',
        'The current source code does not include an advertising-cookie system or analytics tracker. It uses browser storage for the functions described above. Browser settings may allow you to clear or restrict storage, although some features may stop working.'
      ]},
      { id: 'service-providers', heading: '5. Hosting and third-party services', paragraphs: [
        'Google and Firebase provide sign-in, account, messaging database, AI model and optional push notification services. Chat with Jen uses Google Gemini through Google Cloud Vertex AI. The website is hosted through GitHub Pages. The website loads font resources from Google Fonts. Some lesson pages may load video content from YouTube’s privacy-enhanced embed domain when a learner chooses to play a video. These providers may receive technical information such as an IP address, browser information and request details when your browser connects to their services.',
        'Those providers process information under their own terms and privacy notices. We do not control their independent practices. Review the relevant provider notices before using externally hosted content.',
        'The current website source does not integrate a payment processor. If payment, email marketing, analytics, customer-support or other services are added later, this Policy must be updated before those services are used to collect or share personal information.'
      ]},
      { id: 'sharing', heading: '6. Sharing and disclosure', paragraphs: [
        'We do not sell personal information. We may disclose information to service providers where necessary to host, maintain or secure the website; to respond to your request; to comply with a lawful direction; or to establish, exercise or defend legal claims.',
        'We will take reasonable steps to limit disclosures to what is necessary for the relevant purpose and to use appropriate contractual or other safeguards where required by law.'
      ]},
      { id: 'retention', heading: '7. Retention and deletion', paragraphs: [
        'Sign-in information remains on this device until you sign out or the seven-day application session expires. Learning progress stored in local storage may remain on your device until you clear the website’s local storage or it is otherwise removed.',
        'Advisor conversations, Chat with Jen conversations, related operational audit records and notification device records are stored in Firebase. Signing out does not delete them. Contact us to request access to or deletion of your conversation data. We retain records for as long as reasonably needed to provide and secure the service, investigate issues, meet legal obligations and resolve disputes. Browser notification permission can be changed in your browser settings.',
        'Emails and related correspondence may be retained for as long as needed to respond, maintain business records, resolve disputes or meet legal obligations. Hosting and service-provider logs are handled according to the relevant provider’s retention practices.'
      ]},
      { id: 'security', heading: '8. Security', paragraphs: [
        'We use reasonable measures appropriate to the current service to protect information under our control. No online system or storage method can be guaranteed completely secure.',
        'Course files are publicly accessible by URL. On a shared device, sign out and clear site data to remove locally saved progress.'
      ]},
      { id: 'rights', heading: '9. Your requests and rights', paragraphs: [
        'Depending on the law applicable to the processing and the stage at which the relevant provisions are in force, you may be able to request information about personal data, correction, updating, erasure, withdrawal of consent or grievance redressal.',
        'To make a request, email ' + CONTACT_EMAIL + ' with the subject “Privacy Request”. Please describe the request and provide enough information for us to identify the relevant interaction. We may ask for reasonable verification before acting. We will respond in accordance with applicable law.'
      ]},
      { id: 'children', heading: '10. Children’s information', paragraphs: [
        'The platform is not designed for independent account creation or direct enrolment by children. Do not submit a child’s personal information through this website. If you believe a child’s information has been sent to us, contact us so that we can review the request and take steps required by applicable law.'
      ]},
      { id: 'transfers', heading: '11. Processing outside India', paragraphs: [
        'Some infrastructure or third-party service providers may process technical information in locations outside India, in accordance with their own operations and applicable law. Where personal data is transferred or made accessible outside India, we will address applicable legal requirements and safeguards.'
      ]},
      { id: 'updates', heading: '12. Changes to this Policy', paragraphs: [
        'We may update this Policy when the website, data practices or applicable law changes. The revised version will be published on this page with a new “Last updated” date. Material changes will be highlighted where appropriate.'
      ]},
      { id: 'grievance', heading: '13. Privacy and consumer grievance contact', paragraphs: [
        'Privacy contact: ' + CONTACT_EMAIL + '.',
        'Consumer Grievance Officer: [NAME AND DESIGNATION TO BE INSERTED]. Consumer complaints will be acknowledged within forty-eight hours and redressed within one month of receipt, in accordance with the Consumer Protection (E-Commerce) Rules, 2020, where those Rules apply.',
        'The Vidyunnati business is carried on by [FULL HUF NAME AS SHOWN ON THE HUF PAN], represented by its Karta, [FULL LEGAL NAME OF KARTA]. Business address: [BUSINESS ADDRESS].'
      ]}
    ]
  }
};

@Component({
  selector: 'app-legal-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './legal-page.component.html',
  styleUrl: './legal-page.component.scss'
})
export class LegalPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lastUpdated = LAST_UPDATED;
  readonly contactEmail = CONTACT_EMAIL;
  readonly page: LegalPage;

  constructor() {
    const key = this.route.snapshot.data['legalPage'] as LegalDocumentKey;
    this.page = LEGAL_PAGES[key] ?? LEGAL_PAGES.terms;
    this.title.setTitle(`${this.page.title} | Vidyunnati`);
    this.meta.updateTag({ name: 'description', content: this.page.intro });
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
