import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Quiz data
const quizData: Record<number, any> = {
  1: {
    id: 1,
    title: "Plant Identification Challenge",
    question: "Which plant is shown in this image?",
    type: "image",
    image: "🍃",
    options: [
      "Oak Leaf",
      "Maple Leaf",
      "Birch Leaf",
      "Pine Needle"
    ],
    correctAnswer: 1,
    explanation: "This is a maple leaf, identifiable by its distinctive lobed shape with pointed edges. Maple trees are known for their beautiful fall colors and syrup production."
  },
  2: {
    id: 2,
    title: "Bird Sound Identification",
    question: "Which bird makes this sound? 🎶",
    type: "audio",
    audioDescription: "A melodious song with clear, repeated notes",
    options: [
      "Robin",
      "Cardinal",
      "Blue Jay",
      "Mockingbird"
    ],
    correctAnswer: 0,
    explanation: "The American Robin is known for its cheerful, melodic song that often begins with several clear, repeated notes. It's one of the most recognizable bird songs in North America."
  },
  3: {
    id: 3,
    title: "Marine Biology Facts",
    question: "True or False: Octopuses have three hearts",
    type: "boolean",
    options: [
      "True",
      "False"
    ],
    correctAnswer: 0,
    explanation: "True! Octopuses have three hearts. Two pump blood to the gills, while the third pumps blood to the rest of the body. The main heart actually stops beating when the octopus swims."
  },
  4: {
    id: 4,
    title: "Medicinal Plants",
    question: "Which of these is a well-known medicinal plant?",
    type: "multiple",
    options: [
      "Aloe Vera",
      "Dandelion",
      "Poison Ivy",
      "Both A and B"
    ],
    correctAnswer: 3,
    explanation: "Both Aloe Vera and Dandelion have medicinal properties. Aloe Vera is used for skin healing, while Dandelion has been used for digestive health and as a diuretic."
  },
  5: {
    id: 5,
    title: "Nature Facts",
    question: "What's the largest living organism on Earth?",
    type: "multiple",
    options: [
      "Blue Whale",
      "Giant Sequoia",
      "Honey Fungus",
      "Coral Reef"
    ],
    correctAnswer: 2,
    explanation: "The Honey Fungus (Armillaria ostoyae) in Oregon is considered the largest living organism, covering over 2,200 acres. While Blue Whales are the largest animals, this fungus is a single organism that continues to grow."
  }
};

const QuizScreen = () => {
  const router = useRouter();
  const { quizId } = useLocalSearchParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const quiz = quizData[parseInt(quizId as string)] || quizData[1];
  const question = quiz;

  const handleSelectOption = (optionIndex: number) => {
    if (!showResult) {
      setSelectedOption(optionIndex);
    }
  };

  const handleCheckAnswer = () => {
    if (selectedOption !== null) {
      setShowResult(true);
      if (selectedOption === question.correctAnswer) {
        setScore(score + 1);
      }
    }
  };

  const handleNextQuestion = () => {
    setShowResult(false);
    setSelectedOption(null);
    setQuizCompleted(true);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const handleGoBack = () => {
    if (quizCompleted) {
      router.back();
    } else {
      Alert.alert(
        "Exit Quiz",
        "Are you sure you want to exit? Your progress will be lost.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Exit", onPress: () => router.back() }
        ]
      );
    }
  };

  if (quizCompleted) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Quiz Complete!</Text>
          <View style={{ width: 30 }} />
        </View>

        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Your Results</Text>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>{score}</Text>
            <Text style={styles.scoreTotal}>/1</Text>
          </View>
          <Text style={styles.scoreLabel}>Correct Answers</Text>
          
          <View style={styles.explanationCard}>
            <Text style={styles.explanationTitle}>Explanation</Text>
            <Text style={styles.explanationText}>{question.explanation}</Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.restartButton} onPress={handleRestartQuiz}>
              <Text style={styles.restartButtonText}>Try Again</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.continueButton} onPress={() => router.back()}>
              <Text style={styles.continueButtonText}>Back to Explore</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{quiz.title}</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question}</Text>
          
          {question.image && (
            <View style={styles.imageContainer}>
              <Text style={styles.questionImage}>{question.image}</Text>
            </View>
          )}
          
          {question.audioDescription && (
            <View style={styles.audioContainer}>
              <Text style={styles.audioIcon}>🎶</Text>
              <Text style={styles.audioDescription}>{question.audioDescription}</Text>
            </View>
          )}
        </View>

        <View style={styles.optionsContainer}>
          {question.options.map((option: string, index: number) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedOption === index && styles.selectedOption,
                showResult && index === question.correctAnswer && styles.correctOption,
                showResult && selectedOption === index && selectedOption !== question.correctAnswer && styles.incorrectOption
              ]}
              onPress={() => handleSelectOption(index)}
              disabled={showResult}
            >
              <Text style={[
                styles.optionText,
                selectedOption === index && styles.selectedOptionText,
                showResult && index === question.correctAnswer && styles.correctOptionText,
                showResult && selectedOption === index && selectedOption !== question.correctAnswer && styles.incorrectOptionText
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {!showResult ? (
          <TouchableOpacity
            style={[styles.actionButton, selectedOption === null && styles.disabledButton]}
            onPress={handleCheckAnswer}
            disabled={selectedOption === null}
          >
            <Text style={styles.actionButtonText}>Check Answer</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.resultContainer}>
            <View style={styles.explanationCard}>
              <Text style={styles.explanationTitle}>Explanation</Text>
              <Text style={styles.explanationText}>{question.explanation}</Text>
            </View>
            <TouchableOpacity style={styles.actionButton} onPress={handleNextQuestion}>
              <Text style={styles.actionButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#F1F8E9',
  },
  backButton: {
    padding: 5,
  },
  backIcon: {
    fontSize: 24,
    color: '#2E7D32',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B5E20',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  questionCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1B5E20',
    textAlign: 'center',
    marginBottom: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  questionImage: {
    fontSize: 80,
  },
  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  audioIcon: {
    fontSize: 24,
    marginRight: 10,
    color: '#2E7D32',
  },
  audioDescription: {
    fontSize: 16,
    color: '#1B5E20',
    fontWeight: '500',
  },
  optionsContainer: {
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  selectedOption: {
    borderColor: '#2E7D32',
    backgroundColor: '#E8F5E9',
  },
  correctOption: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E8',
  },
  incorrectOption: {
    borderColor: '#F44336',
    backgroundColor: '#FFEBEE',
  },
  optionText: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  correctOptionText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  incorrectOptionText: {
    color: '#F44336',
    fontWeight: '600',
  },
  actionButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginVertical: 10,
  },
  disabledButton: {
    backgroundColor: '#BDBDBD',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    marginTop: 20,
  },
  explanationCard: {
    backgroundColor: '#FFF8E1',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 10,
  },
  explanationText: {
    fontSize: 14,
    color: '#5D4037',
    lineHeight: 20,
  },
  resultsContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1B5E20',
    textAlign: 'center',
    marginBottom: 30,
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#2E7D32',
  },
  scoreTotal: {
    fontSize: 24,
    color: '#757575',
    marginBottom: 8,
  },
  scoreLabel: {
    fontSize: 18,
    color: '#757575',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  restartButton: {
    backgroundColor: '#FFB74D',
    borderRadius: 15,
    padding: 15,
    flex: 0.45,
    alignItems: 'center',
  },
  restartButtonText: {
    color: '#1B5E20',
    fontSize: 16,
    fontWeight: '600',
  },
  continueButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 15,
    padding: 15,
    flex: 0.45,
    alignItems: 'center',
  },
  continueButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QuizScreen;