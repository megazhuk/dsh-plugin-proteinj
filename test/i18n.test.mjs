import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { en } from '../client/src/messages.en.js'
import { ru } from '../client/src/messages.ru.js'
import { createTranslator, describeApiError, translateDirect } from '../client/src/i18nCore.js'

test('English and Russian dictionaries cover the same UI keys', () => {
  const missingInRussian = Object.keys(en).filter(key => !(key in ru))
  assert.deepEqual(missingInRussian, [])

  const extraInRussian = Object.keys(ru).filter(key => !(key in en))
  for (const key of extraInRussian) {
    assert.match(key, /\.(few|many)$/, `unexpected Russian-only key: ${key}`)
  }
})

test('translation placeholders survive localization', () => {
  const placeholders = value => (value.match(/\{\w+\}/g) ?? []).sort().join(',')
  for (const key of Object.keys(en)) {
    if (key in ru) assert.equal(placeholders(ru[key]), placeholders(en[key]), key)
  }
})

test('English and Russian UI strings are interpolated and pluralized', () => {
  const english = createTranslator('en')
  const russian = createTranslator('ru')

  assert.equal(english.t('trigger.label'), 'Templates')
  assert.equal(russian.t('trigger.label'), 'Шаблоны')
  assert.equal(english.tp('rounds.left', 1), '1 turn')
  assert.equal(english.tp('rounds.left', 5), '5 turns')
  assert.equal(russian.tp('rounds.left', 1), '1 ход')
  assert.equal(russian.tp('rounds.left', 2), '2 хода')
  assert.equal(russian.tp('rounds.left', 5), '5 ходов')
  assert.equal(russian.t('menu.stale', { error: 'network' }), 'Данные могли устареть: network.')
})

test('unsupported DSH languages fall back to English UI text', () => {
  assert.equal(translateDirect('de', 'trigger.label'), 'Templates')
  assert.equal(translateDirect('ja', 'rule.sendNow'), 'Send now')
})

test('English dictionary contains no accidentally untranslated Cyrillic', () => {
  const cyrillic = Object.entries(en).filter(([, value]) => /[А-Яа-яЁё]/.test(value))
  assert.deepEqual(cyrillic, [])
})

test('every statically referenced UI key exists in both languages', () => {
  const directory = new URL('../client/src/', import.meta.url)
  const sourceFiles = readdirSync(directory).filter(name => /\.(jsx|js)$/.test(name) && !name.startsWith('messages.'))
  const pluralBases = new Set(['count.folders', 'count.templates', 'rounds.left', 'rounds.every', 'rounds.after'])
  const keys = new Set()
  for (const name of sourceFiles) {
    const source = readFileSync(new URL(name, directory), 'utf8')
    for (const match of source.matchAll(/\btp?\('([^']+)'/g)) keys.add(match[1])
  }
  for (const key of keys) {
    if (pluralBases.has(key)) {
      for (const category of ['one', 'other']) assert.ok(en[`${key}.${category}`], `${key}.${category}`)
      for (const category of ['one', 'few', 'many', 'other']) assert.ok(ru[`${key}.${category}`], `${key}.${category}`)
    } else {
      assert.ok(en[key], key)
      assert.ok(ru[key], key)
    }
  }
})

test('standard API error codes are localized for English', () => {
  const english = createTranslator('en')
  const known = Object.assign(new Error('Уже есть'), { code: 'rule-exists' })
  const unknown = Object.assign(new Error('Текст сервера'), { code: 'unknown-code' })
  assert.equal(describeApiError(known, 'en', english.t), 'This template already has an injection in this chat')
  assert.equal(describeApiError(unknown, 'en', english.t), 'Текст сервера')
  assert.equal(describeApiError(known, 'ru', english.t), 'Уже есть')
})
