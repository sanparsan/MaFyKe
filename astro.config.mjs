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
			title: 'ParsEd',
			logo: {
				src: './src/assets/parsed-logo2.svg',
				alt: 'ParsEd logotyp',
				replaceTitle: true,
			},
			favicon: '/parsed-favicon2.svg', // eller './src/assets/favicon.svg'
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
					items: [{ autogenerate: { directory: 'matematik' } }],
				},
				{
					label: 'Fysik',
					items: [{ autogenerate: { directory: 'fysik' } }],
				},
				{
					label: 'Kemi',
					items: [{ autogenerate: { directory: 'kemi' } }],
				},
			],
		}),
	],
});