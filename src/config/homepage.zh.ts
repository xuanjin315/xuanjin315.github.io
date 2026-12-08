import { homepage } from './homepage';

export const homepageZh = {
  scrollCue: '向下滚动',
  actions: {
    email: '邮件联系',
    github: 'GitHub',
    experience: '经历',
    publications: '论文',
  },
  research: {
    ...homepage.research,
    heading: '研究方向',
    topics: [
      {
        title: '机制可解释性',
        summary: '追踪信息如何在 Transformer 各层之间传递，分析哪些计算回路影响模型的回答。',
      },
      {
        title: '事实性与知识冲突',
        summary: '考察语言模型何时采信提示中的证据，何时依赖训练时学到的知识。',
      },
      {
        title: '因果干预',
        summary: '在推理时干预模型的内部计算，观察它的回答如何变化。',
      },
    ],
  },
  experience: { ...homepage.experience, heading: '经历', link: '查看完整经历' },
  updates: { ...homepage.updates, heading: '近况', posts: '最新文章' },
  publications: { ...homepage.publications, heading: '论文' },
} as const;
