import sprite from '@/images/skills.svg';

/** The logo's name in the sprite: "Next.js" is `nextjs`, "C#" is `csharp`. */
const logo = (skill: string) =>
	skill
		.toLowerCase()
		.replace('#', 'sharp')
		.replace(/[^a-z]/g, '');

export function SkillList({ skills, small = false }: { skills: string[]; small?: boolean }) {
	return (
		<ul className={small ? 'small' : undefined}>
			{skills.map((skill) => (
				<li key={skill}>
					<svg aria-hidden='true'>
						<use href={`${sprite.src}#${logo(skill)}`} />
					</svg>
					<span>{skill}</span>
				</li>
			))}
		</ul>
	);
}
