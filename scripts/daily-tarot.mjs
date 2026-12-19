// 每日一牌：從 78 張牌抽一張、決定正逆位，改寫 README.md 兩個標記之間的那一行。
// 零依賴，GitHub Actions 每天跑一次；本機試跑：node scripts/daily-tarot.mjs
import { randomInt } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const readmePath = `${root}README.md`;
const cards = JSON.parse(readFileSync(`${root}scripts/cards.json`, 'utf8'));

const START = '<!-- TAROT-DAILY:START -->';
const END = '<!-- TAROT-DAILY:END -->';

const card = cards[randomInt(cards.length)];
const reversed = randomInt(2) === 1;
const line = `✦ 今日一牌：<b>${card.label}</b>（${reversed ? '逆位' : '正位'}） · <a href="https://tarot.rydercloud.cc/">抽一張</a>`;

const readme = readFileSync(readmePath, 'utf8');
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start === -1 || end === -1 || end < start) {
	console.error(`README.md 找不到 ${START} … ${END} 標記`);
	process.exit(1);
}

const next = readme.slice(0, start + START.length) + line + readme.slice(end);
writeFileSync(readmePath, next);
console.log(line);
