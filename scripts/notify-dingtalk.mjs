import { readFile, appendFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { INDEX_FILE } from './lib.mjs';

function isNewerStableVersion(version, previous) {
  const parts = version.split('.');
  const [previousCore, prerelease] = previous.split('-', 2);
  const previousParts = previousCore.split('.');
  for (let index = 0; index < 3; index += 1) {
    const difference = BigInt(parts[index]) - BigInt(previousParts[index]);
    if (difference !== 0n) return difference > 0n;
  }
  return Boolean(prerelease);
}

function plainText(value, limit) {
  const text = value.replace(/\s+/g, ' ').trim();
  const shortened = text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;
  return shortened.replace(/[\\`*_\[\]<>~]/g, '\\$&');
}

function section(markdown = '', ...titles) {
  const headings = [...markdown.matchAll(/^#{1,2}[ \t]+(.+?)\s*$/gm)];
  const index = headings.findIndex((heading) => titles.includes(heading[1].trim()));
  if (index < 0) return '';
  const heading = headings[index];
  return markdown.slice(heading.index + heading[0].length, headings[index + 1]?.index).trim();
}

function summarize(markdown, limit) {
  const text = markdown
    .replace(/^\s*```[^\n]*\n[\s\S]*?^\s*```[^\n]*$/gm, '')
    .replace(/!\[[^\]]*\]\([^\n]*?\)/g, '')
    .replace(/\[([^\]]+)\]\([^\n]*?\)/g, '$1')
    .replace(/(\*\*|`)([^\n]*?)\1/g, '$2')
    .split(/\r?\n/)
    .map((line) => line
      .replace(/\s+by @\S+ in https?:\/\/\S+\s*$/, '')
      .replace(/^\s*(?:[-*+]\s+|\d+[.)]\s+|#+\s+)/, '')
      .trim())
    .filter(Boolean)
    .slice(0, 3)
    .join('；');
  return plainText(text, limit);
}

function link(label, target) {
  try {
    const url = new URL(target);
    if (url.protocol !== 'https:' || url.username || url.password) return '';
    const href = url.href.replaceAll('(', '%28').replaceAll(')', '%29');
    return `[${label}](${href})`;
  } catch {
    return '';
  }
}

const githubRequests = new Map();
function readGitHub(path) {
  if (!githubRequests.has(path)) {
    const headers = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const request = fetch(`https://api.github.com/repos/${path}`, {
      headers,
      signal: AbortSignal.timeout(8_000),
    }).then(async (response) => {
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).catch(() => {
      console.warn(`GitHub 补充资料暂不可读取：${path}`);
      return null;
    });
    githubRequests.set(path, request);
  }
  return githubRequests.get(path);
}

function readmeSections(readme) {
  const markdown = readme?.encoding === 'base64'
    ? Buffer.from(readme.content, 'base64').toString('utf8')
    : '';
  return {
    usage: section(markdown, '使用介绍', '使用方法', 'Usage'),
    scenarios: section(markdown, '使用场景', 'Use Cases'),
    url: readme?.html_url,
  };
}

async function readUsage(repo, source) {
  if (!repo) return {};
  if (repo.toLowerCase() === source?.[1].toLowerCase()) {
    const tagged = readmeSections(await readGitHub(`${repo}/readme?ref=${source[2]}`));
    if (tagged.usage && tagged.scenarios) return tagged;
  }
  return readmeSections(await readGitHub(`${repo}/readme`));
}

async function describe(entry, previous) {
  const source = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/releases\/download\/([^/]+)\//i.exec(entry.source);
  const repo = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/i.exec(entry.repo)?.[1] ?? source?.[1];
  const [release, readme] = await Promise.all([
    source ? readGitHub(`${source[1]}/releases/tags/${source[2]}`) : null,
    readUsage(repo, source),
  ]);
  const releaseBody = release?.body ?? '';
  const notes = summarize(
    section(releaseBody, '版本更新', "What's Changed")
      || releaseBody.replace(/^\*\*Full Changelog\*\*:.*$/gm, ''),
    140,
  ) || (previous ? `从 v${previous.version} 更新至 v${entry.version}。` : '首次上线插件目录。');
  const usage = summarize(readme.usage ?? '', 100)
    || plainText(entry.description, 100);
  const scenarios = summarize(readme.scenarios ?? '', 150);
  const releaseUrl = source && `https://github.com/${source[1]}/releases/tag/${source[2]}`;
  const links = [
    link('下载 ZIP', entry.source),
    link('版本详情', release?.html_url ?? releaseUrl),
    link('使用文档', readme.url ?? entry.repo),
  ].filter(Boolean);
  return [
    `### ${plainText(entry.name, 60)} v${entry.version} ${previous ? '已更新' : '已上架'}`,
    `- 版本更新：${notes}`,
    ...(usage ? [`- 使用介绍：${usage}`] : []),
    ...(scenarios ? [`- 使用场景：${scenarios}`] : []),
    '',
    links.join(' · '),
  ].join('\n');
}

async function confirmPublished(entries) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const url = `https://raw.githubusercontent.com/Work-Agent/PluginRegistry/main/index.json?announce=${Date.now()}`;
    const catalog = await fetch(url, { signal: AbortSignal.timeout(8_000) })
      .then((response) => response.ok ? response.json() : null)
      .catch(() => null);
    const published = new Map(catalog?.entries?.map((entry) => [entry.id, entry]));
    if (entries.every(({ id, version, source, sha256 }) => {
      const entry = published.get(id);
      return entry?.version === version && entry.source === source && entry.sha256 === sha256 && !entry.deprecated;
    })) return;
    if (attempt < 2) await delay(3_000);
  }
  throw new Error('公开插件目录尚未返回本批版本，未发送钉钉通知。');
}

async function dingTalk(path, payload, accessToken) {
  const headers = { 'Content-Type': 'application/json' };
  if (accessToken) headers['x-acs-dingtalk-access-token'] = accessToken;
  const response = await fetch(`https://api.dingtalk.com/v1.0/${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`钉钉 ${path} 请求失败（HTTP ${response.status}）。`);
  return response.json();
}

const [previousPath, ...options] = process.argv.slice(2);
if (!previousPath) throw new Error('用法：node scripts/notify-dingtalk.mjs <previous-index.json> [--preview]');

const [previousIndex, index] = await Promise.all(
  [previousPath, INDEX_FILE].map(async (file) => JSON.parse(await readFile(file, 'utf8'))),
);
const previous = new Map(previousIndex.entries.filter((entry) => !entry.deprecated).map((entry) => [entry.id, entry]));
const entries = index.entries.filter((entry) => {
  if (entry.deprecated || !/^\d+\.\d+\.\d+$/.test(entry.version)) return false;
  const old = previous.get(entry.id);
  return !old || isNewerStableVersion(entry.version, old.version);
});

if (!entries.length) {
  console.log('目录没有新的正式插件版本。');
} else {
  const title = 'WorkStudio 插件发布';
  const sections = await Promise.all(entries.map((entry) => describe(entry, previous.get(entry.id))));
  const text = [
    `## ${title}`,
    '在 WorkStudio 打开「插件」，点「刷新」，然后选择「安装」或「更新」。',
    ...sections,
  ].join('\n\n');
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
  }

  const appKey = process.env.DINGTALK_RELEASE_APP_KEY;
  const appSecret = process.env.DINGTALK_RELEASE_APP_SECRET;
  const openConversationId = process.env.DINGTALK_RELEASE_GROUP_ID;
  const robotCode = process.env.DINGTALK_RELEASE_ROBOT_CODE || appKey;
  const required = [appKey, appSecret, openConversationId];
  if (options.includes('--preview') || !required.some(Boolean)) {
    console.log(`钉钉通知预览\n\n${text}`);
  } else {
    if (!required.every(Boolean)) throw new Error('钉钉通知配置不完整，请检查 AppKey、AppSecret 和群会话 ID。');
    await confirmPublished(entries);
    const { accessToken } = await dingTalk('oauth2/accessToken', { appKey, appSecret });
    if (!accessToken) throw new Error('钉钉未返回应用访问凭证。');
    const receipt = await dingTalk('robot/groupMessages/send', {
      robotCode,
      openConversationId,
      msgKey: 'sampleMarkdown',
      msgParam: JSON.stringify({ title, text }),
    }, accessToken);
    if (!receipt.processQueryKey) throw new Error('钉钉未返回发送回执，请先核对群消息。');
    console.log(`钉钉已接受 ${entries.length} 个插件版本的发布通知。`);
  }
}
