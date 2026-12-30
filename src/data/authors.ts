export interface Author {
	slug: string;
	name: string;
	sortName: string;
	photo: string;
	photoCredit?: string;
	website?: string;
	/** Biography exactly as printed in the journal */
	bio: string;
}

export const authors: Author[] = [
	{
		slug: "cioch",
		name: "Agnieszka Cioch",
		sortName: "Cioch",
		photo: "/images/authors/cioch.jpg",
		photoCredit: "Beata Czarkowska",
		bio: "Agnieszka Cioch is a Polish-born visual artist. A graduate of Mathematics at the Warsaw University of Technology and Painting at the Academy of Fine Arts in Warsaw, Erasmus Scholarship in Greece at the ASFA – Academy of Fine Arts in Athens and in Italy at the Accademia di Belle Arti di Ravenna. Mosaic Art teacher in the Postgraduate Studies in Interior Design at the Academy of Fine Arts in Warsaw. Finalist of the Eibisch Painting Competition in 2021 and received a scholarship from the Polish Ministry of Culture and National Heritage for 2023. A member of the FRINGE Warsaw community. Currently lives and works in Warsaw. Her work explores the observation of everyday life and the absurdity of existence. Works with drawing, painting and mosaic.",
	},
	{
		slug: "lesser",
		name: "Lawrence M. Lesser",
		sortName: "Lesser",
		photo: "/images/authors/lesser.jpg",
		photoCredit: "Lauren Davis",
		website: "https://larrylesser.com",
		bio: "Lawrence Lesser is a Professor in the Mathematical Sciences Department and a Distinguished Teaching Professor at The University of Texas at El Paso, where he is in his 23rd year. He is drawn to connect mathematics and statistics to poetry, song, philosophy, religion, humor and culture. More than 90 of his mathematical poems have been published, in venues including Bridges, The Mathematical Intelligencer, and Journal of Humanistic Mathematics. His poems and songs are part of a wider effort to humanize STEM classes and replace anxiety with joy. He is an ASA Fellow, received the Waller Distinguished Teaching Career Award from the American Statistical Association, and has published 142 peer-reviewed papers in statistics and mathematics education. More at LarryLesser.com.",
	},
	{
		slug: "christie",
		name: "Marian Christie",
		sortName: "Christie",
		photo: "/images/authors/christie.jpg",
		website: "https://marianchristiepoetry.net",
		bio: "Marian Christie is from Harare, Zimbabwe. She wrote poetry from an early age, finding inspiration in the southern African landscape. At university she majored in mathematics. She taught at schools in the Middle East and Scotland, while continuing to pursue studies in classical languages, astronomy and creative writing. Now retired, she lives in southeast England. Publications include three books of poetry with Penteract Press – “Fractal Poems” (2021), “Triangles” (2023) and “Sky, Earth, Other” (2024) – and a collection of essays, “From Fibs to Fractals: exploring mathematical forms in poetry”, originally published by Beir Bua Press in 2021 and available as a free download from Marian’s website marianchristiepoetry.net. Together with Samantha Rumbidzai Vazhure, Marian is co-editor of the Carnelian Heart Press anthology “Tesserae: a mosaic of poems by Zimbabwean women” (2023). She continues to support the work of the press in publishing and promoting Zimbabwean authors.",
	},
	{
		slug: "omahony",
		name: "Olivia O’Mahony",
		sortName: "O’Mahony",
		photo: "/images/authors/omahony.jpg",
		photoCredit: "Olivia O’Mahony",
		bio: "Olivia O’Mahony is an Irish visual artist, researcher and art educator whose practice explores the relationships between mathematics, science and visual art. She holds a BA (Hons) in Fine Art and a Higher Diploma in Art Education from Crawford College of Art and Design, and an MA in Modern and Contemporary Art History from University College Cork (UCC). She has an established history of exhibiting nationally and internationally, including exhibitions across Europe and with the American Mathematical Society. She began exhibiting with Bridges, an international conference exploring the connections between mathematics and the arts, in 2016. Her most recent exhibition was at the University of Galway as part of Bridges 2026. Her ongoing series, Symmetrical Studies, investigates proportion, symmetry, geometry and the relationship between two-dimensional and three-dimensional forms. Her research draws on a wide range of sources, including the drawings of Leonardo da Vinci, the scientific writings of Stephen Hawking and, more recently, the sound experiments of Ernst Chladni. She is particularly interested in visual language and how drawing, spatial visualisation and visual memory can help us recognise connections across different disciplines. Through her artistic practice and research, she seeks to encourage others to read images more closely and explore their potential as a means of discovery and understanding. She teaches Art, Craft and Design at secondary level in County Cork, Ireland.",
	},
	{
		slug: "elmrabti",
		name: "Jasmine Elmrabti",
		sortName: "Elmrabti",
		photo: "/images/authors/elmrabti.jpg",
		photoCredit: "Reynel Rivera",
		bio: "Jasmine Elmrabti studies physics and mathematics at the University of North Carolina at Chapel Hill. She has served as Vice President, Foundations Seminar Chair, and Outreach Chair of the UNC Society of Physics Students and founded the Natural Philosophy Initiative, focused on enriching efforts to bring physics, mathematics, and their philosophical foundations to K-12 youth and the public. In 2024, she studied poetic form under scholarship with the Redbud Writing Project and has since sought to understand mathematical content by its means. Jasmine is interested in the intersection of language and mathematics, mathematical physics, quantum theory, and all possible philosophical inquiry therein.",
	},
];

export const authorsAlphabetical = [...authors].sort((a, b) => a.sortName.localeCompare(b.sortName, "en"));

export const authorBySlug = (slug: string) => authors.find((a) => a.slug === slug);
