import type { Article, InsightCategory } from '../types/content';

export const insightCategories: ('All' | InsightCategory)[] = [
'All',
'AI & Technology',
'Digital Marketing',
'SEO',
'UX/UI Design',
'Business Growth'];


export const articles: Article[] = [
{
  slug: 'ai-first-not-ai-only',
  title: 'AI-First, Not AI-Only: How Growing Businesses Should Approach Artificial Intelligence',
  excerpt:
  'The businesses getting real value from AI are not replacing their teams — they are removing the friction around them. Here is a practical way to start.',
  category: 'AI & Technology',
  readTime: '7 min read',
  date: '2026-10-28',
  image: "/56ce73d3-a24d-45a2-8716-0b8ebe987482.jpg",
  body: [
  {
    paragraphs: [
    'Artificial intelligence has moved from experiment to everyday tool faster than almost any technology before it. For growing businesses, the question is no longer whether to use AI, but where it genuinely helps.',
    'Being AI-first does not mean automating everything. It means looking at every workflow and asking where intelligent tools can remove repetitive effort, so people can focus on judgement, relationships, and creativity.']

  },
  {
    heading: 'Start with friction, not features',
    paragraphs: [
    'The best starting points are tasks your team already finds slow or repetitive: summarizing research, drafting first versions of content, routing inquiries, or assembling weekly reports.',
    'Map one of these workflows end to end, identify the step that consumes the most time, and test an AI-assisted alternative for two weeks before expanding.']

  },
  {
    heading: 'Keep humans accountable',
    paragraphs: [
    'Every AI-assisted workflow should have a clear owner and a review checkpoint where quality matters. AI is excellent at producing options; people are still best at choosing the right one.']

  }]

},
{
  slug: 'social-media-content-system',
  title: 'Build a Social Media Content System Your Team Can Actually Maintain',
  excerpt:
  'Consistency beats virality. A simple system of pillars, formats, and templates keeps your brand visible without burning out your team.',
  category: 'Digital Marketing',
  readTime: '6 min read',
  date: '2026-10-14',
  body: [
  {
    paragraphs: [
    'Most businesses do not struggle with ideas for social media — they struggle with keeping up. A content system turns publishing from a daily scramble into a predictable routine.']

  },
  {
    heading: 'Define three to four content pillars',
    paragraphs: [
    'Pillars are the recurring themes your audience cares about: education, behind the scenes, customer stories, and offers are common starting points. Every post should belong to one.']

  },
  {
    heading: 'Template the repeatable parts',
    paragraphs: [
    'Design reusable layouts for quotes, tips, product highlights, and announcements. Templates protect brand consistency and cut production time dramatically.']

  }]

},
{
  slug: 'technical-seo-checklist',
  title: 'The Technical SEO Checklist to Complete Before Writing Another Blog Post',
  excerpt:
  'Great content cannot rank on a site search engines struggle to read. Fix these foundations first.',
  category: 'SEO',
  readTime: '8 min read',
  date: '2026-09-30',
  body: [
  {
    paragraphs: [
    'Before investing in more content, make sure search engines can crawl, understand, and trust your website. Technical issues quietly cap the results of everything else you publish.']

  },
  {
    heading: 'The essentials',
    paragraphs: [
    'Check that important pages are indexable, that each page has a unique title and description, that your sitemap is submitted, and that pages load quickly on mobile.',
    'Add structured data where it applies — organization, services, articles, and FAQs — to help search engines present your pages richly.']

  }]

},
{
  slug: 'dashboard-design-hierarchy',
  title: 'Why Most Dashboards Fail — and How Hierarchy Fixes Them',
  excerpt:
  'When every metric gets equal space, none of them get attention. Designing dashboards around decisions changes everything.',
  category: 'UX/UI Design',
  readTime: '5 min read',
  date: '2026-09-16',
  body: [
  {
    paragraphs: [
    'A dashboard is not a report. Its job is to help someone make a decision quickly, which means deciding what matters most before designing anything.']

  },
  {
    heading: 'Lead with the question',
    paragraphs: [
    'Start by writing down the three questions a user opens the dashboard to answer. Those answers deserve the most space and contrast; everything else can sit one click away.']

  }]

},
{
  slug: 'brand-consistency-growth',
  title: 'Brand Consistency Is a Growth Strategy, Not a Design Preference',
  excerpt:
  'Recognition compounds. Here is how a consistent visual identity lowers your marketing costs over time.',
  category: 'Business Growth',
  readTime: '5 min read',
  date: '2026-09-02',
  body: [
  {
    paragraphs: [
    'Every time a customer sees your brand presented the same way, recognition grows. Inconsistent visuals reset that progress and make every campaign work harder than it needs to.']

  },
  {
    heading: 'Make consistency easy',
    paragraphs: [
    'Clear brand guidelines and ready-to-use templates are the simplest way to protect your identity as more people create content for your business.']

  }]

},
{
  slug: 'meta-ads-first-campaign',
  title: 'Planning Your First Meta Ads Campaign Without Wasting Budget',
  excerpt:
  'A clear objective, a focused audience, and a testing plan are worth more than a large budget. Start here.',
  category: 'Digital Marketing',
  readTime: '6 min read',
  date: '2026-08-19',
  body: [
  {
    paragraphs: [
    'Paid social can grow a business quickly — or burn through budget just as fast. The difference is almost always planning.']

  },
  {
    heading: 'Choose one objective',
    paragraphs: [
    'Decide whether the campaign exists to build awareness, drive engagement, or generate leads. Mixing objectives makes results impossible to interpret.']

  },
  {
    heading: 'Test deliberately',
    paragraphs: [
    'Change one variable at a time — creative, audience, or placement — so you learn something from every test instead of guessing.']

  }]

}];