import { site } from '@config/site';

const chineseTopics: Record<string, string> = {
  formatting: '排版',
  images: '图片',
  links: '链接',
  math: '数学',
  code: '代码',
  blockquotes: '引文',
};

export function blogLabels(locale: 'en' | 'zh') {
  const zh = locale === 'zh';
  return {
    name: zh ? site.i18n.zhName : site.blog.name,
    description: zh
      ? '关于自然语言处理、机制可解释性与大语言模型事实性的笔记。'
      : site.blog.description,
    empty: zh ? '暂无文章。' : site.blog.emptyMessage,
    allTags: zh ? '全部标签' : 'all tags',
    allPosts: zh ? '全部文章' : 'All posts',
    back: zh ? '返回博客' : 'Back to blog',
    tagCloud: zh ? '标签云' : 'Tag cloud',
    topic: (slug: string) => (zh ? (chineseTopics[slug] ?? slug) : slug),
    readingTime: (minutes: number) => (zh ? `阅读约需 ${minutes} 分钟` : `${minutes} min read`),
  };
}
