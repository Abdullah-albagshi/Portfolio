import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Art as ArtContent } from '@/content/projects';
import { Browser, Code, Phone } from './screens';

const place = (left: number, top: number, rotate: number) => ({
	style: { left: `${left}%`, top: `${top}%`, rotate: `${rotate}deg` },
	depth: ((left % 7) + 3) / 10,
});

/** The tilted screens on a cover. The blurred backdrop repeats them as plain shapes. */
export function Art({ art, index, ghost }: { art: ArtContent; index: number; ghost?: boolean }) {
	const shared = { ghost, sizes: '(max-width: 760px) 60vw, 40vw' };
	const colors = {
		'--cover': `var(--${ghost ? 'ground' : 'cover'}-${index})`,
		'--shape': `var(--shape-${index})`,
	} as CSSProperties;
	return (
		<div className='art' style={colors}>
			<div className='layers'>
				{art.kind === 'phones' &&
					art.images.map((image, i, { length }) => (
						<Phone
							key={image.src}
							image={image}
							{...shared}
							sizes='(max-width: 760px) 32vw, 15vw'
							{...place(length > 3 ? 4 + i * 23 : 8 + i * 30, i % 2 ? 3 : 22, 10)}
						/>
					))}
				{art.kind === 'screens' && (
					<>
						<Browser image={art.images[0]} {...shared} {...place(34, 2, -8)} />
						<Browser image={art.images[1]} {...shared} {...place(5, 30, -8)} />
					</>
				)}
				{art.kind === 'full' && !ghost && (
					<Image className='full' src={art.image} alt='' sizes='100vw' loading='eager' />
				)}
				{art.kind === 'code' && (
					<>
						<Code snippet={art.snippets[0]} ghost={ghost} {...place(44, 40, -8)} />
						<Code snippet={art.snippets[1]} ghost={ghost} {...place(6, 10, -8)} />
					</>
				)}
			</div>
		</div>
	);
}
