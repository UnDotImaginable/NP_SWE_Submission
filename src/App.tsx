import './layout.css'
import {useDraggable} from '@dnd-kit/react';
import {useDroppable} from '@dnd-kit/react';
import { DragDropProvider } from '@dnd-kit/react';
import { useState } from 'react';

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



function App() {  
  const columns = [
    { id: 'backlog', title: 'Backlog' },
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'in-review', title: 'In Review' },
    { id: 'done', title: 'Done' }
  ];

  // Made stateful so that the card can be re-rendered.
  const [tasks, setTasks] = useState([
    {id: 'task-1', status: 'backlog', heading: 'Clean your room, man!', description: 'Seriously. It\'s disgusting.'},
    {id: 'task-2', status: 'backlog', heading: 'Clean your room, man!', description: '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae nisi necessitatibus esse placeat quasi neque, velit, molestiae consequatur minus nobis molestias aspernatur? Aliquam non dolor nesciunt quaerat aliquid! Eligendi, ullam?'},
  ]);


  return (
    <DragDropProvider

        onDragEnd={(event) => {
          const { source, target } = event.operation;

          if (target) {
            const taskId = source?.id; // could be null
            const newStatus = String(target.id); // needs explicit casting (for Typescript)

            setTasks((prevTasks) =>
              prevTasks.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task
              )
            );
          }
        }}
    >


    <div id='genesis' style={{backgroundColor: "#878db0"}}>
      <div id='topbar'>
        <button style={{padding: "4px"}}>Add</button>
        <p style={{backgroundColor: "white", padding: "4px"}}>Guest</p>
      </div>

      <div id='body'>
        {columns.map((col) => (
          <Droppable key={col.id} id={col.id} title={col.title}>
            {
              tasks.filter((task) => task.status == col.id).map((task) => (
                <Draggable key={task.id} id={task.id} cardTitle={task.heading} cardBody={task.description}></Draggable>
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