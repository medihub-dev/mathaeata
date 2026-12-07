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
					'When you write to mathaeata.submissions@gmail.com or editorial@mathaeata.org, we use your email address and submitted materials solely for rolling editorial evaluation, correspondence, and publication administration.',
					'Standard technical server logs are handled through our web delivery infrastructure to maintain security and uptime.',
				],
			},
			{
				heading: '3. Your Rights',
				paragraphs: [
					'You may request access, correction, or deletion of personal correspondence by contacting mathaeata.submissions@gmail.com.',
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
		summary: 'Conditions governing use of mathaeata.org, forthcoming Issue 01 notices, and issue downloads.',
		sections: [
			{
				heading: '1. Scope of Use',
				paragraphs: [
					'By accessing https://mathaeata.org/ (Mathaeata Journal, ISSN 2841-6708), you agree to use the site lawfully and respect intellectual property notices.',
				],
			},
			{
				heading: '2. Forthcoming Issue 01 & Issue Downloads',
				paragraphs: [
					'Issue 01 is currently in preparation and has not yet been published. Once published, issues will be available for download via the designated distribution service linked on the site.',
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
					'No part of the site or forthcoming issues may be reproduced, republished commercially, or redistributed without prior written permission and proper attribution to MATHAEATA JOURNAL (ISSN 2841-6708).',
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
					'You must not submit infringing material, send automated spam to mathaeata.submissions@gmail.com, or attempt unauthorized access or disruption of the website.',
				],
			},
		],
	},
	{
		slug: 'refunds-and-returns',
		code: 'DOC-06',
		title: 'Refunds & Returns',
		updated: 'December 2026',
		summary: 'Terms regarding issue downloads via the distribution service and any physical or paid items.',
		sections: [
			{
				heading: '1. Issue Downloads & Service Terms',
				paragraphs: [
					'Once Issue 01 is released, issue downloads will be handled through the designated distribution service; any download or purchase terms are governed by that service and applicable consumer law.',
				],
			},
			{
				heading: '2. Inquiries',
				paragraphs: [
					'For questions regarding published issues or distribution links, contact mathaeata.submissions@gmail.com.',
				],
			},
		],
	},
	{
		slug: 'shipping-policy',
		code: 'DOC-07',
		title: 'Shipping Policy',
		updated: 'December 2026',
		summary: 'Digital issue availability upon release and physical dispatch rules where applicable.',
		sections: [
			{
				heading: '1. Electronic Issues After Release',
				paragraphs: [
					'Issue 01 has not been published yet. Upon publication, issues will be downloadable through the designated service.',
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
					'If you experience any accessibility issue on the site, please notify mathaeata.submissions@gmail.com.',
				],
			},
		],
	},
	{
		slug: 'editorial-and-ethics-policy',
		code: 'DOC-09',
		title: 'Editorial & Ethics Policy',
		updated: 'December 2026',
		summary: 'Rolling evaluation process, originality standards, and editorial independence.',
		sections: [
			{
				heading: '1. Rolling Evaluation',
				paragraphs: [
					'Submissions sent to mathaeata.submissions@gmail.com are evaluated on an ongoing basis by the editor for formal rigor, originality, and alignment with the journal’s scope.',
				],
			},
			{
				heading: '2. Originality & Corrections',
				paragraphs: [
					'Contributors must submit original work or properly cite sources. Corrections or clarifications are issued transparently when needed.',
				],
			},
		],
	},
];
