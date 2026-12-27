import sprite from '@/images/skills.svg';

/** The logo's name in the sprite: "Next.js" is `nextjs`, "C#" is `csharp`. */
const logo = (skill: string) =>
	skill
		.toLowerCase()
		.replace('#', 'sharp')
		.replace(/[^a-z]/g, '');

export const SkillLogo = ({ name }: { name: string }) => (
	<svg aria-hidden='true'>
		<use href={`${sprite.src}#${logo(name)}`} />
	</svg>
);

export function SkillList({ skills }: { skills: string[] }) {
	return (
		<ul>
			{skills.map((skill) => (
				<li key={skill}>
					<SkillLogo name={skill} />
					<span>{skill}</span>
				</li>
			))}
		</ul>
	);
}
