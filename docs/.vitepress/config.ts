import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Crowd-Navi-AI',
  description: 'AI混雑予兆検知・分散支援プラットフォーム - Requirements Specification',
  lang: 'ja-JP',
  base: '/Crowd-Navi-AI-docs/',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  themeConfig: {
    nav: [
      { text: 'ホーム', link: '/' },
      { text: 'GitHub', link: 'https://github.com/lam7-ddd/Crowd-Navi-AI' }
    ],

    sidebar: [
      {
        text: 'ドキュメント',
        items: [
          { text: 'はじめに', link: '/' },
          { text: 'プロジェクト概要', link: '/overview' },
          {
            text: 'Requirements Specification',
            items: [
              { text: 'Executive Summary', link: '/spec/executive-summary' },
              { text: 'Business Context', link: '/spec/business-context' },
              { text: 'User Stories', link: '/spec/user-stories' },
              { text: 'Functional Requirements', link: '/spec/functional-requirements' },
              { text: 'Non-Functional Requirements', link: '/spec/non-functional-requirements' },
              { text: 'Technical Constraints', link: '/spec/technical-constraints' },
              { text: 'Development Roadmap', link: '/spec/development-roadmap' }
            ]
          }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/lam7-ddd/Crowd-Navi-Ai-docs' }
    ],

    footer: {
      message: 'Released under MIT License.',
      copyright: 'Copyright © 2026-present IPD事業チーム'
    },

    search: {
      provider: 'local'
    }
  }
})
