export const profile = {
	first: 'Abdullah',
	last: 'Albagshi',
	role: 'Full stack developer',
	intro:
		'I build web apps end to end, from the database to the screen. Developer since 2021, first at stc and now at Tatweer Educational Technologies.',
	place: 'Riyadh, Saudi Arabia',
	email: 'abdullah.albagshi@gmail.com',
	whatsapp: `https://wa.me/966535287489?text=${encodeURIComponent("Hi Abdullah! I saw your portfolio and I'd love to talk.")}`,
	cv: '/Abdullah-Albagshi-CV.pdf',
	linkedin: 'https://www.linkedin.com/in/abdullah-albagshi/',
	github: 'https://github.com/Abdullah-albagshi',
};

export const fullName = `${profile.first} ${profile.last}`;

/** `main` is the short list on the first screen, `more` joins it in the full list below. */
export const skills = {
	front: {
		title: 'Front end',
		main: ['TypeScript', 'React', 'Next.js', 'Angular', 'Redux', 'Tailwind CSS'],
		more: ['JavaScript', 'React Query', 'Zustand', 'shadcn/ui', 'Sass', 'Bootstrap'],
	},
	back: {
		title: 'Back end',
		main: ['Node.js', 'NestJS', '.NET Core', 'PostgreSQL', 'MongoDB', 'Supabase'],
		more: ['C#', 'Express', 'Prisma', 'SQL'],
	},
	tools: {
		title: 'Tools',
		main: ['Git', 'Figma', 'Jest', 'Vitest', 'webpack'],
		more: [],
	},
};

type Job = { title: string; company: string; years: string; text?: string; built?: { title: string; text: string }[] };

export const jobs: Job[] = [
	{
		title: 'Senior Frontend Developer',
		company: 'Tatweer Educational Technologies',
		years: 'December 2025 to now',
		text: 'Working on Education Gate, the one portal for Ministry of Education services, used by students, parents, teachers and staff. Builds student services such as courses, registration and service guides, and reviews teammates’ code.',
	},
	{
		title: 'Senior Frontend Developer',
		company: 'stc',
		years: '2021 to 2025',
		text: 'Joined as a frontend developer and became senior in 2024. Built React features, payments among them, alongside mobile, microservices and design teams, and mentored new colleagues.',
		built: [
			{
				title: 'Design-to-code generator',
				text: 'A TypeScript tool that turns Figma designs into React components. It cut development time by 30%.',
			},
			{
				title: 'Robo Engine',
				text: 'A platform for designing and generating enterprise applications, from workflows to microservices and APIs.',
			},
			{
				title: 'Customer Experience Portal',
				text: 'The rebuild of stc Business, with a new identity, interface and features. It is live for stc business customers.',
			},
		],
	},
	{
		title: '.NET bootcamp',
		company: 'Tuwaiq, SAFCSP',
		years: '2021',
		text: 'Full-time training in .NET Core and frontend.',
	},
	{
		title: 'Web Development Intern',
		company: 'Ministry of Communications and Information Technology',
		years: 'Summer 2020',
	},
];

export const studies = [
	{ title: 'BSc Computer Science', text: 'Prince Sattam bin Abdulaziz University, 2016 to 2020' },
	{ title: 'Front End Nanodegree', text: 'Udacity, 2021' },
	{ title: 'Python Full Stack certificate', text: 'Ministry of Communications and Information Technology, 2021' },
	{ title: 'Website Development certificate', text: 'Ministry of Communications and Information Technology, 2020' },
];
