import { test } from 'node:test';
import assert from 'node:assert/strict';
import { likePattern, imageType, isDay, isEmail, isId, isPassword, isSocialUrl } from '../lib/validate.js';
import { today } from '../lib/format.js';

test('dates réelles uniquement', () => {
  assert.ok(isDay('2028-02-29'));
  for (const bad of ['2027-02-29', '2027-13-01', '27-01-01', '']) assert.ok(!isDay(bad), bad);
});

test('emails, identifiants et mots de passe', () => {
  assert.ok(isEmail('a@b.tn'));
  assert.ok(!isEmail('a@b'));
  assert.ok(isId('42'));
  assert.ok(!isId('0'));
  assert.ok(!isId('1;drop'));
  assert.ok(isPassword('12345678'));
  assert.ok(!isPassword('é'.repeat(40)), 'bcrypt tronque après 72 octets');
});

test('liens sociaux en https seulement', () => {
  assert.ok(isSocialUrl('https://www.instagram.com/p/x'));
  for (const bad of ['javascript:alert(1)', 'http://instagram.com', 'https://instagram.com.evil.tn'])
    assert.ok(!isSocialUrl(bad), bad);
});

test('type d’image lu dans le contenu', () => {
  assert.equal(imageType(Uint8Array.from([0xff, 0xd8, 0xff])), 'image/jpeg');
  assert.equal(imageType(new TextEncoder().encode('<svg></svg>')), null);
});

test('le jour courant suit l’heure de Tunis', () => {
  assert.equal(today(new Date('2026-12-31T23:30:00Z')), '2027-01-01');
});

test('la recherche neutralise les jokers', () => {
  assert.equal(likePattern('a_b%'), '%a\\_b\\%%');
});
