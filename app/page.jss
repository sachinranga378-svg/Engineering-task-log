"use client";
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // Fetch tasks
  useEffect(() => {
    async function fetchTasks() {
      const { data } = await supabase.from('tasks').select('*');
      setTasks(data || []);
    }
    fetchTasks();
  }, []);

  // Add task
  async function addTask() {
    if (!input) return;
    const { data } = await supabase.from('tasks').insert([{ title: input }]).select();
    if (data) setTasks([...tasks, ...data]);
    setInput('');
  }

  return (
    <main className="p-10 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-5">Engineering Task Log</h1>
      <div className="flex gap-2 mb-5">
        <input 
          className="border p-2 flex-grow" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="New experiment or task..."
        />
        <button onClick={addTask} className="bg-blue-600 text-white px-4 py-2">Add</button>
      </div>
      <ul>
        {tasks.map(t => (
          <li key={t.id} className="border-b p-2 flex justify-between">
            {t.title}
            <span className="text-sm text-gray-500">{t.status}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}