/** Bilingual resume data schema. All example values are anonymized placeholders. */
export type Lang = 'zh' | 'en'

export type Bilingual<T = string> = Record<Lang, T>

export interface ResumeProfile {
  name: Bilingual
  title: Bilingual
  summary: Bilingual
  location: Bilingual
  /** Contacts are copied on click; keep them out of the rendered page text. */
  contacts: { phone?: string; email?: string; website?: string }
  tags: Bilingual<string[]>
}

export interface MetricItem {
  value: number
  suffix?: string
  label: Bilingual
}

export interface ExperienceItem {
  company: Bilingual
  role: Bilingual
  period: string
  highlights: Bilingual<string[]>
}

export interface ProjectItem {
  name: Bilingual
  description: Bilingual
  stack: string[]
  link?: string
}

export interface RadarAxis {
  label: Bilingual
  /** 0-100 */
  score: number
}

export interface HonorItem {
  title: Bilingual
  issuer?: Bilingual
  year: string
}

export interface EducationItem {
  school: Bilingual
  degree: Bilingual
  period: string
}

export interface ResumeData {
  profile: ResumeProfile
  metrics: MetricItem[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
  radar: RadarAxis[]
  honors: HonorItem[]
  education: EducationItem[]
}

export const exampleResume: ResumeData = {
  profile: {
    name: { zh: '示例姓名', en: 'Jane Doe' },
    title: { zh: '高级产品工程师', en: 'Senior Product Engineer' },
    summary: {
      zh: '专注于构建清晰、可靠、可扩展的产品体验。',
      en: 'Builds clear, reliable and scalable product experiences.',
    },
    location: { zh: '示例城市', en: 'Sample City' },
    contacts: { phone: '000-0000-0000', email: 'name@example.com', website: 'https://example.com' },
    tags: { zh: ['前端', '设计系统'], en: ['Frontend', 'Design Systems'] },
  },
  metrics: [
    { value: 8, suffix: '+', label: { zh: '年经验', en: 'Years of experience' } },
    { value: 30, suffix: '%', label: { zh: '性能提升', en: 'Performance gain' } },
  ],
  experience: [
    {
      company: { zh: '示例公司 A', en: 'Example Company A' },
      role: { zh: '高级工程师', en: 'Senior Engineer' },
      period: '2020 - Present',
      highlights: {
        zh: ['主导核心模块重构', '建立统一组件库'],
        en: ['Led refactor of a core module', 'Established a shared component library'],
      },
    },
  ],
  projects: [
    {
      name: { zh: '示例项目', en: 'Sample Project' },
      description: { zh: '一个示例项目描述。', en: 'A sample project description.' },
      stack: ['React', 'TypeScript'],
    },
  ],
  radar: [
    { label: { zh: '工程', en: 'Engineering' }, score: 90 },
    { label: { zh: '设计', en: 'Design' }, score: 75 },
    { label: { zh: '协作', en: 'Teamwork' }, score: 85 },
    { label: { zh: '产品', en: 'Product' }, score: 80 },
    { label: { zh: '数据', en: 'Data' }, score: 70 },
  ],
  honors: [{ title: { zh: '示例奖项', en: 'Sample Award' }, issuer: { zh: '示例机构', en: 'Sample Org' }, year: '2022' }],
  education: [
    {
      school: { zh: '示例大学', en: 'Example University' },
      degree: { zh: '计算机科学 学士', en: 'B.S. Computer Science' },
      period: '2012 - 2016',
    },
  ],
}
