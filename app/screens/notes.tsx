import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  organism?: string; // Optional field to link notes to specific organisms
}

export default function NotesScreen() {
  const params = useLocalSearchParams();
  const organismParam = params.organism as string || '';
  
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Oak Tree Characteristics',
      content: 'Large deciduous tree with lobed leaves and acorns. Found in temperate regions.',
      date: '2023-05-15',
    },
    {
      id: '2',
      title: 'Medicinal Plants',
      content: 'Aloe vera gel is excellent for skin healing. Lavender has calming properties.',
      date: '2023-05-10',
    },
    {
      id: '3',
      title: 'Butterfly Garden Tips',
      content: 'Plant native flowers to attract local butterfly species. Include both nectar and host plants.',
      date: '2023-05-05',
    },
  ]);
  
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [organismName, setOrganismName] = useState<string>('');

  // When the screen loads with an organism parameter, auto-open the note creation modal
  useEffect(() => {
    if (organismParam) {
      setOrganismName(organismParam);
      setNewNote({ 
        title: `Notes on ${organismParam}`, 
        content: `Observations about ${organismParam}:\n\n` 
      });
      setEditingNote(null);
      setShowNoteModal(true);
    }
  }, [organismParam]);

  // Function to create a note with organism context
  const createNoteForOrganism = (organism: string) => {
    setOrganismName(organism);
    setNewNote({ 
      title: `Notes on ${organism}`, 
      content: `Observations about ${organism}:\n\n` 
    });
    setEditingNote(null);
    setShowNoteModal(true);
  };

  const handleAddNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      const note = {
        id: (notes.length + 1).toString(),
        title: newNote.title,
        content: newNote.content,
        date: new Date().toISOString().split('T')[0],
        organism: organismName || undefined
      };
      setNotes([note, ...notes]);
      setNewNote({ title: '', content: '' });
      setOrganismName('');
      setShowNoteModal(false);
    }
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setNewNote({ title: note.title, content: note.content });
    setOrganismName(note.organism || '');
    setShowNoteModal(true);
  };

  const handleUpdateNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      const updatedNotes = notes.map(note => 
        editingNote && note.id === editingNote.id 
          ? { ...note, title: newNote.title, content: newNote.content, organism: organismName || undefined } 
          : note
      );
      setNotes(updatedNotes);
      setNewNote({ title: '', content: '' });
      setOrganismName('');
      setEditingNote(null);
      setShowNoteModal(false);
    }
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const renderNote = ({ item }: { item: Note }) => (
    <View style={styles.noteCard}>
      <View style={styles.noteHeader}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteDate}>{item.date}</Text>
      </View>
      {item.organism && (
        <View style={styles.organismTag}>
          <Text style={styles.organismTagText}>About: {item.organism}</Text>
        </View>
      )}
      <Text style={styles.noteContent}>{item.content}</Text>
      <View style={styles.noteActions}>
        <TouchableOpacity 
          style={styles.editButton} 
          onPress={() => handleEditNote(item)}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.deleteButton} 
          onPress={() => handleDeleteNote(item.id)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Notes</Text>
      
      {notes.length === 0 ? (
        <View style={styles.emptyNotes}>
          <Text style={styles.emptyNotesText}>No notes yet. Tap the + button to add your first note!</Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          renderItem={renderNote}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.notesList}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => {
          setEditingNote(null);
          setNewNote({ title: '', content: '' });
          setOrganismName('');
          setShowNoteModal(true);
        }}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Add/Edit Note Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showNoteModal}
        onRequestClose={() => setShowNoteModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingNote ? 'Edit Note' : 'Add New Note'}
            </Text>
            
            <TextInput
              style={styles.input}
              placeholder="Note title"
              placeholderTextColor="#757575"
              value={newNote.title}
              onChangeText={(text) => setNewNote({ ...newNote, title: text })}
            />
            
            {organismName ? (
              <View style={styles.organismInfo}>
                <Text style={styles.organismInfoText}>Creating note about: {organismName}</Text>
              </View>
            ) : null}
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Note content"
              placeholderTextColor="#757575"
              multiline
              numberOfLines={6}
              value={newNote.content}
              onChangeText={(text) => setNewNote({ ...newNote, content: text })}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => {
                  setShowNoteModal(false);
                  setEditingNote(null);
                  setNewNote({ title: '', content: '' });
                  setOrganismName('');
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]} 
                onPress={editingNote ? handleUpdateNote : handleAddNote}
              >
                <Text style={styles.saveButtonText}>{editingNote ? 'Update' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9', // Soft nature green
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32', // Brand green
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  emptyNotes: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyNotesText: {
    color: '#757575', // Neutral gray
    fontSize: 16,
    textAlign: 'center',
  },
  notesList: {
    paddingBottom: 20,
  },
  noteCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333', // Deep charcoal
  },
  noteDate: {
    fontSize: 12,
    color: '#757575', // Neutral gray
  },
  organismTag: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  organismTagText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
  },
  noteContent: {
    fontSize: 14,
    color: '#757575', // Neutral gray
    lineHeight: 20,
    marginBottom: 15,
  },
  noteActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editButton: {
    backgroundColor: '#FFB74D', // Fresh orange
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
    marginRight: 10,
  },
  editButtonText: {
    color: '#1B5E20', // Darker green
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FFB74D', // Fresh orange
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: '#1B5E20', // Darker green
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#FFB74D', // Fresh orange
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fabText: {
    fontSize: 30,
    color: '#1B5E20', // Darker green
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(232, 245, 233, 0.8)', // Soft nature green with opacity
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32', // Brand green
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: '#333333', // Deep charcoal
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  organismInfo: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  organismInfoText: {
    color: '#2E7D32',
    fontSize: 14,
    fontWeight: '600',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  modalButton: {
    borderRadius: 10,
    padding: 15,
    flex: 1,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#E0E0E0',
    marginRight: 10,
  },
  cancelButtonText: {
    color: '#333333', // Deep charcoal
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#FFB74D', // Fresh orange
    marginLeft: 10,
  },
  saveButtonText: {
    color: '#1B5E20', // Darker green
    fontWeight: 'bold',
  },
});