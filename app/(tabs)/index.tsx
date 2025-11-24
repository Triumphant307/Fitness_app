import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Heart,
  Dumbbell,
  Flower2,
  Wind,
  Zap,
  Bike,
  Waves,
  Mountain,
  Brain,
  Swords,
  Footprints,
  Trophy,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const workouts = [
  { id: 'cardio', name: 'Cardio', icon: Heart, color: '#ef4444', duration: 30 },
  { id: 'strength', name: 'Strength', icon: Dumbbell, color: '#f59e0b', duration: 45 },
  { id: 'yoga', name: 'Yoga', icon: Flower2, color: '#8b5cf6', duration: 60 },
  { id: 'stretching', name: 'Stretching', icon: Wind, color: '#06b6d4', duration: 20 },
  { id: 'hiit', name: 'HIIT', icon: Zap, color: '#f97316', duration: 25 },
  { id: 'cycling', name: 'Cycling', icon: Bike, color: '#22c55e', duration: 45 },
  { id: 'swimming', name: 'Swimming', icon: Waves, color: '#3b82f6', duration: 40 },
  { id: 'hiking', name: 'Hiking', icon: Mountain, color: '#15803d', duration: 90 },
  { id: 'pilates', name: 'Pilates', icon: Footprints, color: '#ec4899', duration: 50 },
  { id: 'boxing', name: 'Boxing', icon: Swords, color: '#dc2626', duration: 45 },
  { id: 'meditation', name: 'Meditation', icon: Brain, color: '#6366f1', duration: 15 },
  { id: 'crossfit', name: 'CrossFit', icon: Trophy, color: '#171717', duration: 60 },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleWorkoutSelect = (workout: (typeof workouts)[0]) => {
    router.push({
      pathname: '/timer',
      params: {
        workoutId: workout.id,
        workoutName: workout.name,
        duration: workout.duration,
        color: workout.color,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <Text style={styles.title}>Choose Your Workout</Text>
        <Text style={styles.subtitle}>Select a workout to get started</Text>

        <View style={styles.workoutsGrid}>
          {workouts.map((workout) => {
            const Icon = workout.icon;
            return (
              <TouchableOpacity
                key={workout.id}
                style={[styles.workoutCard, { borderColor: workout.color }]}
                onPress={() => handleWorkoutSelect(workout)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: `${workout.color}15` }]}>
                  <Icon size={40} color={workout.color} strokeWidth={2} />
                </View>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={styles.workoutDuration}>{workout.duration} min</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 90,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  workoutsGrid: {
    gap: 16,
  },
  workoutCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  workoutName: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  workoutDuration: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
});
