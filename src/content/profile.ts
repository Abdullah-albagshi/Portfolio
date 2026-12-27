export const profile = {
	first: 'Abdullah',
	last: 'Albagshi',
	role: 'Full stack developer',
	work: 'Building Education Gate at Tatweer, after nearly four years at stc',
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

/**
 * `main` is the short list on the first screen and the large one in the skills section, `more` is the smaller one below it.
 * Every skill needs a logo in `src/images/skills.svg`, named after it (see `skill-list.tsx`).
 */
export const skills = {
	front: {
		title: 'Front end',
		main: ['TypeScript', 'React', 'Next.js', 'Angular', 'Redux', 'Tailwind CSS'],
		more: [
			'Design system',
			'Micro frontends',
			'JavaScript',
			'React Query',
			'Zustand',
			'React Hook Form',
			'Zod',
			'TanStack Table',
			'React Router',
			'shadcn/ui',
			'GSAP',
			'Motion',
			'Sass',
			'Bootstrap',
		],
	},
	back: {
		title: 'Back end',
		main: ['Node.js', 'NestJS', '.NET Core', 'PostgreSQL', 'MongoDB', 'Supabase'],
		more: ['C#', 'Express', 'Prisma', 'SQL'],
	},
	tools: {
		title: 'Tools',
		main: ['Git', 'Figma', 'Vite', 'Jest', 'Vitest', 'MSW', 'Firebase'],
		more: [],
	},
};

type Job = { title: string; company: string; years: string; text?: string; built?: { title: string; text: string }[] };

export const jobs: Job[] = [
	{
		title: 'Senior Frontend Developer',
		company: 'Tatweer Educational Technologies',
		years: 'Dec 2025 to now',
		text: 'Working on Education Gate, the one portal for Ministry of Education services, used by students, parents, teachers and staff, and on the back office behind it.',
		built: [
			{
				title: 'Team leadership',
				text: 'Acting team lead and vice lead, guiding the frontend work and reviewing the team’s code.',
			},
			{
				title: 'Design system',
				text: 'Maintaining the shared React components and the Streamline icon set, so every screen looks and works the same way.',
			},
			{
				title: 'Mock API system',
				text: 'Created it with MSW, so development keeps going when the VPN or the APIs are down.',
			},
			{
				title: 'Product analytics',
				text: 'Added Firebase tracking, including funnels that show where users drop off.',
			},
		],
	},
	{ title: 'Senior Frontend Developer', company: 'HUMAIN', years: 'Sep to Dec 2025' },
	{
		title: 'Senior Frontend Developer',
		company: 'stc',
		years: 'Nov 2021 to Sep 2025',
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
		years: 'Apr to Nov 2021',
		text: 'Full-time training in .NET Core and frontend.',
	},
	{
		title: 'Web Development Intern',
		company: 'Ministry of Communications and Information Technology',
		years: 'Jun to Aug 2020',
	},
];

export const studies = [
	{ title: 'BSc Computer Science', school: 'Prince Sattam bin Abdulaziz University', years: '2016 to 2020' },
	{ title: 'Front End Nanodegree', school: 'Udacity', years: '2021' },
	{
		title: 'Python Full Stack certificate',
		school: 'Ministry of Communications and Information Technology',
		years: '2021',
	},
	{
		title: 'Website Development certificate',
		school: 'Ministry of Communications and Information Technology',
		years: '2020',
	},
];
