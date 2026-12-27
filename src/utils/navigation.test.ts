import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CONTRAINDICATIONS,
  DEMO_VIDEO_SOURCE_URL,
  ETIQUETTE_CARDS,
  ETIQUETTE_PORTRAIT,
  LINE_SEQUENCE_STEPS,
  PRECAUTIONS,
  PREPARATION_POSES,
} from '../data/content';
import {
  buildSafeYouTubeEmbedUrl,
  clampStep,
  extractYouTubeId,
  formatFigureLabel,
  getNextStep,
  getSequenceGroupForStep,
  toggleLanguage,
} from './navigation';

test('extractYouTubeId handles short youtu.be link provided by user', () => {
  assert.equal(extractYouTubeId(DEMO_VIDEO_SOURCE_URL), 'rHFNLhg4-1s');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=rHFNLhg4-1s'), 'rHFNLhg4-1s');
  assert.equal(extractYouTubeId('not-a-url'), null);
});

test('buildSafeYouTubeEmbedUrl explicitly disables autoplay', () => {
  const url = buildSafeYouTubeEmbedUrl(DEMO_VIDEO_SOURCE_URL);
  assert.ok(url);
  assert.match(url, /youtube-nocookie\.com\/embed\/rHFNLhg4-1s/);
  assert.match(url, /autoplay=0/);
});

test('step clamping and navigation stay inside 1..8 bounds', () => {
  assert.equal(clampStep(0, 8), 1);
  assert.equal(clampStep(99, 8), 8);
  assert.equal(getNextStep(1, -1, 8), 1);
  assert.equal(getNextStep(3, 1, 8), 4);
  assert.equal(getNextStep(8, 1, 8), 8);
});

test('figure labels format cleanly in Thai and English', () => {
  assert.equal(formatFigureLabel(11, 'th'), 'ภาพที่ 11');
  assert.equal(formatFigureLabel(11, 'en'), 'Figure 11');
});

test('toggleLanguage switches strictly between th and en', () => {
  assert.equal(toggleLanguage('th'), 'en');
  assert.equal(toggleLanguage('en'), 'th');
});

test('sequence posture group matches supine (1-3) and side-lying (4-8)', () => {
  assert.equal(getSequenceGroupForStep(1), 'supine');
  assert.equal(getSequenceGroupForStep(3), 'supine');
  assert.equal(getSequenceGroupForStep(4), 'sidelying');
  assert.equal(getSequenceGroupForStep(8), 'sidelying');
});

test('content counts match the user specification exactly', () => {
  assert.equal(ETIQUETTE_CARDS.length, 6);
  assert.equal(CONTRAINDICATIONS.length, 10);
  assert.equal(PRECAUTIONS.length, 4);
  assert.equal(PREPARATION_POSES.filter((p) => p.category === 'therapist').length, 5);
  assert.equal(PREPARATION_POSES.filter((p) => p.category === 'receiver').length, 4);
  assert.equal(LINE_SEQUENCE_STEPS.length, 8);
});

test('every referenced local image file exists on disk in public/images', () => {
  const imagePaths = new Set<string>();
  imagePaths.add(ETIQUETTE_PORTRAIT.src);
  for (const pose of PREPARATION_POSES) {
    for (const img of pose.images) {
      imagePaths.add(img.src);
    }
  }
  for (const step of LINE_SEQUENCE_STEPS) {
    imagePaths.add(step.image);
  }

  for (const relPath of imagePaths) {
    const diskPath = path.resolve(process.cwd(), 'public', relPath.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing image file: ${diskPath}`);
  }
});
