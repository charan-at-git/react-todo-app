import { useEffect, useState } from 'react'


function Styles() {
  return (
    <style>{`
      /* --- Google Font Import --- */
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

      /* --- Body & App Reset --- */
      body {
        font-family: 'Poppins', sans-serif;
        background-color: #f4f7f6; /* Soft off-white background */
        color: #333;
        display: flex;
        justify-content: center;
        padding-top: 5rem; /* Push content down from the top */
        min-height: 100vh;
        margin: 0;
      }

      /* This assumes your component is rendered inside a div with id="root".
         It centers your content.
      */
      #root {
        width: 100%;
        max-width: 600px; /* Max width for the app */
        padding: 1rem;
        text-align: center;
      }

      /* --- Headings --- */
      .main {
        font-size: 2.75rem; /* 44px */
        font-weight: 600;
        color: #2c3e50; /* Dark blue-gray */
        margin-bottom: 0.5rem; /* 8px */
      }

      h2 {
        font-size: 1.25rem; /* 20px */
        font-weight: 400;
        color: #7f8c8d; /* Muted gray */
        margin-bottom: 2.5rem; /* 40px */
      }

      /* --- Input & Button Container --- */
      .container {
        display: flex;
        justify-content: center;
        gap: 0.5rem; /* 8px space between items */
        width: 100%;
        margin: 0 auto;
        margin-bottom: 1rem; /* --- ADDED space below --- */
      }

      /* --- Input Field --- */
      .container input[name='text'] {
        flex-grow: 1; /* Allows input to take available space */
        border: 1px solid #bdc3c7; /* Light gray border */
        border-radius: 8px; /* Rounded corners */
        padding: 0.75rem 1rem; /* 12px 16px */
        font-size: 1rem; /* 16px */
        font-family: 'Poppins', sans-serif;
        color: #34495e; /* Dark text color */
        outline: none; /* Remove default blue outline on focus */
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
      }

      /* --- Input Focus State --- */
      .container input[name='text']:focus {
        border-color: #3498db; /* Blue border on focus */
        box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2); /* Soft blue glow */
      }

      /* --- Base Button Styling --- */
      .container button {
        border: none;
        border-radius: 8px; /* Rounded corners */
        padding: 0.75rem 1.25rem; /* 12px 20px */
        font-size: 1rem; /* 16px */
        font-weight: 500;
        font-family: 'Poppins', sans-serif;
        cursor: pointer;
        transition: all 0.3s ease;
        color: #fff; /* White text */
        white-space: nowrap; /* Prevents text from wrapping */
      }

      /* --- "Add" Button (first button) --- */
      .container button:first-of-type {
        background-color: #2ecc71; /* Green */
      }

      .container button:first-of-type:hover {
        background-color: #27ae60; /* Darker green on hover */
        transform: translateY(-2px); /* Slight lift */
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      }

      /* --- "Clear Input" Button (last button) --- */
      .container button:last-of-type {
        background-color: #95a5a6; /* Gray */
      }

      .container button:last-of-type:hover {
        background-color: #7f8c8d; /* Darker gray */
        transform: translateY(-2px); /* Slight lift */
      }
      
      
      /* --- STYLES FOR THE TO-DO LIST --- */

      /* Container for the list of tasks */
      .todos-list-container {
        margin-top: 1rem; /* Space between buttons and the list */
        display: flex;
        flex-direction: column;
        gap: 0.75rem; /* 12px space between tasks */
      }

      /* Individual task item (your ".todo.item") */
      .todo.item {
        background-color: #fff;
        border: 1px solid #ddd;
        border-radius: 8px; /* Rounded corners */
        padding: 1rem; /* 16px */
        font-size: 1rem; /* 16px */
        color: #34495e; /* Dark text */
        text-align: left; /* Align text to the left */
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        word-wrap: break-word; /* Ensure long tasks wrap */
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      
      /* --- NEW: Wrapper for the buttons on the right --- */
      .todo-buttons {
        display: flex;
        gap: 0.5rem;
        flex-shrink: 0;
      }


      /* --- ADDED: Span to hold the task text --- */
      .todo.item span {
        flex-grow: 1; /* Lets the text take up available space */
        padding-right: 1rem; /* Space between text and button */
        /* ADDED: Smooth transition for color and strikethrough */
        transition: color 0.3s ease, text-decoration 0.3s ease;
      }

      /* --- ADDED: Style for *when* the span has 'completed' class --- */
      /* This class is ONLY for the span */
      .todo.item span.completed {
        text-decoration: line-through;
        color: #7f8c8d; /* Muted gray */
      }

      /* --- UPDATED: Delete button inside the todo item --- */
      .todo-delete-btn {
        background-color: #e74c3c; /* Red */
        color: white; /* This will be the SVG stroke color */
        border: none;
        border-radius: 6px; /* Slightly smaller radius */
        padding: 0.5rem; /* Adjusted padding for an icon */
        cursor: pointer;
        transition: background-color 0.3s ease;
        flex-shrink: 0; /* Prevents button from shrinking */

        /* Added for SVG alignment */
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1; /* Helps with alignment */
        
        /* --- Re-adding styles for text, since SVG was removed --- */
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
        font-weight: 500;
        font-family: 'Poppins', sans-serif;
      }

      .todo-delete-btn:hover {
        background-color: #c0392b; /* Darker red on hover */
      }

      /* --- RENAMED: Style for the "Complete" button --- */
      /* Was ".completed", now ".toggle-complete-btn" */
      .toggle-complete-btn {
        background-color: #3498db; /* Blue */
        color: white;
        border: none;
        border-radius: 6px;
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
        font-weight: 500;
        font-family: 'Poppins', sans-serif;
        cursor: pointer;
        transition: background-color 0.3s ease;
        flex-shrink: 0;
      }
      
      /* --- RENAMED: Was ".completed:hover" --- */
      .toggle-complete-btn:hover {
        background-color: #2980b9; /* Darker blue */
      }
      
      /* --- NEW: Styles for View Toggles & New Buttons --- */
      .view-toggle-container {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
      }

      .view-toggle-btn {
        background-color: transparent;
        border: 2px solid #3498db;
        color: #3498db;
        border-radius: 8px;
        padding: 0.5rem 1rem;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        font-size: 0.9rem;
        cursor: pointer;
        transition: all 0.3s ease;
      }
      
      .view-toggle-btn.active {
        background-color: #3498db;
        color: white;
      }

      .view-toggle-btn:hover:not(.active) {
        background-color: rgba(52, 152, 219, 0.1);
      }
      
      .danger-zone-container {
        margin-top: 1rem;
        border-top: 1px solid #ddd;
        padding-top: 1rem;
      }
      
      .danger-zone-btn {
         background-color: #e74c3c; /* Red */
         color: white;
         border: none;
         border-radius: 8px;
         padding: 0.6rem 1rem;
         font-size: 0.9rem;
         font-weight: 500;
         font-family: 'Poppins', sans-serif;
         cursor: pointer;
         transition: all 0.3s ease;
         width: 100%;
      }
      
      .danger-zone-btn:hover {
        background-color: #c0392b;
      }

      /* --- NEW: Styles for Previous Task Buttons --- */
      .restore-btn {
        background-color: #2ecc71; /* Green */
        color: white;
        border: none;
        border-radius: 6px;
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
        font-weight: 500;
        font-family: 'Poppins', sans-serif;
        cursor: pointer;
        transition: background-color 0.3s ease;
        flex-shrink: 0;
      }
      
      .restore-btn:hover {
        background-color: #27ae60;
      }


      /* --- Responsive (Mobile) --- */
      @media (max-width: 600px) {
        body {
          padding-top: 2rem;
        }

        .main {
          font-size: 2.25rem; /* Smaller on mobile */
        }

        h2 {
          font-size: 1.1rem; /* Smaller on mobile */
          margin-bottom: 2rem;
        }

        /* Stack input and buttons vertically on small screens */
        .container {
          flex-direction: column;
          gap: 0.75rem; /* 12px */
        }

        .container button {
          width: 100%; /* Make buttons full-width */
        }

        .todo.item span {
          padding-right: 0.5rem;
        }
        
        .todo-buttons {
          gap: 0.4rem;
        }
      }
    `}</style>
  );
}


function App() {
  
  const [todo, settodo] = useState("")
  const [view, setView] = useState('current');
  
  const [todos, settodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  
  const [deletedTodos, setDeletedTodos] = useState(() => {
    const savedDeletedTodos = localStorage.getItem('deletedTodos');
    return savedDeletedTodos ? JSON.parse(savedDeletedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);
  
  useEffect(() => {
    localStorage.setItem('deletedTodos', JSON.stringify(deletedTodos));
  }, [deletedTodos]);
  

  function handleadd() {
    if (todo.trim() !== "") {
      settodos([...todos, { todo, iscompleted: false, id: Date.now() }])
      settodo(""); 
    }
  }

  function handleClearInput() {
    settodo("");
  }
  
  function handlechange(e) {
    settodo(e.target.value); 
  }

  function handleMoveToDeleted(idToClear){
    const taskToMove = todos.find(item => item.id === idToClear);
    
    if (taskToMove) {
      setDeletedTodos([...deletedTodos, { ...taskToMove, iscompleted: false }]);
    }
    
    const newtodos = todos.filter((item)=>item.id !== idToClear);
    settodos(newtodos);
  }

  function handleToggleComplete(idToToggle){
    const newTodos = todos.map(item => {
      if (item.id === idToToggle) {
        return { ...item, iscompleted: !item.iscompleted };
      }
      return item;
    });
    settodos(newTodos);
  }
  
  function handleClearAllCurrent() {
    const todosToMove = todos.map(item => ({ ...item, iscompleted: false }));
    setDeletedTodos([...deletedTodos, ...todosToMove]);
    settodos([]);
  }
  
  function handleRestoreTask(idToRestore) {
    const taskToRestore = deletedTodos.find(item => item.id === idToRestore);
    
    if (taskToRestore) {
      settodos([...todos, taskToRestore]);
    }
    
    const newDeletedTodos = deletedTodos.filter(item => item.id !== idToRestore);
    setDeletedTodos(newDeletedTodos);
  }

  function handlePermanentlyDelete(idToDelete) {
    const newDeletedTodos = deletedTodos.filter(item => item.id !== idToDelete);
    setDeletedTodos(newDeletedTodos);
  }
  
  function handleClearAllDeleted() {
    setDeletedTodos([]);
  }

  function handlekeydown(e) {
    if(e.key==='Enter'){
      handleadd();
    }

  }

  return (
    <>
      <Styles />
      
      <h1 className="main" >Get It Done!</h1>
      
      <div className="view-toggle-container">
        <button 
          className={`view-toggle-btn ${view === 'current' ? 'active' : ''}`}
          onClick={() => setView('current')}
        >
          Current Tasks ({todos.length})
        </button>
        <button 
          className={`view-toggle-btn ${view === 'previous' ? 'active' : ''}`}
          onClick={() => setView('previous')}
        >
          Previous Tasks ({deletedTodos.length})
        </button>
      </div>
      
      
      {view === 'current' ? (
        <>
          <h2>Add your Tasks!</h2>
          <div className='container'>
            <input name='text' value={todo} onChange={handlechange}  onKeyDown={handlekeydown} placeholder="Enter your task..."></input>
            <button onClick={handleadd}>Add</button>
            <button onClick={handleClearInput}>Clear Input</button>
          </div>

          <div className="todos-list-container">
            {todos.map(item => (
              <div key={item.id} className="todo item">
                <span className={item.iscompleted ? 'completed' : ''}>
                  {item.todo}
                </span>
                
                <div className="todo-buttons">
                  
                  <button 
                    className="toggle-complete-btn"  
                    onClick={() => handleToggleComplete(item.id)}
                  >
                    {item.iscompleted ? '↺' : '✔'}
                  </button>
                  <button className='todo-delete-btn' onClick={()=>handleMoveToDeleted(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {todos.length > 0 && (
            <div className="danger-zone-container">
              <button className="danger-zone-btn" onClick={handleClearAllCurrent}>
                Clear All Current Tasks
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <h2>Previously Deleted Tasks</h2>
          
          <div className="todos-list-container">
            {deletedTodos.map(item => (
              <div key={item.id} className="todo item">
                <span>{item.todo}</span>
                
                <div className="todo-buttons">
                  <button 
                    className="restore-btn"  
                    onClick={() => handleRestoreTask(item.id)}
                  >
                    Restore
                  </button>
                  <button className='todo-delete-btn' onClick={()=>handlePermanentlyDelete(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {deletedTodos.length > 0 && (
            <div className="danger-zone-container">
              <button className="danger-zone-btn" onClick={handleClearAllDeleted}>
                Permanently Delete All
              </button>
            </div>
          )}
        </>
      )}
      
    </>
  )
}

export default App