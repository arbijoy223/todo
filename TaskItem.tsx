
import React, { useState } from 'react';
import { TaskInstance } from '../types';

interface TaskItemProps {
  task: TaskInstance;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<TaskInstance>) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.name);
  const [editPoints, setEditPoints] = useState(task.points);

  const handleSave = () => {
    onUpdate(task.id, { name: editName, points: editPoints });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="flex flex-col md:flex-row items-center gap-5 p-6 mb-4 rounded-[2rem] bg-white dark:bg-slate-900 border-4 border-indigo-400 shadow-3xl animate-in zoom-in-95 duration-200">
        <input 
          type="text" 
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="flex-1 bg-transparent border-b-4 border-indigo-100 dark:border-slate-800 outline-none px-4 py-2 text-lg font-black text-slate-800 dark:text-slate-100"
          placeholder="New Task Name"
          autoFocus
        />
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 px-5 py-2 rounded-2xl">
             <span className="text-[10px] font-black mr-3 opacity-30 text-indigo-600">PTS</span>
             <input 
                type="number" 
                value={editPoints}
                onChange={(e) => setEditPoints(parseInt(e.target.value) || 0)}
                className="w-16 bg-transparent outline-none text-lg font-black text-center text-slate-800 dark:text-slate-100"
              />
          </div>
          <button onClick={handleSave} className="p-3 bg-indigo-600 text-white rounded-[1.2rem] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20 active:scale-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </button>
          <button onClick={() => setIsEditing(false)} className="p-3 bg-slate-200 dark:bg-slate-700 rounded-[1.2rem] transition-all text-slate-500 active:scale-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`group flex items-center justify-between p-6 mb-4 rounded-[2.5rem] transition-all duration-500 border border-transparent hover:translate-x-2
        ${task.completed 
          ? 'bg-emerald-500/10 dark:bg-emerald-500/5 border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.1)]' 
          : 'glass shadow-xl shadow-indigo-950/5 hover:bg-white dark:hover:bg-slate-800/80'
        }`}
    >
      <div className="flex items-center space-x-6 flex-1 cursor-pointer" onClick={() => onToggle(task.id)}>
        <div className={`w-9 h-9 rounded-[1.2rem] border-3 flex items-center justify-center transition-all duration-700
          ${task.completed 
            ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.5)]' 
            : 'border-slate-300 dark:border-slate-700 group-hover:border-indigo-500'}`}
        >
          {task.completed && (
            <svg className="w-6 h-6 text-white animate-in zoom-in duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span className={`text-lg font-black tracking-tight transition-all duration-500 ${task.completed ? 'text-slate-400 dark:text-slate-600 line-through' : 'text-slate-800 dark:text-slate-100'}`}>
          {task.name}
        </span>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 shadow-lg
          ${task.completed ? 'bg-emerald-500 text-white' : 'bg-gradient-to-tr from-indigo-600 to-cyan-600 text-white'}`}>
          {task.points} Pts
        </div>
        
        <div className="flex opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 space-x-1">
          <button 
            onClick={() => setIsEditing(true)}
            className="p-3 text-slate-400 hover:text-indigo-600 transition-all hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-2xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-3 text-slate-400 hover:text-rose-500 transition-all hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-2xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
