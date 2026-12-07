export type Rubric =
	| 'Editor’s Notes'
	| 'Philosophy of Making'
	| 'Visual & Formal Notes'
	| 'Call for Discussion';

export interface ArticleItem {
	slug: string;
	status: string;
	year: string;
	rubric: Rubric;
	title: string;
	subtitle?: string;
	author: string;
	affiliation?: string;
	docId: string;
	summary: string;
	formula?: string;
	body: string[];
}

export const articles: ArticleItem[] = [
	{
		slug: 'boundary-condition-and-recurrence',
		status: 'About & Editor’s Notes',
		year: '2026',
		rubric: 'Editor’s Notes',
		title: 'Boundary Condition & Recurrence',
		subtitle: 'Editor’s note on division with remainder, continued fractions, and incomplete closure',
		author: 'Radoslav Rochallyi',
		affiliation: 'Editor, Mathaeata Journal',
		docId: 'MJ-NOTE-001',
		summary:
			'Editor’s note examining division with remainder, continued fractions, and vertical alignment as structural carriers of tension ahead of Issue 01.',
		formula: 'φ = 1 + 1 / (1 + 1 / (1 + 1 / …)) ≈ 1.618034',
		body: [
			'17 : 5 = 3, remainder 2. 29 : 9 = 3, remainder 2. 11 : 3 = 3, remainder 2. 23 : 7 = 3, remainder 2. What cannot be absorbed into whole integer symmetry remains as two irreducible units: You and Me.',
			'Extended indefinitely, the continued fraction approaches the golden ratio φ ≈ 1.618, yet every finite stage produces a ratio of consecutive Fibonacci integers that nears the limit without ever arriving. Is not achieving the goal the very definition of a process?',
			'In mathematical poetry, notation is never decorative ornament. When an equation is transposed into verse, it may cease to hold as a classical identity while remaining embedded within mathematical relations.',
		],
	},
	{
		slug: 'relations-determinism-and-visible-notation',
		status: 'Philosophy of Making',
		year: '2026',
		rubric: 'Philosophy of Making',
		title: 'Relations, Determinism, and Visible Notation',
		subtitle: 'Thoughts from the editor on mathematical relations and aesthetic disclosure',
		author: 'Radoslav Rochallyi',
		affiliation: 'Editor, Mathaeata Journal',
		docId: 'MJ-PHIL-002',
		summary:
			'Foundational note on why every object, thought, and artwork is constituted by mathematical relations, and why making notation visible is an aesthetic choice.',
		formula: '∆ = R(x) ⊆ Reality',
		body: [
			'Every object, thought, action, and work of art exists within mathematical relations. Just as the physical paper on which a poem is written cannot exist outside geometry and physics, no poem or sculpture stands outside mathematics.',
			'We distinguish between the mathematical nature of a work and the mathematics it makes visible. A painting or poem does not become more mathematical simply because it displays a recognizable formula; disclosing notation is an aesthetic decision.',
			'Every process is determined, including the author’s sequence of choices. Determinism here does not mean foreseeing the outcome—an author’s knowledge of the relations governing a work is always partial.',
		],
	},
	{
		slug: 'cantor-drift-and-ouroboros-studies',
		status: 'About & Visual Notes',
		year: '2026',
		rubric: 'Visual & Formal Notes',
		title: 'The Cantor Drift & Ouroboros Studies',
		subtitle: 'Notes on order created by subtraction and interrupted geometric closure',
		author: 'Radoslav Rochallyi',
		affiliation: 'Editor, Mathaeata Journal',
		docId: 'MJ-NOTE-003',
		summary:
			'Editorial notes on recursive middle-third subtraction and broken circular arcs in mixed-media studies.',
		formula: 'Cₙ = Cₙ₋₁ \\ ⋃ ((3k + 1)/3ⁿ, (3k + 2)/3ⁿ)',
		body: [
			'In The Cantor Drift (2026, acrylic and oil pastel on canvas), a band is repeatedly reduced by removing its middle third across successive iterations. What emerges is order created by subtraction—presence shaped by absence.',
			'Beneath this recursive foreground lies a field of intersecting colored lines suggesting drift, noise, and direction, raising the question of how a precise rule holds its identity amid chance.',
			'In Ouroboros Study No. 3, a painted arc suggests a circle yet leaves an open gap where the ends would meet—turning closure into an open question.',
		],
	},
	{
		slug: 'taxonomy-of-mathematical-poetry',
		status: 'About & Theory',
		year: '2026',
		rubric: 'Philosophy of Making',
		title: 'A Structural Taxonomy of Mathematical Poetry',
		subtitle: 'Mapping algebraic, calculus, analytic, geometric, number-theoretic, and logic forms',
		author: 'Radoslav Rochallyi',
		affiliation: 'Editor, Mathaeata Journal',
		docId: 'MJ-PHIL-004',
		summary:
			'Overview of how pure mathematical branches—algebra, calculus, analysis, geometry, number theory, and logic—inform formal poetic structures.',
		formula: '∃x (youth(x) ∧ ∀y (P(y) → Q(x, y)))',
		body: [
			'Mapping mathematical poetry by branches of pure mathematics clarifies how formal rules operate on poetic material: vectors and matrices organize relational space, while derivatives, integrals, and limits model change and approach.',
			'Number-theoretic sequences—such as the golden ratio digits 1 / 6 / 1 / 8 / 0 / 3 / 4—can govern line or syllable counts, while atomic and axiomatic statements test declarative clarity and logical consequence.',
			'These notes serve as an open conceptual map for contributors preparing work for upcoming issues.',
		],
	},
	{
		slug: 'atlas-of-formal-operations',
		status: 'Call for Discussion',
		year: '2026',
		rubric: 'Call for Discussion',
		title: 'Open Discussion: Formal Operations & Making',
		subtitle: 'Invitation to debate accumulation, omission, piecewise rules, and notation as gesture',
		author: 'Editorial Desk',
		affiliation: 'Mathaeata Journal',
		docId: 'MJ-DISC-005',
		summary:
			'Open call for discussion on compositional operations—baseline and drift, omission in 3×3 grids, gesso overpainting—and how readers and makers test them.',
		formula: 'V_result = V(Baseline) + ∫₀¹ y(t) dt',
		body: [
			'How do formal operations behave when moved from a mathematical expression into a poem, a drawing, or a physical object? We open this discussion ahead of Issue 01.',
			'Topics open for response and debate: (1) accumulation and drift over a fixed baseline, (2) omission and boundary alignment without a drawn border, and (3) partial legibility when ink inscriptions are worked beneath wet gesso.',
			'Send reflections, responses, or working notes for continuous evaluation to mathaeata.submissions@gmail.com.',
		],
	},
	{
		slug: 'freedom-within-deterministic-structures',
		status: 'Call for Discussion',
		year: '2026',
		rubric: 'Call for Discussion',
		title: 'Open Discussion: Determinism, Constraint, and Creative Rupture',
		subtitle: 'Where does formal structure end and creative freedom or deliberate break begin?',
		author: 'Radoslav Rochallyi',
		affiliation: 'Editor, Mathaeata Journal',
		docId: 'MJ-DISC-006',
		summary:
			'Discussion prompt on the hermeneutics of precision, deterministic rules, and the moment when an author or system breaks a rule.',
		formula: '∆ = Architect + Saboteur',
		body: [
			'Does a strict rule limit creative freedom, or does a chosen constraint create a sharper field for decision and meaning? We invite essays, replies, and critical notes on this tension.',
			'A system closed in its rule can remain open in how readers interpret and reconstruct its structure—yet there is also the decisive moment when structure is deliberately broken.',
			'Contributions are evaluated on a rolling basis at mathaeata.submissions@gmail.com.',
		],
	},
];
