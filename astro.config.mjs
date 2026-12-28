import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const group = (label, pt, directory, items) => ({
  label,
  translations: { 'pt-BR': pt },
  items: items.map((name) => `${directory}/${name}`),
});

export default defineConfig({
  site: 'https://kubersmc.github.io',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'kubers',
      logo: { src: './public/images/logo.svg', alt: '' },
      favicon: '/images/logo.svg',
      locales: {
        root: { label: 'English', lang: 'en' },
        pt: { label: 'Português', lang: 'pt-BR' },
      },
      social: [
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/HFmm7XczdH' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/kubersmc/project-kubers' },
      ],
      head: [{ tag: 'meta', attrs: { property: 'og:image', content: 'https://kubersmc.github.io/images/banner.jpg' } }],
      customCss: ['./src/styles/docs.css'],
      sidebar: [
        group('Start here', 'Comece aqui', 'start', ['install', 'first-game', 'other-launchers']),
        group('Playing', 'Jogar', 'playing', [
          'compatibility', 'mods-and-modpacks', 'mixing', 'checking', 'crashes', 'loading', 'problems',
        ]),
        {
          label: 'Making mods',
          translations: { 'pt-BR': 'Criar mods' },
          // Its pages carry their order, for they are fetched.
          collapsed: true,
          items: [{ autogenerate: { directory: 'making-mods' } }],
        },
        group('Reference', 'Referência', 'reference', ['commands', 'files']),
        {
          label: 'The project',
          translations: { 'pt-BR': 'O projeto' },
          items: [
            'project/how-it-works',
            { label: 'Releases', translations: { 'pt-BR': 'Versões' }, link: '/releases/' },
            'project/roadmap',
            'project/contributing',
          ],
        },
      ],
    }),
  ],
});
