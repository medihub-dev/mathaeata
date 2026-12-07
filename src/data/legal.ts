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
		summary: 'How Mathaeata Journal collects, processes, and safeguards personal data of readers, authors, and reviewers.',
		sections: [
			{
				heading: '1. Data Controller & Scope',
				paragraphs: [
					'Mathaeata Journal (ISSN 2841-6708 Online), accessible at https://mathaeata.org/, respects reader and contributor privacy and processes personal data strictly in accordance with applicable European Union (GDPR) and international data protection standards.',
					'We do not sell, rent, or trade personal information to third parties or advertising networks.',
				],
			},
			{
				heading: '2. Information We Collect',
				paragraphs: [
					'Browsing the open-access electronic edition does not require user registration. Technical server logs (anonymized IP addresses, browser headers, and timestamps) are processed solely to ensure security, uptime, and content delivery via Cloudflare infrastructure.',
					'When you submit a manuscript, peer-review report, or editorial inquiry via email, we process your name, institutional or independent affiliation, email address, and submitted materials for editorial evaluation and publication archiving.',
				],
			},
			{
				heading: '3. Retention & Your Rights',
				paragraphs: [
					'Published bibliographic metadata (author names, affiliations, titles, and abstracts) forms part of the permanent scholarly and cultural record associated with ISSN 2841-6708.',
					'You may request access to, rectification of, or erasure of unpublished personal correspondence by contacting editorial@mathaeata.org.',
				],
			},
		],
	},
	{
		slug: 'cookie-policy',
		code: 'DOC-02',
		title: 'Cookie Policy',
		updated: 'December 2026',
		summary: 'Information regarding essential technical cookies and zero-tracking architecture on mathaeata.org.',
		sections: [
			{
				heading: '1. Strictly Necessary Technical Storage',
				paragraphs: [
					'Mathaeata Journal operates on a minimal, privacy-first static architecture. We do not deploy behavioral profiling cookies, third-party ad trackers, or cross-site surveillance pixels.',
					'Our hosting and security provider (Cloudflare) may set strictly necessary security tokens (such as __cf_bm) to mitigate automated abuse and ensure reliable delivery of articles and PDF editions.',
				],
			},
			{
				heading: '2. Managing Browser Preferences',
				paragraphs: [
					'You can configure your browser at any time to block or delete cookies. Because mathaeata.org does not rely on tracking cookies, blocking non-essential cookies will not impair access to any article or issue.',
				],
			},
		],
	},
	{
		slug: 'terms-and-conditions',
		code: 'DOC-03',
		title: 'Terms & Conditions',
		updated: 'December 2026',
		summary: 'Terms governing access to mathaeata.org, open-access readership, and editorial submissions.',
		sections: [
			{
				heading: '1. Acceptance of Terms',
				paragraphs: [
					'By accessing or using https://mathaeata.org/ (Mathaeata Journal, ISSN 2841-6708), you agree to comply with these Terms & Conditions and all applicable laws.',
				],
			},
			{
				heading: '2. Open-Access Availability',
				paragraphs: [
					'Digital issues and articles published on mathaeata.org are provided for scholarly, educational, artistic, and personal reading without subscription paywalls unless explicitly noted otherwise for special print or collector editions.',
				],
			},
			{
				heading: '3. Disclaimer & Limitation of Liability',
				paragraphs: [
					'All essays, poems, visual works, and theoretical statements represent the views and formal experiments of their respective authors. The journal is provided "as is" without warranties of uninterrupted availability.',
				],
			},
		],
	},
	{
		slug: 'intellectual-property',
		code: 'DOC-04',
		title: 'Intellectual Property & Licensing',
		updated: 'December 2026',
		summary: 'Copyright ownership, author moral rights, and citation rules for works published in Mathaeata Journal.',
		sections: [
			{
				heading: '1. Author Copyright Retention',
				paragraphs: [
					'Authors and visual artists retain full copyright and moral rights to their individual poems, essays, mathematical notations, and artworks published in Mathaeata Journal.',
					'By submitting work for publication, authors grant Mathaeata Journal a non-exclusive, worldwide, royalty-free license to publish, reproduce, distribute, and archive the work in electronic and print formats under ISSN 2841-6708.',
				],
			},
			{
				heading: '2. Journal Identity & Trademarks',
				paragraphs: [
					'The title MATHAEATA JOURNAL, its editorial design, compilation structure, and visual marks are protected by copyright and applicable intellectual property laws. Proper academic citation is required when quoting or referencing published contributions.',
				],
			},
		],
	},
	{
		slug: 'acceptable-use-policy',
		code: 'DOC-05',
		title: 'Acceptable Use Policy',
		updated: 'December 2026',
		summary: 'Standards of conduct for interacting with the journal, editorial desk, and digital archive.',
		sections: [
			{
				heading: '1. Permitted & Prohibited Conduct',
				paragraphs: [
					'Users may read, download, cite, and link to published articles for research, teaching, criticism, and personal study.',
					'Users must not attempt to disrupt server infrastructure, scrape the site in a manner that degrades availability, submit plagiarized or unauthorized third-party works, or misrepresent affiliation with Mathaeata Journal.',
				],
			},
		],
	},
	{
		slug: 'refunds-and-returns',
		code: 'DOC-06',
		title: 'Refunds & Returns Policy',
		updated: 'December 2026',
		summary: 'Policy covering digital open-access content, print-on-demand issues, and special physical editions.',
		sections: [
			{
				heading: '1. Digital Open-Access Content',
				paragraphs: [
					'All standard digital issues and articles on mathaeata.org are published free of charge under an open-access model; therefore, no fees or refunds apply to online readership or author submissions.',
				],
			},
			{
				heading: '2. Physical Editions & Collector Prints',
				paragraphs: [
					'Where limited physical print editions, monographs, or exhibition catalogues are offered directly by Mathaeata, damaged or misprinted items may be returned within 14 days of delivery for a full replacement or refund.',
					'To initiate a return or report transit damage, contact editorial@mathaeata.org with your order reference and photographs of the item.',
				],
			},
		],
	},
	{
		slug: 'shipping-policy',
		code: 'DOC-07',
		title: 'Shipping Policy',
		updated: 'December 2026',
		summary: 'Digital delivery standards and international dispatch terms for print editions.',
		sections: [
			{
				heading: '1. Electronic Delivery',
				paragraphs: [
					'Mathaeata Journal (ISSN 2841-6708) is primarily an online serial publication. Electronic issues and full-text articles are delivered instantaneously via https://mathaeata.org/ upon release.',
				],
			},
			{
				heading: '2. Print & Archival Dispatch',
				paragraphs: [
					'When physical archival copies or limited print runs are dispatched, orders are processed within 5–7 business days via tracked postal or courier services across the European Union and internationally. Customs duties outside the EU remain the responsibility of the recipient.',
				],
			},
		],
	},
	{
		slug: 'accessibility-statement',
		code: 'DOC-08',
		title: 'Accessibility Statement',
		updated: 'December 2026',
		summary: 'Commitment to semantic structure, high-contrast typography, and screen-reader legibility.',
		sections: [
			{
				heading: '1. Design & Technical Standards',
				paragraphs: [
					'Mathaeata Journal is engineered with high-contrast monochrome typography, semantic HTML5 landmarks, scalable font units, and keyboard-accessible navigation aligned with WCAG 2.1 Level AA principles.',
					'Mathematical expressions and visual plates are accompanied by descriptive text summaries so that structural concepts remain accessible across assistive technologies.',
				],
			},
			{
				heading: '2. Feedback',
				paragraphs: [
					'If you encounter any barrier accessing an article, notation, or PDF file on mathaeata.org, please write to editorial@mathaeata.org and we will provide an accessible alternative promptly.',
				],
			},
		],
	},
	{
		slug: 'editorial-and-ethics-policy',
		code: 'DOC-09',
		title: 'Editorial & Publication Ethics',
		updated: 'December 2026',
		summary: 'Peer-review integrity, originality requirements, and corrections policy.',
		sections: [
			{
				heading: '1. Editorial Independence & Review',
				paragraphs: [
					'Submissions to Mathaeata Journal are evaluated solely on intellectual rigor, formal originality, and relevance to the intersection of mathematics, poetry, visual art, and constructive theory.',
					'Authors must guarantee that submitted works are original and properly attribute prior publications, datasets, and mathematical sources.',
				],
			},
			{
				heading: '2. Corrections & Archiving',
				paragraphs: [
					'If a significant factual or typographic error is identified after publication, the editorial desk issues a transparent erratum note appended to the online record.',
				],
			},
		],
	},
];
