import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { Heart, Dumbbell, Flower2, Wind, Calendar } from 'lucide-react-native';
import { supabase, Workout } from '@/lib/supabase';
import { SafeAreaView } from 'react-native-safe-area-context';

const workoutIcons: Record<string, any> = {
  cardio: Heart,
  strength: Dumbbell,
  yoga: Flower2,
  stretching: Wind,
};

const workoutColors: Record<string, string> = {
  cardio: '#ef4444',
  strength: '#f59e0b',
  yoga: '#8b5cf6',
  stretching: '#06b6d4',
};

export default function HistoryScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('Fitness_Table')
        .select('*')
        .order('completed_at', { ascending: false });

      console.log('fetchWorkouts response:', { data, error });

      if (error) throw error;

      setWorkouts(data || []);

      const today = new Date().toDateString();
      const todayWorkouts = (data || []).filter(
        (w) => new Date(w.completed_at).toDateString() === today
      );
      setTodayCount(todayWorkouts.length);
    } catch (error) {
      console.error('Error fetching workouts:', error);
      try {
        alert(
          error instanceof Error ? error.message : 'Error fetching workouts'
        );
      } catch (e) {
        // ignore (some platforms may not support alert)
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setIsRefreshing(true);
    try {
      const { data, error } = await supabase
        .from('Fitness_Table')
        .select('*')
        .order('completed_at', { ascending: false });

      console.log('Refresh response:', { data, error });

      if (error) throw error;

      setWorkouts(data || []);

      const today = new Date().toDateString();
      const todayWorkouts = (data || []).filter(
        (w) => new Date(w.completed_at).toDateString() === today
      );
      setTodayCount(todayWorkouts.length);
    } catch (error) {
      console.error('Error refreshing workouts:', error);
      try {
        alert(
          error instanceof Error ? error.message : 'Error refreshing workouts'
        );
      } catch (e) {
        // ignore
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const renderWorkoutItem = ({ item }: { item: Workout }) => {
    const Icon = workoutIcons[item.workout_type] || Dumbbell;
    const color = workoutColors[item.workout_type] || '#6b7280';

    return (
      <View style={styles.workoutItem}>
        <View
          style={[
            styles.workoutIconContainer,
            { backgroundColor: `${color}15` },
          ]}
        >
          <Icon size={28} color={color} />
        </View>
        <View style={styles.workoutDetails}>
          <Text style={styles.workoutName}>{item.workout_name}</Text>
          <View style={styles.workoutMeta}>
            <Text style={styles.workoutMetaText}>{item.duration} min</Text>
            <View style={styles.dot} />
            <Text style={styles.workoutMetaText}>
              {formatTime(item.completed_at)}
            </Text>
          </View>
        </View>
        <Text style={styles.workoutDate}>{formatDate(item.completed_at)}</Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10b981" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <>
      <SafeAreaView style={styles.container}>
        <FlatList
          data={workouts}
          renderItem={renderWorkoutItem}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              colors={['#10b981']}
              tintColor="#10b981"
              title="Pull to refresh"
              titleColor="#6b7280"
            />
          }
          ListHeaderComponent={
            <View style={styles.content}>
              <View style={styles.header}>
                <Text style={styles.title}>Workout History</Text>
                <View style={styles.todayBadge}>
                  <Calendar size={16} color="#10b981" />
                  <Text style={styles.todayText}>
                    {todayCount} {todayCount === 1 ? 'workout' : 'workouts'}{' '}
                    today
                  </Text>
                </View>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconContainer}>
                <Dumbbell size={64} color="#d1d5db" />
              </View>
              <Text style={styles.emptyTitle}>No workouts yet</Text>
              <Text style={styles.emptySubtitle}>
                Complete your first workout to see it here
              </Text>
            </View>
          }
        />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 20,
    paddingBottom: 90,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  todayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#d1fae5',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  todayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    gap: 12,
    paddingBottom: 20,
  },
  workoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  workoutIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  workoutDetails: {
    flex: 1,
  },
  workoutName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  workoutMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  workoutMetaText: {
    fontSize: 14,
    color: '#6b7280',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#d1d5db',
  },
  workoutDate: {
    fontSize: 14,
    color: '#9ca3af',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});
