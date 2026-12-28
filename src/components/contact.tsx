import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { reducedMotion } from '@/lib/motion';
import { ElasticWords } from './elastic-words';

gsap.registerPlugin(useGSAP);

function CopyEmail() {
	const [label, setLabel] = useState('Copy my email');
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(profile.email);
			setLabel('Email copied');
		} catch {
			setLabel('Select the email above to copy it');
		}
		setTimeout(() => setLabel('Copy my email'), 2500);
	};
	return (
		<button type='button' aria-live='polite' onClick={copy}>
			{label}
		</button>
	);
}

export function Contact({ active }: { active: boolean }) {
	const reach = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			if (!active || reducedMotion()) return;
			gsap.from('.ask, .way, .links > *', {
				y: 40,
				opacity: 0,
				duration: 0.9,
				delay: 0.5,
				stagger: 0.06,
				ease: 'expo.out',
				clearProps: 'transform,opacity',
			});
		},
		{ dependencies: [active], scope: reach, revertOnUpdate: true },
	);

	return (
		<section className='sheet contact' aria-label='Contact' tabIndex={-1} inert={!active}>
			<div className='talk'>
				<ElasticWords words={['Let’s', 'talk']} active={active} />
				<div ref={reach}>
					<p className='ask'>Have a project, a role or a question? Send me a message.</p>
					<div className='ways'>
						<a className='way whatsapp' href={profile.whatsapp} target='_blank' rel='noopener noreferrer'>
							<b>WhatsApp</b>
							<span>Start a chat</span>
						</a>
						<a className='way' href={`mailto:${profile.email}`}>
							<b>Email</b>
							<span>{profile.email}</span>
						</a>
					</div>
					<div className='links'>
						<CopyEmail />
						<a href={profile.cv} target='_blank'>
							My CV
						</a>
						<a href={profile.linkedin} target='_blank' rel='noopener noreferrer'>
							LinkedIn
						</a>
						<a href={profile.github} target='_blank' rel='noopener noreferrer'>
							GitHub
						</a>
						<span>{profile.place}</span>
					</div>
				</div>
			</div>
		</section>
	);
}
