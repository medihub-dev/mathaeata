export interface LegalPage {
	slug: string;
	code: string;
	title: string;
	updated: string;
	summary: string;
	sections: {
		heading: string;
		paragraphs: string[];
	}[];
}

export const legalPages: LegalPage[] = [
	{
		slug: 'privacy-policy',
		code: 'DOC-01',
		title: 'Privacy Policy',
		updated: 'December 2026',
		summary: 'How Mathaeata Journal handles personal data of readers, correspondents, and contributors.',
		sections: [
			{
				heading: '1. Data Controller & Scope',
				paragraphs: [
					'Mathaeata Journal (ISSN 2841-6708 Online), published at https://mathaeata.org/, processes personal data in accordance with applicable European Union (GDPR) and international privacy standards.',
					'We do not sell or trade personal information with third-party data brokers or ad networks.',
				],
			},
			{
				heading: '2. Correspondence & Submissions',
				paragraphs: [
					'When you write to editorial@mathaeata.org or mathaeata.submissions@gmail.com, we use your email address and submitted materials solely for editorial evaluation, correspondence, and publication administration.',
					'Standard technical server logs are handled through our web delivery infrastructure to maintain security and uptime.',
				],
			},
			{
				heading: '3. Your Rights',
				paragraphs: [
					'You may request access, correction, or deletion of personal correspondence by contacting editorial@mathaeata.org.',
				],
			},
		],
	},
	{
		slug: 'cookie-policy',
		code: 'DOC-02',
		title: 'Cookie Policy',
		updated: 'December 2026',
		summary: 'Technical storage and essential security tokens used on mathaeata.org.',
		sections: [
			{
				heading: '1. Essential Technical Tokens',
				paragraphs: [
					'Mathaeata Journal does not use behavioral advertising cookies or third-party tracking pixels.',
					'Essential technical and security tokens may be set by the hosting and content-delivery layer (Cloudflare) to protect site availability and prevent automated abuse.',
				],
			},
			{
				heading: '2. Browser Controls',
				paragraphs: [
					'You can clear or restrict cookies in your browser settings at any time without affecting access to public pages on mathaeata.org.',
				],
			},
		],
	},
	{
		slug: 'terms-and-conditions',
		code: 'DOC-03',
		title: 'Terms & Conditions',
		updated: 'December 2026',
		summary: 'Conditions governing use of mathaeata.org and access to published issues.',
		sections: [
			{
				heading: '1. Scope of Use',
				paragraphs: [
					'By accessing https://mathaeata.org/ (Mathaeata Journal, ISSN 2841-6708), you agree to use the site lawfully and respect intellectual property notices.',
				],
			},
			{
				heading: '2. Published Issues & Downloads',
				paragraphs: [
					'Published issues and individual contributions are open access. They are archived on Zenodo, where each receives its own DOI, and can be downloaded free of charge from the issue pages on this site.',
				],
			},
		],
	},
	{
		slug: 'intellectual-property',
		code: 'DOC-04',
		title: 'Intellectual Property',
		updated: 'December 2026',
		summary: 'Rights over texts, visual works, notations, and journal materials.',
		sections: [
			{
				heading: '1. Copyright & Attribution',
				paragraphs: [
					'All texts, editor’s notes, philosophical statements, visual works, and structural notations on mathaeata.org are protected by copyright.',
					'Site texts that are not part of a published issue, such as editor’s notes and policies, may not be reproduced, republished commercially, or redistributed without prior written permission and proper attribution to MATHAEATA JOURNAL (ISSN 2841-6708).',
				],
			},
			{
				heading: '2. Published Issues',
				paragraphs: [
					'© 2026 the authors. Published under CC BY-NC-ND 4.0. All rights revert to the authors upon publication.',
					'Open Access: all content is free to read, download and share for non-commercial purposes.',
					'Unless otherwise stated for a specific item, this license applies to all content of a published issue.',
				],
			},
			{
				heading: '3. Third-Party Material & Author Portraits',
				paragraphs: [
					'Photographs, illustrations and other material owned by third parties are credited where they appear. Material marked “all rights reserved” or “used with permission” is not covered by the Creative Commons license, and all rights remain with its owners.',
					'Author portraits on mathaeata.org are supplied by the authors and are not covered by the Creative Commons license. All rights remain with the photographers.',
				],
			},
			{
				heading: '4. Permanence of the License',
				paragraphs: [
					'Creative Commons licenses are irrevocable. Once a work is published under CC BY-NC-ND 4.0, the license cannot be withdrawn for copies that have already been distributed. The conditions authors accept before publication are set out on the Submissions page (mathaeata.org/submissions).',
				],
			},
		],
	},
	{
		slug: 'acceptable-use-policy',
		code: 'DOC-05',
		title: 'Acceptable Use Policy',
		updated: 'December 2026',
		summary: 'Rules for fair use, submissions, and technical integrity on mathaeata.org.',
		sections: [
			{
				heading: '1. Permitted & Prohibited Actions',
				paragraphs: [
					'You may browse public pages and read editorial notes for personal or scholarly reference.',
					'You must not submit infringing material, send automated spam to the journal’s email addresses, or attempt unauthorized access or disruption of the website.',
				],
			},
		],
	},
	{
		slug: 'refunds-and-returns',
		code: 'DOC-06',
		title: 'Refunds & Returns',
		updated: 'December 2026',
		summary: 'Terms regarding free issue downloads and any physical or paid items.',
		sections: [
			{
				heading: '1. Issue Downloads & Service Terms',
				paragraphs: [
					'Published issues are free to download from Zenodo. If printed copies or other paid items are offered through a third-party service, purchase, refund and return terms are governed by that service and applicable consumer law.',
				],
			},
			{
				heading: '2. Inquiries',
				paragraphs: [
					'For questions regarding published issues or distribution links, contact editorial@mathaeata.org.',
				],
			},
		],
	},
	{
		slug: 'shipping-policy',
		code: 'DOC-07',
		title: 'Shipping Policy',
		updated: 'December 2026',
		summary: 'Availability of electronic issues and physical dispatch rules where applicable.',
		sections: [
			{
				heading: '1. Electronic Issues',
				paragraphs: [
					'Published issues are available immediately as free PDF downloads via Zenodo, linked from each issue page on this site.',
				],
			},
			{
				heading: '2. Physical Copies (If Offered)',
				paragraphs: [
					'If physical editions or prints are offered separately, dispatch timelines and shipping terms will be stated at the point of offer.',
				],
			},
		],
	},
	{
		slug: 'accessibility-statement',
		code: 'DOC-08',
		title: 'Accessibility Statement',
		updated: 'December 2026',
		summary: 'Typography, contrast, and structural readability on mathaeata.org.',
		sections: [
			{
				heading: '1. Readability & Structure',
				paragraphs: [
					'We design Mathaeata Journal with high-contrast monochrome typography, clear section hierarchy, and readable line lengths to support broad legibility across devices.',
				],
			},
			{
				heading: '2. Accessibility Contact',
				paragraphs: [
					'If you experience any accessibility issue on the site, please notify editorial@mathaeata.org.',
				],
			},
		],
	},
	{
		slug: 'editorial-and-ethics-policy',
		code: 'DOC-09',
		title: 'Editorial & Ethics Policy',
		updated: 'December 2026',
		summary: 'Evaluation of submissions, originality standards, licensing and author consent.',
		sections: [
			{
				heading: '1. Evaluation of Submissions',
				paragraphs: [
					'Submissions sent to mathaeata.submissions@gmail.com are evaluated by the editor as they arrive, for formal rigor, originality, and alignment with the journal’s scope.',
					'Submissions are open until 1 April 2027. Each author may send one submission. The editor replies only to submissions that are accepted.',
					'From Issue 002 onward, only work that has not been published before, in print or online, is considered. MATHAEATA acquires first serial rights to accepted work.',
				],
			},
			{
				heading: '2. Originality & Corrections',
				paragraphs: [
					'Contributors must submit original work or properly cite sources. Corrections or clarifications are issued transparently when needed.',
				],
			},
			{
				heading: '3. Licensing & Author Consent',
				paragraphs: [
					'Accepted works are published only after the author confirms by email, in reply to the final proof, that they agree to publication in open access under CC BY-NC-ND 4.0, including print-on-demand copies of the issue. The full conditions are set out on the Submissions page (mathaeata.org/submissions).',
				],
			},
		],
	},
];
