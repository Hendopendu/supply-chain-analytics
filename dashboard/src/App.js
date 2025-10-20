import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching from:', `${API_BASE_URL}/api/dashboard`);
      const response = await fetch(`${API_BASE_URL}/api/dashboard`);
      console.log('Response status:', response.status);
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      console.log('Data received:', data);
      setDashboardData(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#e2e8f0' }}>
        <h1>Loading...</h1>
        <p>Connecting to backend at {API_BASE_URL}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '40px', color: '#fca5a5', backgroundColor: '#7f1d1d', margin: '20px', borderRadius: '8px' }}>
        <h2>Connection Error</h2>
        <p>{error}</p>
        <p>Make sure Python backend is running: python app.py</p>
        <button onClick={fetchDashboardData} style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Retry
        </button>
      </div>
    );
  }

  if (!dashboardData) return <div style={{ color: '#e2e8f0', padding: '20px' }}>No data</div>;

  const { inventory, demand, suppliers } = dashboardData;

  return (
    <div style={{ padding: '40px', color: '#e2e8f0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' }}>Supply Chain Analytics</h1>
          <p style={{ color: '#94a3b8' }}>Real-time dashboard</p>
          {lastUpdated && <p style={{ color: '#64748b', fontSize: '12px', marginTop: '10px' }}>Last updated: {lastUpdated}</p>}
          <button onClick={fetchDashboardData} style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Refresh Data
          </button>
        </div>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <MetricCard label="Avg Inventory Turnover" value={inventory.metrics.avg_turnover.toFixed(2)} unit="x" />
          <MetricCard label="Forecast Accuracy" value={demand.metrics.forecast_accuracy.toFixed(1)} unit="%" />
          <MetricCard label="Avg Supplier Quality" value={suppliers.metrics.avg_quality.toFixed(1)} unit="%" />
          <MetricCard label="On-Time Delivery" value={suppliers.metrics.avg_on_time.toFixed(1)} unit="%" />
        </div>

        {/* Inventory Section */}
        <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '20px', marginBottom: '40px', border: '1px solid #334155' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>Inventory Metrics</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Average Turnover</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{inventory.metrics.avg_turnover.toFixed(2)}x</p>
            </div>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Total Holding Cost</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>${(inventory.metrics.total_holding_cost / 1000).toFixed(1)}k</p>
            </div>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>EOQ Suggestion</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{Math.round(inventory.metrics.eoq_suggestion)} units</p>
            </div>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Forecast R²</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{inventory.forecast.r_squared.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Demand Section */}
        <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '20px', marginBottom: '40px', border: '1px solid #334155' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>Demand Analytics</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Average Demand</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{Math.round(demand.metrics.avg_demand)} units</p>
            </div>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Forecast Accuracy</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{demand.metrics.forecast_accuracy.toFixed(1)}%</p>
            </div>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Safety Stock (95%)</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{demand.distribution.safety_stock_levels['95%']} units</p>
            </div>
            <div>
              <p style={{ color: '#94a3b8', marginBottom: '5px' }}>MAPE Error</p>
              <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{demand.metrics.mape.toFixed(2)}%</p>
            </div>
          </div>
        </div>

        {/* Suppliers Section */}
        <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '20px', marginBottom: '40px', border: '1px solid #334155' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>Supplier Performance</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {suppliers.scorecard.map((supplier, idx) => (
              <div key={idx} style={{ backgroundColor: '#0f172a', padding: '15px', borderRadius: '6px', border: '1px solid #475569' }}>
                <p style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>{supplier.supplier_name}</p>
                <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Score: <span style={{ color: '#e2e8f0', fontWeight: 'bold' }}>{supplier.score.toFixed(1)}</span></p>
                <p style={{ color: '#94a3b8', marginBottom: '5px' }}>Rating: <span style={{ color: supplier.rating === 'Excellent' ? '#10b981' : '#f59e0b', fontWeight: 'bold' }}>{supplier.rating}</span></p>
                <p style={{ color: '#94a3b8', marginBottom: '5px' }}>On-Time: {supplier.on_time_delivery.toFixed(1)}%</p>
                <p style={{ color: '#94a3b8' }}>Quality: {supplier.quality_score.toFixed(1)}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* At-Risk Suppliers */}
        {suppliers.risk_analysis.length > 0 && (
          <div style={{ backgroundColor: '#7f1d1d', borderRadius: '8px', padding: '20px', border: '1px solid #991b1b' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#fca5a5' }}>⚠️ At-Risk Suppliers</h3>
            {suppliers.risk_analysis.map((supplier, idx) => (
              <div key={idx} style={{ marginBottom: '10px', padding: '10px', backgroundColor: '#450a0a', borderRadius: '4px' }}>
                <p style={{ fontWeight: 'bold' }}>{supplier.supplier_name}</p>
                <p style={{ color: '#fca5a5', fontSize: '12px' }}>Risk Score: {supplier.risk_score.toFixed(1)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, unit }) => (
  <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '20px', border: '1px solid #334155' }}>
    <p style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '10px' }}>{label}</p>
    <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#e2e8f0' }}>{value}{unit && ` ${unit}`}</p>
  </div>
);

export default Dashboard;