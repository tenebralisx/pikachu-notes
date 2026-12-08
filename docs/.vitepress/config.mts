import { defineConfig } from 'vitepress'
import { withSidebar } from 'vitepress-sidebar'

const vitePressOptions = defineConfig({
  title: 'Pikachu',
  description: 'Pikachu 个人学习笔记与知识库',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/pikachu.svg' }]
  ],

  markdown: {
    math: true,
    lineNumbers: true
  },

  themeConfig: {
    logo: '/pikachu.svg',
    siteTitle: 'Pikachu',

    nav: [
      { text: '首页', link: '/' },
      { text: 'MIT 6.5840', link: '/03-MIT6.5840分布式系统/1.MapReduce论文精讲' },
      { text: '学习笔记', link: '/02-学习笔记/示例笔记' },
      { text: '写作指南', link: '/01-使用指南/Obsidian写作规范' }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索笔记',
            buttonAriaLabel: '搜索笔记'
          },
          modal: {
            noResultsText: '没有找到相关笔记',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',

    footer: {
      message: '基于 Obsidian + VitePress 构建',
      copyright: 'Copyright © 2026 Pikachu'
    }
  }
})

const vitePressSidebarOptions = {
  documentRootPath: '/docs',
  collapsed: false,
  includeRootIndexFile: false,
  includeDotFiles: false,
  useTitleFromFileHeading: true,
  useTitleFromFrontmatter: true,
  useFolderTitleFromIndexFile: true,
  useFolderLinkFromIndexFile: true,
  sortMenusOrderNumericallyFromTitle: true,
  removePrefixAfterOrdering: true,
  prefixSeparator: '-',
  excludeByGlobPattern: ['**/assets/**', 'public/**'],
  excludeFilesByFrontmatterFieldName: 'exclude'
}

export default withSidebar(vitePressOptions, vitePressSidebarOptions)
