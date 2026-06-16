import { Pressable, Text, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import { globalStyles } from '../styles/global';
import { mainSavedSections } from './main-app-content';
import type { MainActionState } from './main-actions';

export function SavedTabContent({
  actions,
  language,
  onSubmitFeedback,
}: {
  readonly actions: MainActionState;
  readonly language: AppLanguage;
  readonly onSubmitFeedback: () => void;
}) {
  const copy = language === 'ko' ? koreanCopy : englishCopy;

  return (
    <>
      <Text style={globalStyles.hero}>{copy.title}</Text>
      {actions.savedPlansCount > 0 && (
        <View style={globalStyles.rowCard}>
          <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
          <View style={globalStyles.rowMeta}>
            <Text style={globalStyles.rowName}>
              {actions.lastShareCardTitle}
            </Text>
            <Text style={globalStyles.body}>
              {actions.lastSavedPlanId ? copy.synced : copy.local}
            </Text>
          </View>
        </View>
      )}
      {mainSavedSections.plans.map((plan) => (
        <View key={plan.title} style={globalStyles.rowCard}>
          <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
          <View style={globalStyles.rowMeta}>
            <Text style={globalStyles.rowName}>
              {language === 'ko' ? plan.titleKo : plan.title}
            </Text>
            <Text style={globalStyles.body}>
              {language === 'ko' ? plan.metaKo : plan.meta}
            </Text>
          </View>
        </View>
      ))}
      <View style={globalStyles.warmPanel}>
        <Text style={globalStyles.warmPanelTitle}>{copy.feedback}</Text>
        <Text style={globalStyles.warmPanelText}>{copy.feedbackBody}</Text>
      </View>
      <Pressable onPress={onSubmitFeedback} style={globalStyles.ctaSecondary}>
        <Text style={globalStyles.ctaSecondaryText}>
          {actions.feedbackSubmitted ? copy.sent : copy.send}
        </Text>
      </Pressable>
    </>
  );
}

const englishCopy = {
  feedback: 'Feedback',
  feedbackBody: 'Share what felt useful before we connect live deal data.',
  local: 'Saved locally · share card ready',
  send: 'Send feedback',
  sent: 'Feedback sent',
  synced: 'Synced to Supabase · share card ready',
  title: 'Saved plans',
};

const koreanCopy = {
  feedback: '피드백',
  feedbackBody: '라이브 할인 데이터를 연결하기 전에 유용했던 점을 알려주세요.',
  local: '기기에 저장됨 · 공유 카드 준비됨',
  send: '피드백 보내기',
  sent: '피드백 전송됨',
  synced: 'Supabase 저장됨 · 공유 카드 준비됨',
  title: '저장한 식단',
};
