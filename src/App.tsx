import './layout.css'
import {useDraggable} from '@dnd-kit/react';
import {useDroppable} from '@dnd-kit/react';
import { DragDropProvider } from '@dnd-kit/react';
import { useState, useEffect } from 'react';
import { supabase } from './supabase';

interface Task {
  id: string;
  title: string;
  status: string;
  user_id: string;
  created_at: string;
  description: string;
}


// Draggable elements will be our cards
function Draggable({id, cardTitle, cardBody}: {id: string; cardTitle: string; cardBody: string}) {
    const {ref} = useDraggable({
      id,
    });

    return (
        <div ref={ref} className='card'>
            <h3>{cardTitle}</h3>
            <details>
                <summary>Show More</summary>
                <p>{cardBody}</p>
            </details>
        </div>
    )
}

function Droppable({id, title, children}: {id: string; title: string; children?: React.ReactNode}) {
    const {ref} = useDroppable({ id });


    return (
      <div className='panel'>
        <div className='panel-header'>{title}</div>
        <div ref={ref} className='panel-content'>
          {children}
        </div>
      </div>
    );
}

function AddTaskModal({ onSave, onClose }: { onSave: (title: string, desc: string) => void, onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add New Task</h2>
        <input placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
        <div className="modal-actions">
          <button style={{marginRight: '10px', padding: '5px'}} onClick={() => onSave(title, desc)}>Save Task</button>
          <button style={{marginRight: '10px', padding: '5px'}} onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}


function App() {  
  const columns = [
    { id: 'backlog', title: 'Backlog' },
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'in-review', title: 'In Review' },
    { id: 'done', title: 'Done' }
  ];



  // Made stateful so that the card can be re-rendered.
  const [tasks, setTasks] = useState<Task[]>([]);



  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const getSession = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        setUserId(user.id);
      } else {
        const { data } = await supabase.auth.signInAnonymously();
        if (data.user) setUserId(data.user.id);
      }
    };

    getSession();
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveTask = async (title: string, desc: string) => {
      if (!userId) return;

      const { data, error } = await supabase
        .from('tasks')
        .insert([{ 
          title: title, 
          description: desc, 
          status: 'backlog', 
          user_id: userId 
        }])
        .select(); // .select() returns the newly created row

      if (data) {
        setTasks([...tasks, data[0]]); // Update UI
        setIsModalOpen(false); // Close modal
      }
      if (error) console.error(error);
  };

  useEffect(() => {

    if (!userId) return;

    async function fetchTasks() {
      const { data, error } = await supabase.from('tasks').select('*').eq('user_id', userId); // Get all tasks from 'tasks' table

      if (data) setTasks(data); // If not empty, call 'setTasks' to update 'tasks'
      if (error) console.log(error); // if error, send it to the console


    }

    fetchTasks();
  }, [userId]) // '[]' --> render once at launch. No more.


  return (
    <DragDropProvider

        onDragEnd={async (event) => {
          const { source, target } = event.operation;

          if (target) {
            const taskId = String(source?.id); // could be null
            const newStatus = String(target.id); // needs explicit casting (for Typescript)

            setTasks((prevTasks) =>
              prevTasks.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task
              )
            );

            const { error } = await supabase
              .from('tasks')
              .update({ status: newStatus })
              .eq('id', taskId);

            if (error) {
              console.error("Failed to update task status:", error);
            }
          }
        }}
    >

      {isModalOpen && (
        <AddTaskModal 
          onSave={handleSaveTask} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}


    <div id='genesis' style={{backgroundColor: "#878db0"}}>
      <div id='topbar'>
        <button style={{marginRight: '10px', padding: '5px'}} onClick={() => setIsModalOpen(true)}>Add New Task</button>
        <p style={{backgroundColor: "white", padding: "4px"}}>Guest</p>
      </div>

      <div id='body'>
        {columns.map((col) => (
          <Droppable key={col.id} id={col.id} title={col.title}>
            {
              tasks.filter((task) => task.status === col.id).map((task) => (
                <Draggable key={task.id} id={task.id} cardTitle={task.title} cardBody={task.description}></Draggable>
              ))
            }
          </Droppable>
        ))}
      </div>
    </div>

    </DragDropProvider>
  );
}

export default App