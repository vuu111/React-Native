import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import { GOALS_DATA, STUDENT_INFO } from './data/goalsData';
import styles from './styles/animateStyles';
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

/**
 * AnimateApp — Bài tập 5: Theo dõi mục tiêu học tập & rèn luyện có hiệu ứng (Bai02 / Bt05)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [selectedGoalId, setSelectedGoalId] = useState(GOALS_DATA[0].id);
  const [progressMap, setProgressMap] = useState({});
  const [bannerState, setBannerState] = useState({
    visible: false,
    title: '',
    message: '',
    triggerKey: 0,
  });

  const activeGoal = GOALS_DATA.find((g) => g.id === selectedGoalId) || GOALS_DATA[0];
  const completedSteps = progressMap[activeGoal.id] || 0;
  const isCompleted = completedSteps >= activeGoal.totalSteps;

  const completedGoalsCount = GOALS_DATA.filter(
    (g) => (progressMap[g.id] || 0) >= g.totalSteps
  ).length;

  const handleSelectGoal = (goalId) => {
    setSelectedGoalId(goalId);
    const goal = GOALS_DATA.find((g) => g.id === goalId);
    const steps = progressMap[goalId] || 0;
    if (goal && steps >= goal.totalSteps) {
      setBannerState((prev) => ({
        visible: true,
        title: '🎉 Mục tiêu đã hoàn thành!',
        message: goal.rewardText,
        triggerKey: prev.triggerKey + 1,
      }));
    } else {
      setBannerState((prev) => ({ ...prev, visible: false }));
    }
  };

  const handleMainAction = () => {
    if (isCompleted) {
      setProgressMap((prev) => ({ ...prev, [activeGoal.id]: 0 }));
      setBannerState((prev) => ({
        visible: true,
        title: '↻ Đã làm mới mục tiêu',
        message: `Sẵn sàng chinh phục lại "${activeGoal.title}"!`,
        triggerKey: prev.triggerKey + 1,
      }));
      return;
    }

    const nextSteps = completedSteps + 1;
    setProgressMap((prev) => ({ ...prev, [activeGoal.id]: nextSteps }));

    if (nextSteps >= activeGoal.totalSteps) {
      setBannerState((prev) => ({
        visible: true,
        title: '🎉 Chúc mừng! Hoàn thành 100%',
        message: activeGoal.rewardText,
        triggerKey: prev.triggerKey + 1,
      }));
    } else if (completedSteps === 0) {
      setBannerState((prev) => ({
        visible: true,
        title: '🚀 Đã bắt đầu mục tiêu!',
        message: `Hoàn thành ${nextSteps}/${activeGoal.totalSteps} ${activeGoal.unit}. Tiếp tục phát huy nhé!`,
        triggerKey: prev.triggerKey + 1,
      }));
    } else {
      setBannerState((prev) => ({
        visible: true,
        title: `⚡ Tiến độ tăng lên ${Math.round((nextSteps / activeGoal.totalSteps) * 100)}%`,
        message: `Bạn đã đạt ${nextSteps}/${activeGoal.totalSteps} ${activeGoal.unit} cho mục tiêu hiện tại.`,
        triggerKey: prev.triggerKey + 1,
      }));
    }
  };

  const handleResetGoal = () => {
    setProgressMap((prev) => ({ ...prev, [activeGoal.id]: 0 }));
    setBannerState((prev) => ({ ...prev, visible: false }));
  };

  const actionLabel = isCompleted
    ? '↻ Bắt đầu lại mục tiêu'
    : completedSteps === 0
    ? '▶ Bắt đầu thực hiện'
    : `+ Hoàn thành ${activeGoal.unit} ${completedSteps + 1}/${activeGoal.totalSteps}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#064E3B" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <View style={styles.brandRow}>
                <Text style={styles.headerTitle}>GoalTracker</Text>
                <View style={styles.appBadge}>
                  <Text style={styles.appBadgeText}>AnimateApp</Text>
                </View>
              </View>
              <Text style={styles.headerSub}>
                {STUDENT_INFO.name} · {STUDENT_INFO.mssv} · {STUDENT_INFO.className}
              </Text>
            </View>

            <View style={styles.streakPill}>
              <Text style={styles.streakPillText}>
                🏆 {completedGoalsCount}/{GOALS_DATA.length} xong
              </Text>
            </View>
          </View>
        </View>

        {/* Thanh chọn mục tiêu */}
        <View style={styles.goalSelectorWrap}>
          <Text style={styles.sectionHeading}>Chọn mục tiêu học tập & rèn luyện</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {GOALS_DATA.map((goal) => {
              const active = goal.id === activeGoal.id;
              return (
                <TouchableOpacity
                  key={goal.id}
                  style={[styles.goalChip, active && styles.goalChipActive]}
                  activeOpacity={0.85}
                  onPress={() => handleSelectGoal(goal.id)}
                >
                  <Text style={styles.goalChipIcon}>{goal.icon}</Text>
                  <Text style={[styles.goalChipText, active && styles.goalChipTextActive]}>
                    {goal.category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Khu vực chính: ProgressCard + ActionButton + AnimatedMessage */}
        <View style={styles.mainSection}>
          <ProgressCard goal={activeGoal} completedSteps={completedSteps} />

          <View style={styles.actionWrap}>
            <ActionButton
              label={actionLabel}
              isCompleted={isCompleted}
              onPress={handleMainAction}
            />

            {completedSteps > 0 && !isCompleted ? (
              <TouchableOpacity
                style={styles.secondaryResetBtn}
                activeOpacity={0.85}
                onPress={handleResetGoal}
              >
                <Text style={styles.secondaryResetText}>Đặt lại tiến độ (0%)</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <AnimatedMessage
            visible={bannerState.visible}
            isCompleted={isCompleted}
            title={bannerState.title}
            message={bannerState.message}
            triggerKey={bannerState.triggerKey}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
