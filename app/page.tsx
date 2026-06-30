"use client";
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

interface Task {
  id: number;
  title: string;
  is_done: boolean;
  priority: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    async function loadTasks() {
      const { data, error } = await supabase.from('tasks').select('*');
      if (error) console.error("Error loading tasks:", error);
      else if (data) setTasks(data);
    }
    loadTasks();
  }, []);

  async function addTask() {
    if (!input.trim()) return;
    const { data, error } = await supabase
      .from('tasks')
      .insert([{ title: input, priority: priority }])
      .select();

    if (error) console.error("Supabase Error:", error);
    else if (data) {
      setTasks([...tasks, ...data]);
      setInput('');
    }
  }

  async function startEditing(task: Task) {
    setEditingId(task.id);
    setEditValue(task.title);
  }

  async function saveEdit(id: number) {
    const { error } = await supabase
      .from('tasks')
      .update({ title: editValue })
      .eq('id', id);

    if (!error) {
      setTasks(tasks.map(t => t.id === id ? { ...t, title: editValue } : t));
      setEditingId(null);
    }
  }

  function getPriorityColor(priority: string) {
    switch (priority) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      default: return '#6b7280';
    }
  }

  async function deleteTask(id: number) {
    await supabase.from('tasks').delete().eq('id', id);
    setTasks(tasks.filter((t) => t.id !== id));
  }

  async function toggleTask(id: number, currentStatus: boolean) {
    const { error } = await supabase
      .from('tasks')
      .update({ is_done: !currentStatus })
      .eq('id', id);

    if (!error) {
      setTasks(tasks.map(t => t.id === id ? { ...t, is_done: !currentStatus } : t));
    }
  }

  const filteredTasks = filter === "All" ? tasks : tasks.filter(t => t.priority === filter);
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const priorityOrder: { [key: string]: number } = { 'High': 1, 'Medium': 2, 'Low': 3 };
    return (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4);
  });

  return (
    <main style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', color: 'white' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>Engineering Task Log</h1>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input style={{ padding: '10px', color: 'black', flexGrow: 1 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="New task..." />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: '10px', color: 'black', backgroundColor: 'white' }}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <button onClick={addTask} style={{ padding: '10px 20px', background: 'blue', color: 'white', cursor: 'pointer' }}>Add</button>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '5px' }}>
        {["All", "High", "Medium", "Low"].map((level) => (
          <button key={level} onClick={() => setFilter(level)} style={{ padding: '5px 15px', backgroundColor: filter === level ? '#3b82f6' : '#374151', borderRadius: '20px', cursor: 'pointer', border: 'none', color: 'white' }}>{level}</button>
        ))}
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {sortedTasks.map((t) => (
          <li key={t.id} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', backgroundColor: '#1f2937', borderRadius: '8px', borderLeft: `5px solid ${getPriorityColor(t.priority)}`, flexGrow: 1 }}>
              <input type="checkbox" checked={t.is_done} onChange={() => toggleTask(t.id, t.is_done)} />
              
              {/* EDITING LOGIC IS NOW HERE INSIDE THE MAP */}
              {editingId === t.id ? (
                <input 
                  value={editValue} 
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={() => saveEdit(t.id)}
                  autoFocus
                  style={{ color: 'black', padding: '5px', flexGrow: 1 }}
                />
              ) : (
                <span onClick={() => startEditing(t)} style={{ cursor: 'pointer', textDecoration: t.is_done ? 'line-through' : 'none', flexGrow: 1 }}>
                  {t.title}
                </span>
              )}
              
              <small style={{ color: '#9ca3af', fontWeight: 'bold' }}>{t.priority}</small>
            </div>
            <button onClick={() => deleteTask(t.id)} style={{ color: '#f87171', cursor: 'pointer', background: 'none', border: 'none' }}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}