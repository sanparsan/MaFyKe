import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build
export default defineConfig({
	markdown: {
		remarkPlugins: [remarkMath],
		rehypePlugins: [rehypeKatex],
	},
	integrations: [
		starlight({
			title: 'MaFyKe',
			logo: {
				src: './src/assets/mafyke-logo.svg',
				alt: 'MaFyKe logotyp',
				replaceTitle: true,
			},
			favicon: '/mfk-favicon.svg', // eller './src/assets/favicon.svg'
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Svenska',
					lang: 'sv',
				},
			},
			tableOfContents: false,
			routeMiddleware: './src/routeData.ts',

			head: [
					{
						tag: 'script',
						content: `
							if (localStorage.getItem('starlight-theme') !== 'light') {
								localStorage.setItem('starlight-theme', 'dark');
								document.documentElement.dataset.theme = 'dark';
							}
						`,
					},
			],

			components: {
				PageTitle: './src/components/PageHeaderWithPrereqs.astro',
				SocialIcons: './src/components/HeaderLinks.astro',
				Hero: './src/components/CustomHero.astro',
				ThemeSelect: './src/components/ThemeToggle.astro',
			},
			social: [
				{
					label: 'GitHub',
					icon: 'github',
					href: 'https://github.com/sanparsan/MaFyKe',
				},
				{
					label: 'LinkedIn',
					icon: 'linkedin',
					href: 'https://www.linkedin.com/in/p%C3%A4r-sandstr%C3%B6m-0371a5150/',
				},
			],
			customCss: ['katex/dist/katex.css', './src/styles/custom.css'],
			sidebar: [
	{
		label: 'Matematik',
		items: [
			{ label: 'Funktioner', items: [{ autogenerate: { directory: 'matematik/funktioner' } }] },
			{ label: 'Trigonometri', items: [{ autogenerate: { directory: 'matematik/trigonometri' } }] },
			{ label: 'Derivator', items: [{ autogenerate: { directory: 'matematik/derivator' } }] },
			{ label: 'Integraler', items: [{ autogenerate: { directory: 'matematik/integraler' } }] },
		],
	},
	{
		label: 'Fysik',
		items: [
			{ label: 'Introduktion', items: [{ autogenerate: { directory: 'fysik/introduktion' } }] },
			{ label: 'Storheter och enheter', items: [{ autogenerate: { directory: 'fysik/storheter-och-enheter' } }] },
			{ label: 'Krafter', items: [{ autogenerate: { directory: 'fysik/krafter' } }] },
			{ label: 'Rörelse', items: [{ autogenerate: { directory: 'fysik/rorelse' } }] },
			{ label: 'Biofysik', items: [{ autogenerate: { directory: 'fysik/biofysik' } }] },
			{ label: 'Medicinsk fysik', items: [{ autogenerate: { directory: 'fysik/medicinsk-fysik' } }] },
		],
	},
	{
		label: 'Kemi',
		items: [
			{ label: 'Atomer', items: [{ autogenerate: { directory: 'kemi/atomer' } }] },
			{ label: 'Stökiometri', items: [{ autogenerate: { directory: 'kemi/stoikiometri' } }] },
			{ label: 'Kemisk bindning', items: [{ autogenerate: { directory: 'kemi/kemisk-bindning' } }] },
			{ label: 'Analytisk kemi', items: [{ autogenerate: { directory: 'kemi/analytisk-kemi' } }] },
			
		],
	},
],
		}),
	],
});