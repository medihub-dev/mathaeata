export const ZENODO_RECORD = 'https://zenodo.org/records/';
export const DOI_RESOLVER = 'https://doi.org/';
export const LICENSE = {
	name: 'CC BY-NC-ND 4.0',
	url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
};

export type Section = 'Editorial' | 'Conversation' | 'Portfolio and Essay' | 'Poetry';

export interface Contribution {
	id: string;
	section: Section;
	title: string;
	byline: string;
	/** Slugs of contributors who have a page under /authors */
	authors: string[];
	/** Names as they appear in the citation */
	citationAuthors: string[];
	pages: string;
	description?: string;
	zenodoId?: string;
	doi?: string;
	pdfFile?: string;
	pdfSize?: string;
}

export interface Issue {
	slug: string;
	number: string;
	year: string;
	title: string;
	motto: string;
	published: string;
	publishedLabel: string;
	pageCount: number;
	description: string;
	zenodoId: string;
	doi: string;
	pdfFile: string;
	pdfSize: string;
	cover: string;
	coverAlt: string;
	coverCredit: string;
	editor: string;
	contents: Contribution[];
}

export const recordUrl = (id: string) => `${ZENODO_RECORD}${id}`;
export const doiUrl = (doi: string) => `${DOI_RESOLVER}${doi}`;
export const pdfUrl = (id: string, file: string) => `${ZENODO_RECORD}${id}/files/${file}?download=1`;
export const issueUrl = (issue: Issue) => `/issues/${issue.slug}`;

export const issues: Issue[] = [
	{
		slug: '01',
		number: '001',
		year: '2026',
		title: 'MATHAEATA, Issue 001 (2026)',
		motto: 'Mathematics is reality; notation is form.',
		published: '2026-12-31',
		publishedLabel: '31 December 2026',
		pageCount: 40,
		description:
			'Issue 001 (2026) brings together interviews, poetry, visual art and essays at the meeting point of mathematics and the arts.',
		zenodoId: '25524699',
		doi: '10.5281/zenodo.25524699',
		pdfFile: 'MATHAEATA_001_2026.pdf',
		pdfSize: '46.9 MB',
		cover: '/images/issues/mathaeata-001-cover.jpg',
		coverAlt: 'Cover of MATHAEATA Issue 001 (2026): black brush strokes forming geometric lines on white paper.',
		coverCredit: 'Cover: Fields 1 (detail), Radoslav Rochallyi, 2026',
		editor: 'Radoslav Rochallyi',
		contents: [
			{
				id: 'editorial',
				section: 'Editorial',
				title: 'Let x Be This Issue',
				byline: 'Editorial by Radoslav Rochallyi',
				authors: [],
				citationAuthors: ['Rochallyi, R.'],
				pages: '3',
			},
			{
				id: 'cioch',
				section: 'Conversation',
				title: 'Creating a Problem I Want to Solve',
				byline: 'Agnieszka Cioch in conversation with Radoslav Rochallyi',
				authors: ['cioch'],
				citationAuthors: ['Cioch, A.', 'Rochallyi, R.'],
				pages: '5-13',
				description:
					'Agnieszka Cioch in conversation with Radoslav Rochallyi about mathematics, drawing and the problems she sets for herself as an artist. With five ink drawings: Beginning of the infinity, Half of the infinity, Möbius strip, Some are hard to reach and Structure.',
				zenodoId: '25525515',
				doi: '10.5281/zenodo.25525515',
				pdfFile: 'MATHAEATA_001_2026_Cioch_Creating_a_Problem_I_Want_to_Solve.pdf',
				pdfSize: '18.3 MB',
			},
			{
				id: 'lesser',
				section: 'Conversation',
				title: 'Signal in the Noise',
				byline: 'Lawrence M. Lesser in conversation with Radoslav Rochallyi',
				authors: ['lesser'],
				citationAuthors: ['Lesser, L. M.', 'Rochallyi, R.'],
				pages: '14-18',
				description:
					'Lawrence M. Lesser in conversation with Radoslav Rochallyi about poetry, song, statistics and mathematics education. With the poem Belonging.',
				zenodoId: '25525553',
				doi: '10.5281/zenodo.25525553',
				pdfFile: 'MATHAEATA_001_2026_Lesser_Signal_in_the_Noise.pdf',
				pdfSize: '2.1 MB',
			},
			{
				id: 'christie',
				section: 'Conversation',
				title: 'The Space Within the Bounds of Constraint',
				byline: 'Marian Christie in conversation with Radoslav Rochallyi',
				authors: ['christie'],
				citationAuthors: ['Christie, M.', 'Rochallyi, R.'],
				pages: '19-25',
				description:
					'Marian Christie in conversation with Radoslav Rochallyi about constraint, Fibonacci forms and fractal structure in poetry. With the poems Cantor Dust, Voyager 1 and All is Number.',
				zenodoId: '25525557',
				doi: '10.5281/zenodo.25525557',
				pdfFile: 'MATHAEATA_001_2026_Christie_The_Space_Within_the_Bounds_of_Constraint.pdf',
				pdfSize: '5.8 MB',
			},
			{
				id: 'omahony',
				section: 'Portfolio and Essay',
				title: 'Reading the Invisible',
				byline: 'Portfolio and essay by Olivia O’Mahony',
				authors: ['omahony'],
				citationAuthors: ['O’Mahony, O.'],
				pages: '26-36',
				description:
					'A portfolio of drawings and sculpture from the Symmetrical Studies series and Architectura, followed by the essay Reading the Invisible, on spatial visualisation, geometry and reading the drawings of Leonardo da Vinci.',
				zenodoId: '25525559',
				doi: '10.5281/zenodo.25525559',
				pdfFile: 'MATHAEATA_001_2026_OMahony_Reading_the_Invisible.pdf',
				pdfSize: '16.9 MB',
			},
			{
				id: 'elmrabti',
				section: 'Poetry',
				title: 'A Lament for Linear Algebra',
				byline: 'Poetry by Jasmine Elmrabti',
				authors: ['elmrabti'],
				citationAuthors: ['Elmrabti, J.'],
				pages: '37-38',
				description: 'A poem on linear independence, span and the act of definition.',
				zenodoId: '25525582',
				doi: '10.5281/zenodo.25525582',
				pdfFile: 'MATHAEATA_001_2026_Elmrabti_A_Lament_for_Linear_Algebra.pdf',
				pdfSize: '0.7 MB',
			},
		],
	},
];

export const currentIssue = issues[0];

export function citation(c: Contribution, issue: Issue): string {
	const names = c.citationAuthors;
	const who = names.length > 1 ? `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}` : names[0];
	const link = c.doi ? doiUrl(c.doi) : doiUrl(issue.doi);
	return `${who} (${issue.year}). ${c.title}. MATHAEATA, ${issue.number}, ${c.pages}. ISSN 2841-6708. ${link}`;
}

export function issueCitation(issue: Issue): string {
	return `Rochallyi, R. (Ed.). (${issue.year}). MATHAEATA, Issue ${issue.number}. ISSN 2841-6708. ${doiUrl(issue.doi)}`;
}

/** Contributions in any issue that list the given author slug */
export function contributionsBy(slug: string) {
	return issues.flatMap((issue) =>
		issue.contents.filter((c) => c.authors.includes(slug)).map((c) => ({ issue, contribution: c })),
	);
}
