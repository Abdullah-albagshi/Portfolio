import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import type { Snippet } from '@/content/snippets';

type ScreenProps = {
	image: StaticImageData;
	alt?: string;
	sizes: string;
	/** Only the shape, for the blurred backdrop */
	ghost?: boolean;
	preload?: boolean;
	style?: CSSProperties;
	depth?: number;
};

const ratio = ({ width, height }: StaticImageData) => `${width} / ${height}`;

export const Phone = ({ image, alt = '', sizes, ghost, preload, style, depth }: ScreenProps) => (
	<div className='phone' style={style} data-depth={depth}>
		{!ghost && <Image src={image} alt={alt} sizes={sizes} preload={preload} loading={preload ? undefined : 'eager'} />}
	</div>
);

export const Browser = ({ image, alt = '', sizes, ghost, preload, style, depth }: ScreenProps) => (
	<div className='browser' style={{ aspectRatio: ratio(image), ...style }} data-depth={depth}>
		{!ghost && <Image src={image} alt={alt} sizes={sizes} preload={preload} loading={preload ? undefined : 'eager'} />}
	</div>
);

const TOKENS =
	/(\/\*\*?[\s\S]*?\*\/|\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|\b(export|async|function|const|return|await|if|for|of|new|throw|try|catch|null|true|false)\b/g;

const highlight = (source: string) => {
	const parts: ReactNode[] = [];
	let end = 0;
	for (const match of source.matchAll(TOKENS)) {
		parts.push(source.slice(end, match.index));
		parts.push(
			<span key={match.index} className={match[1] ? 'comment' : match[2] ? 'string' : 'keyword'}>
				{match[0]}
			</span>,
		);
		end = match.index + match[0].length;
	}
	return [...parts, source.slice(end)];
};

export const Code = ({
	snippet,
	ghost,
	style,
	depth,
}: {
	snippet: Snippet;
	ghost?: boolean;
	style?: CSSProperties;
	depth?: number;
}) => (
	<div className='code' style={ghost ? { aspectRatio: '1.2', ...style } : style} data-depth={depth}>
		{!ghost && (
			<>
				<b>{snippet.file}</b>
				<pre>{highlight(snippet.source)}</pre>
			</>
		)}
	</div>
);
