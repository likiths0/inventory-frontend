import { useEffect, useState } from "react";
import { 
  MoreVertical, ArrowBigDownDash, ArrowBigUp, ArrowBigUpDash, 
  Blocks, TrendingUp, TrendingDown, Package, ShoppingCart, 
  AlertTriangle, CheckCircle, BarChart3, PieChart, Activity 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, 
  LineChart, Line, Area, AreaChart, Legend 
} from 'recharts';

export default function Dashboard() {
  const [inwardItems, setInwardItems] = useState([]);
  const [inwardCount, setInwardCount] = useState(0);
  const [outwardCount, setOutwardCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data in parallel
        const [inwardRes, inwardCountRes, outwardCountRes] = await Promise.all([
          fetch("http://localhost:8080/api/inward/inventory"),
          fetch("http://localhost:8080/api/inward/count"),
          fetch("http://localhost:8080/api/delivery-challans/count")
        ]);

        // Check responses
        if (!inwardRes.ok || !inwardCountRes.ok || !outwardCountRes.ok) {
          throw new Error("Failed to fetch data");
        }

        // Parse responses
        const inwardData = await inwardRes.json();
        const inwardCountData = await inwardCountRes.json();
        const outwardCountData = await outwardCountRes.json();

        // Handle API response structures
        setInwardItems(inwardData.data || inwardData || []);
        setInwardCount(inwardCountData?.data ?? 0);
        setOutwardCount(outwardCountData?.data ?? 0);


        
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Compute status counts
  const total = inwardItems.length;
  const available = inwardItems.filter(item => item?.quantity > 2).length;
  const low = inwardItems.filter(item => item?.quantity === 1 || item?.quantity === 2).length;
  const out = inwardItems.filter(item => item?.quantity === 0).length;

  // Prepare data for charts
  const stockStatusData = [
    { name: 'Available', value: available, color: '#10B981' },
    { name: 'Low Stock', value: low, color: '#F59E0B' },
    { name: 'Out of Stock', value: out, color: '#EF4444' }
  ];

  const inventoryFlowData = [
    { name: 'Inward', value: inwardCount, color: '#8B5CF6' },
    { name: 'Outward', value: outwardCount, color: '#06B6D4' }
  ];

  // Sample trend data (replace with actual time-series data if available)
  const trendData = [
    { month: 'Jan', inward: inwardCount > 0 ? Math.round(inwardCount * 0.8) : 240, outward: outwardCount > 0 ? Math.round(outwardCount * 0.8) : 180 },
    { month: 'Feb', inward: inwardCount > 0 ? Math.round(inwardCount * 0.9) : 320, outward: outwardCount > 0 ? Math.round(outwardCount * 0.9) : 250 },
    { month: 'Mar', inward: inwardCount, outward: outwardCount },
    { month: 'Apr', inward: inwardCount > 0 ? Math.round(inwardCount * 1.1) : 400, outward: outwardCount > 0 ? Math.round(outwardCount * 1.1) : 350 },
    { month: 'May', inward: inwardCount > 0 ? Math.round(inwardCount * 1.2) : 380, outward: outwardCount > 0 ? Math.round(outwardCount * 1.2) : 320 },
    { month: 'Jun', inward: inwardCount > 0 ? Math.round(inwardCount * 1.3) : 420, outward: outwardCount > 0 ? Math.round(outwardCount * 1.3) : 380 },
  ];

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading dashboard data...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              label: "Total Stocks", 
              value: total, 
              change: "+6.5%", 
              icon: <Package className="text-blue-600" size={24} />,
              color: "blue",
              trend: "up"
            },
            { 
              label: "Available Stock", 
              value: available, 
              change: "-6.2%", 
              icon: <CheckCircle className="text-green-600" size={24} />,
              color: "green",
              trend: "down"
            },
            { 
              label: "Low Stock", 
              value: low, 
              change: "+1.3%", 
              icon: <AlertTriangle className="text-yellow-600" size={24} />,
              color: "yellow",
              trend: "up"
            },
            { 
              label: "Out of Stock", 
              value: out, 
              change: "-1.9%", 
              icon: <TrendingDown className="text-red-600" size={24} />,
              color: "red",
              trend: "down"
            }
          ].map((item, i) => (
            <SummaryCard key={i} item={item} />
          ))}
        </div>

        {/* Enhanced Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedSummaryCard
            title="Inward Summary"
            values={[
              [<Blocks className="text-orange-500" size={20} />, inwardCount, 'Quantity in Hand'],
            ]}
            gradient="from-orange-50 to-purple-50"
          />

          <EnhancedSummaryCard
            title="Total Items - Inward"
            values={[
              [<ArrowBigDownDash className="text-orange-500" size={20} />, inwardCount, 'Total Quantity in Hand'],
            ]}
            gradient="from-orange-50 to-orange-100"
          />

          <EnhancedSummaryCard
            title="Outward Summary"
            values={[
              [<ArrowBigUp className="text-cyan-500" size={20} />, outwardCount, 'Items Supplied'],
            ]}
            gradient="from-cyan-50 to-indigo-50"
          />

          <EnhancedSummaryCard
            title="Total Items - Outward"
            values={[
              [<ArrowBigUpDash className="text-cyan-500" size={20} />, outwardCount, 'Total Items Supplied'],
            ]}
            gradient="from-cyan-50 to-cyan-100"
          />
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stock Status Distribution - Pie Chart */}
          <ChartContainer 
            title="Stock Status Distribution" 
            icon={<PieChart className="text-blue-600" size={20} />}
          >
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Tooltip />
                <Legend />
                <Pie
                  data={stockStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={40}
                  dataKey="value"
                  label
                >
                  {stockStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </RechartsPieChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Inventory Flow - Bar Chart */}
          <ChartContainer 
            title="Inventory Flow" 
            icon={<BarChart3 className="text-purple-600" size={20} />}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventoryFlowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value">
                  {inventoryFlowData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Monthly Trend - Area Chart */}
          <ChartContainer 
            title="Monthly Trend" 
            icon={<Activity className="text-green-600" size={20} />}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="inward" 
                  stroke="#8B5CF6" 
                  fill="#8B5CF6"
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="outward" 
                  stroke="#06B6D4" 
                  fill="#06B6D4"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </section>

        {/* Full-width trend chart */}
        <ChartContainer 
          title="Inventory Performance Overview" 
          icon={<TrendingUp className="text-indigo-600" size={20} />}
          fullWidth
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="inward" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="outward" 
                stroke="#06B6D4" 
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
    </div>
  );
}

// Component for summary cards
function SummaryCard({ item }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-lg border-l-4 border-${item.color}-500 hover:shadow-xl transition-all`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-full bg-${item.color}-50`}>
          {item.icon}
        </div>
        <div className="flex items-center space-x-1">
          {item.trend === "up" ? (
            <TrendingUp size={16} className="text-green-500" />
          ) : (
            <TrendingDown size={16} className="text-red-500" />
          )}
          <span className={`text-sm font-medium ${item.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
            {item.change}
          </span>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{item.label}</p>
        <h2 className="text-3xl font-bold text-gray-800">{item.value}</h2>
        <p className="text-xs text-gray-400 mt-1">from last week</p>
      </div>
    </div>
  );
}

// Component for enhanced summary cards
function EnhancedSummaryCard({ title, values, gradient }) {
  return (
    <div className={`bg-gradient-to-br ${gradient} p-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
          {title}
        </h3>
        <MoreVertical size={16} className="text-gray-400" />
      </div>
      <div className="space-y-4">
        {values.map(([icon, value, label], i) => (
          <div key={i} className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-xl shadow-sm">{icon}</div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{value}</p>
              <p className="text-sm text-gray-600">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Component for chart containers
function ChartContainer({ title, icon, children, fullWidth = false }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all ${fullWidth ? 'col-span-1 lg:col-span-3' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-opacity-20">
            {icon}
          </div>
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
        <MoreVertical size={16} className="text-gray-400" />
      </div>
      <div className="h-64">
        {children}
      </div>
    </div>
  );
}