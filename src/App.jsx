import React from 'react';
import TodoList from './TodoList';
import { ToastContainer } from 'kitzo';

const App = () => {
  return (
    <div className='h-screen pb-100'>
    <TodoList></TodoList>

      <ToastContainer position={'top-right'}></ToastContainer>
    </div>
  );
};

export default App;
