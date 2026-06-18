import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [environment, setEnvironment] = useState('development');

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnvFilter, setSelectedEnvFilter] = useState('all');

  useEffect(() => {
    fetchFlags();
  }, []);

  const fetchFlags = () => {
    axios.get('http://localhost:5000/flags')
      .then(response => {
        setFlags(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching feature flags:", error);
        setLoading(false);
      });
  };

  const handleCreateFlag = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Please enter a flag name");

    const newFlag = { name: name.trim().toLowerCase().replace(/\s+/g, '-'), description, environment, isEnabled: false };

    axios.post('http://localhost:5000/flags', newFlag)
      .then(() => {
        fetchFlags();
        setName('');
        setDescription('');
      })
      .catch(error => console.error("Error creating flag:", error));
  };

  const toggleFlagStatus = (id, currentStatus) => {
    axios.patch(`http://localhost:5000/flags/${id}`, { isEnabled: !currentStatus })
      .then(() => fetchFlags())
      .catch(error => console.error("Error updating status:", error));
  };

  const handleDeleteFlag = (id) => {
    if (window.confirm("Are you sure you want to permanently drop this feature flag configuration?")) {
      axios.delete(`http://localhost:5000/flags/${id}`)
        .then(() => fetchFlags())
        .catch(error => console.error("Error deleting flag:", error));
    }
  };

  // Filter and Search computational logic
  const filteredFlags = flags.filter(flag => {
    const matchesSearch = flag.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          flag.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEnv = selectedEnvFilter === 'all' || flag.environment === selectedEnvFilter;
    return matchesSearch && matchesEnv;
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f4f8', fontFamily: '"Segoe UI", Roboto, sans-serif' }}>
        <div style={{ fontSize: '18px', color: '#6c7a89', fontWeight: '500' }}>Loading sync control nexus...</div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', 
      padding: '50px 20px', 
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      color: '#2c3e50'
    }}>
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        
        {/* --- HEADER --- */}
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', margin: '0 0 10px 0', fontWeight: '700', letterSpacing: '-0.5px', color: '#1a2a3a' }}>
            Feature Control Panel
          </h1>
          <p style={{ margin: '0', color: '#7f8c8d', fontSize: '15px', fontWeight: '400' }}>
            Live orchestration pipeline connected securely to <code style={{ background: '#dce3ec', padding: '3px 6px', borderRadius: '4px', fontSize: '13px', color: '#34495e' }}>MongoDB Atlas</code>
          </p>
        </header>

        {/* --- CREATION FORM (Glassmorphism Layout) --- */}
        <form 
          onSubmit={handleCreateFlag}
          style={{
            background: 'rgba(255, 255, 255, 0.75)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            borderRadius: '20px',
            padding: '30px',
            marginBottom: '40px',
            boxShadow: '0 10px 30px rgba(166, 179, 194, 0.2)',
          }}
        >
          <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#2c3e50', fontWeight: '600' }}>Generate Runtime Toggle</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#5a6c7d' }}>Flag Identifier</label>
              <input 
                type="text" 
                placeholder="e.g., custom-sidebar-v2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#5a6c7d' }}>Target Target Environment</label>
              <select 
                value={environment} 
                onChange={(e) => setEnvironment(e.target.value)}
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '14px', boxSizing: 'border-box', height: '43px', outline: 'none' }}
              >
                <option value="development">Development</option>
                <option value="testing">Testing</option>
                <option value="production">Production</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#5a6c7d' }}>Scope Description</label>
            <input 
              type="text"
              placeholder="What systemic behavior does this runtime block control?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
            />
          </div>

          <button 
            type="submit"
            style={{ width: '100%', padding: '14px', background: '#4a90e2', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)', transition: 'all 0.2s' }}
          >
            Deploy Feature Flag Configurations
          </button>
        </form>

        

        {/* --- MANAGEMENT CONTROL CONTROLS (Search & Filters) --- */}
        <div style={{ marginBottom: '25px' }}>
          <input 
            type="text"
            placeholder="🔍 Search configurations dynamically by token identifier or scope text..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '14px', marginBottom: '15px', boxSizing: 'border-box', outline: 'none', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}
          />
          

          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'development', 'testing', 'production'].map(env => (
              <button
                key={env}
                onClick={() => setSelectedEnvFilter(env)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  background: selectedEnvFilter === env ? '#1a2a3a' : '#e2e8f0',
                  color: selectedEnvFilter === env ? '#fff' : '#4a5568',
                  transition: 'all 0.15s ease'
                }}
              >
                {env === 'all' ? 'Show All' : env}
              </button>
            ))}
          </div>
        </div>

        {/* --- DISPLAY MAP CARDS --- */}
        <div>
          {filteredFlags.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.4)', borderRadius: '15px', color: '#7f8c8d', border: '1px dashed #cbd5e1' }}>
              No active control variables match your target lookup parameters.
            </div>
          ) : (
            filteredFlags.map(flag => (
              <div 
                key={flag._id} 
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '22px',
                  marginBottom: '16px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', color: '#1a2a3a', fontFamily: 'monospace', fontWeight: '600' }}>{flag.name}</h3>
                    <p style={{ color: '#64748b', margin: '0', fontSize: '14px', lineHeight: '1.4' }}>{flag.description || "No explicit architectural log description provided."}</p>
                  </div>
                  <span style={{ 
                    fontSize: '11px', 
                    fontWeight: '700', 
                    textTransform: 'uppercase',
                    padding: '5px 10px', 
                    borderRadius: '20px',
                    letterSpacing: '0.5px',
                    background: flag.environment === 'production' ? '#fee2e2' : flag.environment === 'testing' ? '#fef3c7' : '#e0f2fe',
                    color: flag.environment === 'production' ? '#991b1b' : flag.environment === 'testing' ? '#92400e' : '#0369a1'
                  }}>
                    {flag.environment}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '15px 0', borderTop: '1px solid #f1f5f9', paddingTop: '15px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#334155' }}>Status Mode:</div>
                  <div style={{ 
                    fontSize: '13px', 
                    fontWeight: '700',
                    color: flag.isEnabled ? '#10b981' : '#ef4444',
                    background: flag.isEnabled ? '#ecfdf5' : '#fef2f2',
                    padding: '4px 10px',
                    borderRadius: '6px'
                  }}>
                    {flag.isEnabled ? '● Active Line' : '○ Standby / Offline'}
                  </div>
                </div>

                {/* Modernized Buttons */}
                <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                  <button
                    onClick={() => toggleFlagStatus(flag._id, flag.isEnabled)}
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: flag.isEnabled ? '#f59e0b' : '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '13px',
                      transition: 'background 0.2s'
                    }}
                  >
                    {flag.isEnabled ? 'Drop to Offline State' : 'Synchronize Live state'}
                  </button>

                  <button
                    onClick={() => handleDeleteFlag(flag._id)}
                    style={{
                      padding: '10px 16px',
                      background: '#fff',
                      color: '#ef4444',
                      border: '1px solid #fee2e2',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '13px',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#fef2f2'}
                    onMouseLeave={(e) => e.target.style.background = '#fff'}
                  >
                    🗑️ Wipe
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;