import { mergeExpects, mergeTests } from '@playwright/test';

import { expect as a11yExpect, test as a11yTest } from './axe-fixture';

import { test as pageTest } from './page-fixtures';

export const test = mergeTests(pageTest, a11yTest);
export const expect = mergeExpects(a11yExpect);