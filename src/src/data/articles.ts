export type Rubric =
	| 'Poetry'
	| 'STEM Essays & Studies'
	| 'Visual Art & Sculpture'
	| 'Formal Creation';

export interface ArticleItem {
	slug: string;
	issue: string;
	year: string;
	rubric: Rubric;
	title: string;
	subtitle?: string;
	author: string;
	affiliation?: string;
	pages: string;
	doiOrId: string;
	summary: string;
	formula?: string;
	body: string[];
}

export const articles: ArticleItem[] = [
	{
		slug: 'boundary-condition-and-recurrence',
		issue: 'Issue 01',
		year: '2026',
		rubric: 'Poetry',
		title: 'Boundary Condition & Recurrence',
		subtitle: 'Three equational poems on limits, remainder, and incomplete closure',
		author: 'Radoslav Rochallyi',
		affiliation: 'Independent Researcher & Poet',
		pages: 'pp. 04–11',
		doiOrId: 'MJ-01-2026-001',
		summary:
			'A sequence of formal poems treating division with remainder, continued fractions, and vertical alignment as structural carriers of human tension.',
		formula: 'φ = 1 + 1 / (1 + 1 / (1 + 1 / …)) ≈ 1.618034',
		body: [
			'17 : 5 = 3, remainder 2. 29 : 9 = 3, remainder 2. 11 : 3 = 3, remainder 2. 23 : 7 = 3, remainder 2. What cannot be absorbed into whole integer symmetry remains as two irreducible units: You and Me.',
			'Extended indefinitely, the continued fraction approaches the golden ratio φ ≈ 1.618, yet every finite stage produces a ratio of consecutive Fibonacci integers that nears the limit without ever arriving. Is not achieving the goal the very definition of a process?',
			'In mathematical poetry, notation is never decorative ornament. When an equation is transposed into verse, it may cease to hold as a classical identity while remaining fully embedded within mathematical relations—disclosing how constraint sharpens semantic friction.',
		],
	},
	{
		slug: 'relations-determinism-and-visible-notation',
		issue: 'Issue 01',
		year: '2026',
		rubric: 'STEM Essays & Studies',
		title: 'Relations, Determinism, and Visible Notation',
		subtitle: 'On the ontology of mathematical structure in aesthetic making',
		author: 'Radoslav Rochallyi',
		affiliation: 'Editorial Board, Mathaeata Journal',
		pages: 'pp. 12–23',
		doiOrId: 'MJ-01-2026-002',
		summary:
			'An inquiry into why every object, thought, and artwork is constituted by mathematical relations, and how making notation visible becomes a deliberate aesthetic choice.',
		formula: '∀x ∈ Work : R(x) ⊆ Reality',
		body: [
			'Every object, thought, action, and work of art exists within mathematical relations. Just as the physical paper on which a poem is printed cannot exist outside geometry and physics, no poem or sculpture stands outside mathematics.',
			'We must distinguish between the mathematical nature of a work and the mathematics it makes visible. A painting or poem does not become more mathematical simply because it displays a recognizable formula; rather, disclosing notation is an aesthetic decision about how underlying relations are brought to perception.',
			'Every creative process is determined, including the author’s sequence of choices. Determinism here does not imply that the maker foresees the outcome—an author’s knowledge of the relations governing a work is always partial, and strict rules routinely generate unforeseen forms.',
		],
	},
	{
		slug: 'cantor-drift-and-ouroboros-studies',
		issue: 'Issue 01',
		year: '2026',
		rubric: 'Visual Art & Sculpture',
		title: 'The Cantor Drift & Ouroboros Studies',
		subtitle: 'Order created by subtraction and interrupted geometric closure on canvas',
		author: 'Visual & Spatial Desk',
		affiliation: 'Mathaeata Curatorial Archive',
		pages: 'pp. 24–33',
		doiOrId: 'MJ-01-2026-003',
		summary:
			'Visual documentation and structural analysis of recursive middle-third subtraction and broken circular arcs in mixed-media works.',
		formula: 'Cₙ = Cₙ₋₁ \\ ⋃ ((3k + 1)/3ⁿ, (3k + 2)/3ⁿ)',
		body: [
			'In The Cantor Drift (2026, acrylic and oil pastel on canvas), a solid horizontal band is repeatedly reduced by removing its middle third across successive iterations. What emerges is order created by subtraction—presence articulated through systematic absence.',
			'Beneath this strict recursive foreground lies a noisy field of intersecting colored vectors, posing a central structural question: how does a precise formal rule preserve its identity when situated over drift, material grain, and chance?',
			'Similarly, in Ouroboros Study No. 3, a painted arc establishes the expectation of complete circular closure before stopping short, leaving an open gap where the ends would meet. Structural interruption transforms a closed loop into an active question.',
		],
	},
	{
		slug: 'taxonomy-of-mathematical-poetry',
		issue: 'Issue 01',
		year: '2026',
		rubric: 'STEM Essays & Studies',
		title: 'A Structural Taxonomy of Mathematical Poetry',
		subtitle: 'From algebraic vectors and matrix stanzas to topological and set-theoretic forms',
		author: 'Radoslav Rochallyi',
		affiliation: 'STEM & Poetics Section',
		pages: 'pp. 34–45',
		doiOrId: 'MJ-01-2026-004',
		summary:
			'A systematic classification mapping pure mathematical disciplines—algebra, calculus, analysis, topology, number theory, and logic—onto concrete poetic operations.',
		formula: '∃x (youth(x) ∧ ∀y (P(y) → Q(x, y)))',
		body: [
			'Classifying mathematical poetry according to branches of pure mathematics clarifies how formal rules govern poetic space. In Algebraic Poetry, vectors assign magnitude and direction to semantic units, while matrices replace classical stanzas with multi-dimensional relational grids.',
			'In Calculus and Analysis Poetry, derivatives model the rate of emotional or semantic change near an initial state, whereas Fourier series and limit notations frame recurrence, asymptotic approach, and boundary behavior.',
			'In Number Theory and Logic Poetry, sequences such as the golden ratio (1 / 6 / 1 / 8 / 0 / 3 / 4) constrain syllable or word counts, while atomic and axiomatic statements eliminate syntactic ambiguity in favor of declarative precision.',
		],
	},
	{
		slug: 'atlas-of-formal-operations',
		issue: 'Issue 01',
		year: '2026',
		rubric: 'Formal Creation',
		title: 'Atlas of Formal Operations in Making',
		subtitle: 'Field manual on accumulation, omission, piecewise branching, and inscription',
		author: 'Formal Creation Workshop',
		affiliation: 'Mathaeata Laboratory',
		pages: 'pp. 46–54',
		doiOrId: 'MJ-01-2026-005',
		summary:
			'Practical compositional protocols translating mathematical operations—baseline and drift, omission in 3×3 arrays, and gesso overpainting—into cross-media practice.',
		formula: 'V_result = V(Baseline) + ∫₀¹ y(t) dt',
		body: [
			'Accumulation & Drift: Establish a fixed baseline—whether a 20 mm drawn segment or an invariant opening phrase—and introduce controlled increments (+1 mm, +2 mm, +3 mm) across steps so gradual deviation becomes measurable.',
			'Omission & Boundary: In a three-by-three array of marks, leaving the central position empty makes the surrounding eight marks define an active void. Conversely, starting strokes at irregular coordinates while terminating them along a single un-drawn vertical line renders the boundary visible solely through alignment.',
			'Inscription & Partial Legibility: Drawing mathematical and invented signs in ink, covering them with wet gesso, and working the surface with rollers creates a stratified field where certain operators remain sharp while others recede into faint structural traces.',
		],
	},
	{
		slug: 'freedom-within-deterministic-structures',
		issue: 'Issue 01',
		year: '2026',
		rubric: 'STEM Essays & Studies',
		title: 'Sovereignty Within Constraint: Freedom in Deterministic Systems',
		subtitle: 'Hermeneutics of precision and the poet as architect and saboteur',
		author: 'Editorial & Theory Desk',
		affiliation: 'Mathaeata Journal',
		pages: 'pp. 55–62',
		doiOrId: 'MJ-01-2026-006',
		summary:
			'Examining how strict formal systems act not as prisons of expression, but as resonant chambers that compel vertical depth and interpretive openness.',
		formula: 'System(Closed) ⇒ Meaning(Open)',
		body: [
			'Popular intuition opposes freedom to constraint, assuming rules diminish creative agency. Yet historical forms—from the sonnet to algorithmic and fractal poetics—demonstrate that constraint eliminates redundancy and forces vertical depth of choice.',
			'We call this the hermeneutics of precision: a poem governed by a deterministic rule is closed as a formal system yet open as a field of meaning. Because readers recognize the underlying rule, reading becomes an active epistemic reconstruction.',
			'Ultimately, creative sovereignty lies not only in constructing the formal law, but in knowing precisely when to introduce an asymmetry or rupture. The maker operates simultaneously as architect and saboteur.',
		],
	},
];
