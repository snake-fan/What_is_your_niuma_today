import rawCowProfileData from '../../json_list/niumer_list.json';

import type { CowProfile } from '../types/quiz';

interface RawCowProfile {
  id: string;
  name: string;
  category_ids?: string[];
  tags?: string[];
  状态描述?: string;
  典型表现?: string[];
  内心OS?: string[];
  开工方式建议?: string[];
  避免事项?: string[];
  一句话结果文案?: string;
  症状?: string[];
  行为模式?: string[];
  开工按钮?: string[];
  今日禁忌?: string[];
  急救方案?: string[];
  分享文案?: string;
}

interface RawCowProfileFile {
  version: string;
  profiles: RawCowProfile[];
}

const cowProfileFile = rawCowProfileData as RawCowProfileFile;

const toArray = (value?: string[]) => (Array.isArray(value) ? value.filter(Boolean) : []);

export const cowProfileVersion = cowProfileFile.version;

export const cowProfiles: CowProfile[] = cowProfileFile.profiles.map((profile) => ({
  id: profile.id,
  name: profile.name,
  categoryIds: toArray(profile.category_ids),
  tags: toArray(profile.tags),
  statusDescription: profile.状态描述 ?? '',
  typicalBehaviors: toArray(profile.典型表现),
  innerOs: toArray(profile.内心OS),
  startWorkSuggestions: toArray(profile.开工方式建议),
  avoidList: toArray(profile.避免事项),
  oneLiner: profile.一句话结果文案 ?? '',
  symptoms: toArray(profile.症状),
  behaviorPatterns: toArray(profile.行为模式),
  actionButtons: toArray(profile.开工按钮),
  dailyTaboos: toArray(profile.今日禁忌),
  rescuePlan: toArray(profile.急救方案),
  shareText: profile.分享文案 ?? '',
}));

export const cowProfileMap = new Map(cowProfiles.map((profile) => [profile.id, profile]));
