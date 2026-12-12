import React, { useState } from 'react';
import { SafeAreaView, StatusBar, ScrollView, View, Text, TouchableOpacity } from 'react-native';

import { FLASHCARD_DECKS } from './data/flashcardsData';
import styles from './styles/flashcardStyles';
import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

/**
 * FlashCardApp — Bài tập 9: Ứng dụng Flashcard học từ vựng (Bai02 / Bt09)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [statusMap, setStatusMap] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectDeck = (deck) => {
    setSelectedDeck(deck);
    setCurrentIndex(0);
    setStatusMap({});
    setIsCompleted(false);
  };

  const handleMarkStatus = (status) => {
    if (!selectedDeck) return;
    const card = selectedDeck.cards[currentIndex];
    setStatusMap((prev) => ({ ...prev, [card.id]: status }));
  };

  const handleNext = () => {
    if (!selectedDeck) return;
    if (currentIndex + 1 < selectedDeck.cards.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setStatusMap({});
    setIsCompleted(false);
  };

  const cards = selectedDeck?.cards || [];
  const currentCard = cards[currentIndex];
  const rememberedCount = cards.filter((c) => statusMap[c.id] === 'remembered').length;
  const reviewCount = cards.filter((c) => statusMap[c.id] === 'review').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#312E81" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View>
              <View style={styles.brandRow}>
                <Text style={styles.headerTitle}>FlashCardApp</Text>
                <View style={styles.appPill}>
                  <Text style={styles.appPillText}>ANIMATED</Text>
                </View>
              </View>
              <Text style={styles.headerSub}>
                {selectedDeck
                  ? `Đang học: ${selectedDeck.title}`
                  : 'Trần Huỳnh Vũ · CD-CNTT18B33 · Chọn bộ từ vựng'}
              </Text>
            </View>

            {selectedDeck ? (
              <TouchableOpacity
                style={styles.backDeckBtn}
                onPress={() => setSelectedDeck(null)}
                activeOpacity={0.85}
              >
                <Text style={styles.backDeckText}>← Bộ từ</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <View style={styles.sectionWrap}>
          {!selectedDeck ? (
            <>
              <Text style={styles.sectionTitle}>Chọn bộ từ vựng ({FLASHCARD_DECKS.length} bộ)</Text>
              {FLASHCARD_DECKS.map((deck) => (
                <DeckCard key={deck.id} deck={deck} onSelect={handleSelectDeck} />
              ))}
            </>
          ) : isCompleted ? (
            <ResultSummary
              deckTitle={selectedDeck.title}
              totalCards={cards.length}
              rememberedCount={rememberedCount}
              reviewCount={reviewCount}
              onRestart={handleRestart}
              onChooseAnotherDeck={() => setSelectedDeck(null)}
            />
          ) : (
            <>
              <ProgressBar
                currentIndex={currentIndex}
                total={cards.length}
                rememberedCount={rememberedCount}
                reviewCount={reviewCount}
              />

              <Flashcard card={currentCard} />

              <StudyControls
                canGoBack={currentIndex > 0}
                isLastCard={currentIndex === cards.length - 1}
                currentStatus={statusMap[currentCard.id]}
                onMarkRemembered={() => handleMarkStatus('remembered')}
                onMarkReview={() => handleMarkStatus('review')}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
