/// <reference types="node" />
// @vitest-environment node

import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const document = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), '../../../docs/UX_ANALISI.md'),
  'utf-8',
);

function tableRows(body: string[]): string[][] {
  return body
    .filter((line) => line.startsWith('|'))
    .map((line) => {
      const trimmedLine = line.trim();
      const withoutOuterBars = trimmedLine
        .replace(/^\|/, '')
        .replace(/\|$/, '');

      return withoutOuterBars.split('|').map((cell) => cell.trim());
    });
}

describe('UX_ANALISI.md: comparació amb una competidora', () => {
  test('té sis seccions de segon nivell i la sisena és la comparació', () => {
    const lines = document.split(/\r?\n/);
    const sections = lines.filter((line) => line.startsWith('## '));

    expect(sections).toHaveLength(6);
    expect(sections[5]).toMatch(/^## 6\. Comparació amb /);
  });

  test('la secció 6 té una taula Criteri de tres columnes amb quatre files plenes com a mínim', () => {
    const lines = document.split(/\r?\n/);
    const sectionIndex = lines.findIndex((line) => line.startsWith('## 6.'));
    const sectionBody = lines.slice(sectionIndex + 1);
    const rows = tableRows(sectionBody);

    expect(rows.length).toBeGreaterThanOrEqual(6);
    expect(rows[0]).toHaveLength(3);
    expect(rows[0][0]).toBe('Criteri');
    expect(rows[1]).toHaveLength(3);
    expect(rows[1].every((cell) => /^:?-{3,}:?$/.test(cell))).toBe(true);

    const dataRows = rows.slice(2);
    expect(dataRows.length).toBeGreaterThanOrEqual(4);
    expect(
      dataRows.every(
        (row) => row.length === 3 && row.every((cell) => cell.length > 0),
      ),
    ).toBe(true);
  });

  test('la secció 6 acaba amb una conclusió argumentada', () => {
    const lines = document.split(/\r?\n/);
    const sectionIndex = lines.findIndex((line) => line.startsWith('## 6.'));
    const sectionBody = lines.slice(sectionIndex + 1);
    const conclusion = sectionBody.find((line) =>
      line.startsWith('**Conclusió:**'),
    );

    expect(conclusion).toBeDefined();
    expect(conclusion?.replace('**Conclusió:**', '').trim().length).toBeGreaterThanOrEqual(40);
  });
});
