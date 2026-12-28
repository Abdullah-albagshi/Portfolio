import { profile } from '@/content/profile';

export const ContactButtons = () => (
	<div className='actions'>
		<a className='button whatsapp' href={profile.whatsapp} target='_blank' rel='noopener noreferrer'>
			WhatsApp<span className='wide-only'>&nbsp;me</span>
		</a>
		<a className='button' href={`mailto:${profile.email}`}>
			Email<span className='wide-only'>&nbsp;me</span>
		</a>
		<a className='button cv' href={profile.cv} target='_blank'>
			My CV
		</a>
	</div>
);
