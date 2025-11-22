import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Heart, Dumbbell, Flower2, Wind } from 'lucide-react-native';

const workouts = [
  { id: 'cardio', name: 'Cardio', icon: Heart, color: '#ef4444', duration: 30 },
  { id: 'strength', name: 'Strength', icon: Dumbbell, color: '#f59e0b', duration: 45 },
  { id: 'yoga', name: 'Yoga', icon: Flower2, color: '#8b5cf6', duration: 60 },
  { id: 'stretching', name: 'Stretching', icon: Wind, color: '#06b6d4', duration: 20 },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleWorkoutSelect = (workout: typeof workouts[0]) => {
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
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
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
                activeOpacity={0.7}>
                <View style={[styles.iconContainer, { backgroundColor: `${workout.color}15` }]}>
                  <Icon size={40} color={workout.color} strokeWidth={2} />
                </View>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={styles.workoutDuration}>{workout.duration} min</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 8,
    marginBottom: 32,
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
