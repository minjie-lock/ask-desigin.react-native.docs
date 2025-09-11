import * as path from 'node:path';
import { defineConfig } from 'rspress/config';
import ghpages from 'rspress-plugin-gh-pages';


export default defineConfig({
  root: path.join(__dirname, 'docs'),
  title: 'Ask Design',
  icon: '/rspress-icon.png',
  // logo: {
  //   light: '/rspress-light-logo.png',
  //   dark: '/rspress-dark-logo.png',
  // },
  base: '/react-native.ask-desigin.docs',
  lang: 'cn',
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/web-infra-dev/rspress',
      },
    ],
    locales: [
      {
        lang: 'cn',
        label: '简体中文',
      },
      {
        lang: 'en',
        label: 'English',
      },
      {
        lang: 'tw',
        label: '繁體中文',
      }
    ]
    // nav: [
    //   {
    //     text: 'Start',
    //     link: '/guide/index',
    //     position: 'left',
    //   }
    // ]
  },
  plugins: [
    ghpages({
      repo: 'https://github.com/minjie-lock/react-native.ask-desigin.docs',
      branch: 'main',
    }),
  ]
});
