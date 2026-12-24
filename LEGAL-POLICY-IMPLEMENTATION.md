# Vidyunnati legal policy implementation notes

Last reviewed: 24 December 2026

## Routes added

- `/#/terms`
- `/#/acceptable-use`
- `/#/disclaimer`
- `/#/privacy`

All four routes are public and linked from the public homepage footer.

## Details that must be completed before treating the policies as final

Search for and replace the following bracketed placeholders in `src/app/features/legal/legal-page.component.ts` and review the corresponding operator card in `legal-page.component.html`:

- `[FULL HUF NAME AS SHOWN ON THE HUF PAN]`
- `[FULL LEGAL NAME OF KARTA]`
- `[BUSINESS ADDRESS]`
- `[NAME AND DESIGNATION TO BE INSERTED]` (privacy grievance contact)

The contact email currently uses the address already published on the public website: `adminatlandd2023@gmail.com`. Confirm that this mailbox is monitored for legal, privacy and grievance requests before launch. Confirm and publish a named Grievance Officer and business address as required for the applicable e-commerce obligations.

## Important implementation-specific privacy disclosure

The website uses Firebase Authentication with Google sign-in.

- Firebase creates an account on first sign-in.
- Firebase uses browser session persistence.
- Progress is stored locally by Firebase UID.
- Google handles password entry.
- There is no integrated checkout or payment gateway.
- Google Fonts are loaded from Google's font service. Lesson videos may be embedded from YouTube's privacy-enhanced embed domain after the learner activates playback.
- No analytics tag or advertising-cookie system was found in this source version.

Course files are public static assets. Review access controls and data handling before offering restricted content.

## Intellectual property caution

The policy text deliberately says that course content remains with its creator/rightsholder unless a valid written assignment or agreement says otherwise. Do not change this to claim that all content belongs to the HUF until an Indian lawyer has reviewed and documented the relevant ownership or licence arrangements. The Copyright Act, 1957 contains specific requirements for written copyright assignments.


## Indian consumer and privacy law review points

- The Consumer Protection (E-Commerce) Rules, 2020 cover services and digital products bought or sold over an electronic network. Where Vidyunnati is an e-commerce entity within the Rules, it should display its operator name, principal address, website and customer/grievance contacts; a Grievance Officer must acknowledge consumer complaints within 48 hours and redress them within one month.
- The Consumer Protection (E-Commerce) (Amendment) Rules, 2026 are scheduled to take effect on 1 January 2027. Reconfirm the HUF operator's classification and any new display, pricing, ranking, sponsored-listing or dark-pattern requirements with counsel before commercial onboarding.
- The Digital Personal Data Protection Rules, 2025 have phased commencement. Reassess the Privacy Policy and operational controls against the provisions as they come into force, rather than treating this first draft as a completed DPDP compliance programme.

Useful official references:

- Consumer Protection (E-Commerce) Rules, 2020: https://thc.nic.in/Central%20Governmental%20Rules/Consumer%20Protection%20%28E-Commerce%29%20Rules%2C%202020.pdf
- 2026 E-Commerce Rules amendment announcement: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759&lang=1&reg=48
- Digital Personal Data Protection Rules, 2025: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- Copyright Act, 1957, ownership and assignment provisions: https://copyright.gov.in/Copyright_Act_1957/chapter_iv.html

## Review status

These pages are implementation drafts, not legal advice or a legal opinion. Have an Indian lawyer review the final operator identity, HUF authority, copyright ownership/licences, safety disclaimers, consumer terms, privacy practices and grievance process before public launch.
