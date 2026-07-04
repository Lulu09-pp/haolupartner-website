export interface Post {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readTime: string;
  content: string[];
}

export const posts: Post[] = [
  {
    slug: 'ai-product-thinking',
    title: 'AI 时代，产品思维比工具更重要',
    summary: '在工具爆发的时代，真正能持续创造价值的，是能把变化转化为清晰判断的产品思维。',
    category: 'AI & 产品',
    publishedAt: '2026-07-01',
    readTime: '5 分钟阅读',
    content: [
      '很多人会把 AI 时代的机会理解成“会用新工具”。但真正的变化往往发生在产品思维层面：我们开始重新定义问题、重新设计流程、重新设想用户体验。',
      '当工具变得更便宜、更强大时，竞争的核心不会再是“谁更快上手”，而是谁能把复杂的问题拆成清晰的体验。',
      '因此，持续成长的关键，不是追逐每一个新工具，而是建立能适应变化的判断力。'
    ]
  },
  {
    slug: 'career-growth-system',
    title: '职场成长，不是拼命做事，而是搭建系统',
    summary: '真正的职业进阶，来自方法论、节奏和长期积累，而不只是单纯的“加班”。',
    category: '职场 & 成长',
    publishedAt: '2026-06-24',
    readTime: '4 分钟阅读',
    content: [
      '职业成长常常被误解成“做更多事”。但如果只是在熬更多时长，结果往往是显得很忙，却没有真正向前。',
      '更有价值的成长方式，是建立一套能帮助自己持续进阶的系统：记录问题、复盘反馈、沉淀方法、建立长期关系。',
      '当你把成长当作一项系统工程时，路径会越来越清晰。'
    ]
  },
  {
    slug: 'market-analysis',
    title: '商业分析的价值，不是“看得多”，而是“看得准”',
    summary: '市场分析不是为了证明自己聪明，而是为了帮助我们更稳地判断方向。',
    category: '商业 & 市场',
    publishedAt: '2026-06-10',
    readTime: '6 分钟阅读',
    content: [
      '好的商业分析不是一堆信息的堆砌，而是把杂乱的现象筛成真正值得关注的信号。',
      '从用户行为、竞争格局到行业趋势，一个清晰的分析框架，往往比更多数据更重要。',
      '真正的洞察，不是“我知道很多”，而是“我知道什么值得先做”。'
    ]
  }
];
