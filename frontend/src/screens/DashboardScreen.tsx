import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl, Modal, TextInput, ActivityIndicator } from 'react-native';
import { getTasks, createTask, updateTask, deleteTask, Task } from '../api/tasks';
import Toast from 'react-native-toast-message';

const DashboardScreen = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks(filter);
      setTasks(data);
    } catch (error: any) {
      Toast.show({ type: 'error', text1: 'Failed to fetch tasks' });
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  };

  const handleCreateTask = async () => {
    if (!title.trim()) {
      Toast.show({ type: 'error', text1: 'Title is required' });
      return;
    }
    try {
      await createTask({ title, description });
      setModalVisible(false);
      setTitle('');
      setDescription('');
      fetchTasks();
      Toast.show({ type: 'success', text1: 'Task created!' });
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Failed to create task' });
    }
  };

  const toggleTaskStatus = async (task: Task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      await updateTask(task.id, { status: newStatus });
      fetchTasks();
      Toast.show({ type: 'success', text1: 'Task updated!' });
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Failed to update task' });
    }
  };

  const renderTask = ({ item }: { item: Task }) => (
    <TouchableOpacity style={styles.taskItem} onPress={() => toggleTaskStatus(item)}>
      <View style={styles.taskContent}>
        <Text style={[styles.taskTitle, item.status === 'Completed' && styles.completed]}>{item.title}</Text>
        {item.description && <Text style={styles.taskDescription}>{item.description}</Text>}
        <Text style={styles.taskStatus}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tasks</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.addButtonText}>+ Add Task</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity style={[styles.filterButton, !filter && styles.activeFilter]} onPress={() => setFilter(undefined)}>
          <Text>All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterButton, filter === 'Pending' && styles.activeFilter]} onPress={() => setFilter('Pending')}>
          <Text>Pending</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterButton, filter === 'Completed' && styles.activeFilter]} onPress={() => setFilter('Completed')}>
          <Text>Completed</Text>
        </TouchableOpacity>
      </View>

      {loading && !refreshing ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : (
        <FlatList
          data={tasks}
          renderItem={renderTask}
          keyExtractor={(item) => item.id.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={<Text style={styles.emptyText}>No tasks found</Text>}
        />
      )}

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create New Task</Text>
            <TextInput
              style={styles.input}
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Description (optional)"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.createButton} onPress={handleCreateTask}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  addButton: { backgroundColor: '#007AFF', padding: 10, borderRadius: 8 },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  filterContainer: { flexDirection: 'row', padding: 10, backgroundColor: '#fff', marginBottom: 10 },
  filterButton: { flex: 1, padding: 10, alignItems: 'center', marginHorizontal: 5, borderRadius: 8, backgroundColor: '#f0f0f0' },
  activeFilter: { backgroundColor: '#007AFF' },
  loader: { marginTop: 50 },
  taskItem: { backgroundColor: '#fff', padding: 15, marginHorizontal: 10, marginVertical: 5, borderRadius: 8 },
  taskContent: { flex: 1 },
  taskTitle: { fontSize: 16, fontWeight: 'bold' },
  completed: { textDecorationLine: 'line-through', color: '#999' },
  taskDescription: { fontSize: 14, color: '#666', marginTop: 5 },
  taskStatus: { fontSize: 12, color: '#007AFF', marginTop: 5 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999' },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#fff', margin: 20, padding: 20, borderRadius: 8 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: '#f5f5f5', padding: 15, borderRadius: 8, marginBottom: 10 },
  textArea: { height: 100, textAlignVertical: 'top' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  cancelButton: { flex: 1, padding: 15, alignItems: 'center', marginRight: 10, borderRadius: 8, backgroundColor: '#f0f0f0' },
  createButton: { flex: 1, padding: 15, alignItems: 'center', borderRadius: 8, backgroundColor: '#007AFF' },
  createButtonText: { color: '#fff', fontWeight: 'bold' },
});

export default DashboardScreen;
