import rawCategoryData from '../../json_list/categories.json';

import type { Category } from '../types/quiz';

interface RawCategoryFile {
  version: string;
  categories: Array<{
    id: string;
    name: string;
    description?: string;
    core_mechanism?: string;
    profile_ids?: string[];
    tags?: string[];
  }>;
}

const categoryFile = rawCategoryData as RawCategoryFile;

const toArray = (value?: string[]) => (Array.isArray(value) ? value.filter(Boolean) : []);

export const categoryVersion = categoryFile.version;

export const categories: Category[] = categoryFile.categories.map((category) => ({
  id: category.id,
  name: category.name,
  description: category.description ?? '',
  coreMechanism: category.core_mechanism ?? '',
  profileIds: toArray(category.profile_ids),
  tags: toArray(category.tags),
}));

export const categoryMap = new Map(categories.map((category) => [category.id, category]));
