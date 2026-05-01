import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import useDebounce from '../hooks/useDebounce';
import { useTodos, useAddTodo } from '../hooks/useTodos';

const Debounce = () => {
    // 1. Get access to the QueryClient instance for cache manipulation
    const queryClient = useQueryClient();
    
    const [searchValue, setSearchValue] = useState("");
    const [newTodoTitle, setNewTodoTitle] = useState("");
    
    // Using your custom useDebounce hook!
    const debouncedValue = useDebounce(searchValue, 1000);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
    }

    // 2. Using our brand new custom query hook!
    const { data: todos, isLoading, isError, error, isFetching } = useTodos();
    
    // 3. Using our brand new custom mutation hook!
    const addMutation = useAddTodo();

    const handleAddTodo = (e: React.FormEvent) => {
      e.preventDefault();
      if (newTodoTitle.trim()) {
        // We can hook into the onSuccess right here to clear the input
        addMutation.mutate(newTodoTitle, {
          onSuccess: () => setNewTodoTitle("")
        });
      }
    };

    const handleInvalidate = () => {
      // 4. Cache Invalidation
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    };

    const filteredTodos = todos?.filter((todo) => 
      todo.title.toLowerCase().includes(debouncedValue.toLowerCase())
    ) || [];

  return (
    <div className="glass-card" style={{ marginTop: '2rem' }}>
        <h3 className="glass-card-title">Advanced TanStack Query</h3>
        
        {/* Controls for caching and mutating */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-outline"
            onClick={handleInvalidate}
          >
            {isFetching ? 'Refetching (Background)...' : 'Force Invalidate Cache'}
          </button>
          
          <form onSubmit={handleAddTodo} style={{ display: 'flex', gap: '0.5rem', flex: 1, minWidth: '250px' }}>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Add new task..." 
              value={newTodoTitle} 
              onChange={(e) => setNewTodoTitle(e.target.value)} 
            />
            <button type="submit" className="btn btn-primary" disabled={addMutation.isPending}>
              {addMutation.isPending ? 'Adding...' : 'Add (Invalidates Cache)'}
            </button>
          </form>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1.5rem 0' }} />

        <div className="form-group">
          <input 
            type="text"
            className="form-control"
            placeholder="Search todos..."
            value={searchValue} 
            onChange={handleSearch} 
          />
        </div>
        
        <p className="glass-card-subtitle mb-4">
          Debounced Search Term: <strong style={{ color: 'var(--primary)' }}>{debouncedValue || 'None'}</strong>
        </p>

        <div style={{ marginTop: '1.5rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '1rem' }}>
          {isLoading && <p>Initial Loading of todos...</p>}
          {isError && <p style={{ color: 'var(--danger)' }}>Error fetching data: {error?.message}</p>}
          {!isLoading && !isError && filteredTodos.length === 0 && (
            <p>No todos found.</p>
          )}

          {!isLoading && !isError && (
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {filteredTodos.map((todo) => (
                <li 
                  key={todo.id} 
                  style={{ 
                    padding: '0.75rem', 
                    background: 'rgba(255,255,255,0.03)', 
                    borderRadius: '0.5rem',
                    borderLeft: `4px solid ${todo.completed ? 'var(--success)' : 'var(--danger)'}`
                  }}
                >
                  {todo.title}
                </li>
              ))}
            </ul>
          )}
        </div>
    </div>
  );
}

export default Debounce;