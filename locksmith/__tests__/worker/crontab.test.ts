// ABOUTME: Ensures every task scheduled in the worker crontabs is registered in
// ABOUTME: the task list, so cron never enqueues jobs that no worker can run.
import { describe, expect, it } from 'vitest'
import {
  crontabProduction,
  cronTabTesting,
  taskList,
} from '../../src/worker/worker'

const scheduledTasks = (crontab: string) =>
  crontab
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(/\s+/)[5])

describe('worker crontabs', () => {
  it.each([
    ['production', crontabProduction],
    ['testing', cronTabTesting],
  ])('only schedules registered tasks in %s', (_name, crontab) => {
    const tasks = scheduledTasks(crontab)
    expect(tasks.length).toBeGreaterThan(0)
    expect(tasks.filter((task) => !(task in taskList))).toEqual([])
  })
})
