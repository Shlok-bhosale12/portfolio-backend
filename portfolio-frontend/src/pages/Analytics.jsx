import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart, Bar, PieChart, Pie, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell,
  ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar
} from 'recharts'
import { getProjects } from '../services/projectService'
import { getSkills } from '../services/skillService'
import { getMessages } from '../services/messageService'

const COLORS = ['#6c63ff', '#3ecfcf', '#ff6b9d', '#ffb84d', '#00d084', '#ff4757']

const Analytics = () => {
  const navigate = useNavigate()
  const [data, setData] = useState({ projects: [], skills: [], messages: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [p, s, m] = await Promise.all([
          getProjects(),
          getSkills(),
          getMessages().catch(() => [])
        ])
        setData({ projects: p, skills: s, messages: m })
      } catch (err) { console.error(err) }
      finally { setLoading(false) }
    }
    load()
  }, [])

  // KPI Calculations
  const totalProjects = data.projects.length
  const totalSkills = data.skills.length
  const totalMessages = data.messages.length
  const featuredCount = data.projects.filter(p => p.featured).length
  const avgSkillLevel = data.skills.length 
    ? Math.round(data.skills.reduce((a, s) => a + s.level, 0) / data.skills.length) 
    : 0
  const completionRate = totalProjects ? Math.round((featuredCount / totalProjects) * 100) : 0

  // Skills by Category (for Pie Chart)
  const skillCategories = {}
  data.skills.forEach(s => {
    skillCategories[s.category] = (skillCategories[s.category] || 0) + 1
  })
  const categoryData = Object.entries(skillCategories).map(([name, value]) => ({ name, value }))

  // Technologies Used (for Bar Chart)
  const techCount = {}
  data.projects.forEach(p => {
    p.technologies?.forEach(t => {
      techCount[t] = (techCount[t] || 0) + 1
    })
  })
  const techData = Object.entries(techCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)

  // Skill Levels (for Bar Chart)
  const skillLevelData = data.skills
    .sort((a, b) => b.level - a.level)
    .slice(0, 6)
    .map(s => ({ name: s.name, level: s.level }))

  // Projects Timeline (for Line Chart)
  const monthlyData = {}
  data.projects.forEach(p => {
    const month = new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short' })
    monthlyData[month] = (monthlyData[month] || 0) + 1
  })
  const timelineData = Object.entries(monthlyData).map(([month, projects]) => ({ month, projects }))

  // Featured vs Regular
  const featuredData = [
    { name: 'Featured', value: featuredCount, color: '#ffb84d' },
    { name: 'Regular', value: totalProjects - featuredCount, color: '#6c63ff' },
  ]

  if (loading) {
    return (
      <div style={{...s.container, justifyContent: 'center', alignItems: 'center', display: 'flex'}}>
        <p style={{color: '#fff'}}>Loading analytics...</p>
      </div>
    )
  }

  return (
    <div style={s.container}>
      <header style={s.header}>
        <button onClick={() => navigate('/dashboard')} style={s.backBtn}>← Back</button>
        <h1 style={s.title}>📊 Analytics Dashboard</h1>
        <p style={s.subtitle}>Data-driven insights about your portfolio</p>
      </header>

      {/* KPI CARDS */}
      <div style={s.kpiGrid}>
        <div style={{...s.kpiCard, borderTop: '4px solid #6c63ff'}}>
          <p style={s.kpiLabel}>Total Projects</p>
          <h2 style={s.kpiValue}>{totalProjects}</h2>
          <p style={s.kpiSub}>📈 All time</p>
        </div>
        <div style={{...s.kpiCard, borderTop: '4px solid #3ecfcf'}}>
          <p style={s.kpiLabel}>Total Skills</p>
          <h2 style={s.kpiValue}>{totalSkills}</h2>
          <p style={s.kpiSub}>🛠️ Active skills</p>
        </div>
        <div style={{...s.kpiCard, borderTop: '4px solid #ff6b9d'}}>
          <p style={s.kpiLabel}>Avg Skill Level</p>
          <h2 style={s.kpiValue}>{avgSkillLevel}%</h2>
          <p style={s.kpiSub}>⭐ Proficiency</p>
        </div>
        <div style={{...s.kpiCard, borderTop: '4px solid #ffb84d'}}>
          <p style={s.kpiLabel}>Featured</p>
          <h2 style={s.kpiValue}>{featuredCount}</h2>
          <p style={s.kpiSub}>🏆 Top projects</p>
        </div>
        <div style={{...s.kpiCard, borderTop: '4px solid #00d084'}}>
          <p style={s.kpiLabel}>Messages</p>
          <h2 style={s.kpiValue}>{totalMessages}</h2>
          <p style={s.kpiSub}>📩 Received</p>
        </div>
        <div style={{...s.kpiCard, borderTop: '4px solid #ff4757'}}>
          <p style={s.kpiLabel}>Completion</p>
          <h2 style={s.kpiValue}>{completionRate}%</h2>
          <p style={s.kpiSub}>✅ Featured ratio</p>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div style={s.chartsGrid}>
        {/* PIE CHART - Skills by Category */}
        <div style={s.chartCard}>
          <h3 style={s.chartTitle}>🛠️ Skills by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p style={s.empty}>No skill data yet</p>}
        </div>

        {/* BAR CHART - Top Technologies */}
        <div style={s.chartCard}>
          <h3 style={s.chartTitle}>💻 Top Technologies Used</h3>
          {techData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={techData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                <XAxis dataKey="name" stroke="#888" tick={{ fontSize: 11 }} />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }} />
                <Bar dataKey="count" fill="#6c63ff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p style={s.empty}>No project data yet</p>}
        </div>

        {/* BAR CHART - Top Skills */}
        <div style={s.chartCard}>
          <h3 style={s.chartTitle}>🏆 Top Skills (Level)</h3>
          {skillLevelData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={skillLevelData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                <XAxis dataKey="name" stroke="#888" tick={{ fontSize: 11 }} />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }} />
                <Bar dataKey="level" fill="#3ecfcf" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p style={s.empty}>No skill data yet</p>}
        </div>

        {/* LINE CHART - Projects Timeline */}
        <div style={s.chartCard}>
          <h3 style={s.chartTitle}>📈 Projects Timeline</h3>
          {timelineData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }} />
                <Area type="monotone" dataKey="projects" stroke="#ff6b9d" fill="#ff6b9d40" />
              </AreaChart>
            </ResponsiveContainer>
          ) : <p style={s.empty}>No timeline data yet</p>}
        </div>

        {/* DONUT CHART - Featured vs Regular */}
        <div style={s.chartCard}>
          <h3 style={s.chartTitle}>⭐ Featured vs Regular</h3>
          {totalProjects > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={featuredData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {featuredData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p style={s.empty}>No projects yet</p>}
        </div>

        {/* RADIAL CHART - Skill Levels */}
        <div style={s.chartCard}>
          <h3 style={s.chartTitle}>🎯 Skill Proficiency</h3>
          {data.skills.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <RadialBarChart 
                innerRadius="20%" 
                outerRadius="90%" 
                data={data.skills.slice(0, 5).map((s, i) => ({
                  name: s.name,
                  value: s.level,
                  fill: COLORS[i % COLORS.length]
                }))}
              >
                <RadialBar dataKey="value" />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '12px', color: '#fff' }} />
              </RadialBarChart>
            </ResponsiveContainer>
          ) : <p style={s.empty}>No skills yet</p>}
        </div>
      </div>

      {/* INSIGHTS SECTION */}
      <div style={s.insightsCard}>
        <h2 style={s.insightsTitle}>💡 Key Insights & Summary</h2>
        <div style={s.insightsGrid}>
          <div style={s.insightBox}>
            <span style={s.insightIcon}>📊</span>
            <h4 style={s.insightHead}>Project Stats</h4>
            <p style={s.insightText}>
              You have <b>{totalProjects} projects</b> with{' '}
              <b>{featuredCount} featured</b> ({completionRate}% completion rate).
            </p>
          </div>
          <div style={s.insightBox}>
            <span style={s.insightIcon}>🛠️</span>
            <h4 style={s.insightHead}>Skill Mastery</h4>
            <p style={s.insightText}>
              Your average skill level is <b>{avgSkillLevel}%</b> across{' '}
              <b>{totalSkills} skills</b> in {categoryData.length} categories.
            </p>
          </div>
          <div style={s.insightBox}>
            <span style={s.insightIcon}>💻</span>
            <h4 style={s.insightHead}>Top Tech</h4>
            <p style={s.insightText}>
              Most used: <b>{techData[0]?.name || 'N/A'}</b> in{' '}
              <b>{techData[0]?.count || 0} projects</b>.
            </p>
          </div>
          <div style={s.insightBox}>
            <span style={s.insightIcon}>📈</span>
            <h4 style={s.insightHead}>Growth</h4>
            <p style={s.insightText}>
              Active in <b>{timelineData.length} months</b> with consistent{' '}
              project delivery. Keep it up! 🚀
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const s = {
  container: { minHeight: '100vh', background: '#0f0f0f', padding: '32px', fontFamily: 'system-ui' },
  header: { marginBottom: '32px' },
  backBtn: { background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '12px' },
  title: { color: '#fff', fontSize: '32px', margin: '0 0 6px 0' },
  subtitle: { color: '#888', margin: 0 },
  kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' },
  kpiCard: { background: '#1a1a2e', borderRadius: '14px', padding: '20px', textAlign: 'center' },
  kpiLabel: { color: '#888', margin: '0 0 8px 0', fontSize: '13px' },
  kpiValue: { color: '#fff', fontSize: '36px', margin: '0 0 6px 0', background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  kpiSub: { color: '#666', margin: 0, fontSize: '12px' },
  chartsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '24px' },
  chartCard: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: '14px', padding: '24px' },
  chartTitle: { color: '#fff', margin: '0 0 20px 0', fontSize: '16px' },
  empty: { color: '#666', textAlign: 'center', padding: '60px 0' },
  insightsCard: { background: 'linear-gradient(135deg, #1a1a2e, #0f0f1e)', borderRadius: '14px', padding: '32px', border: '1px solid #2a2a3e' },
  insightsTitle: { color: '#fff', margin: '0 0 24px 0' },
  insightsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' },
  insightBox: { background: '#0f0f1e', padding: '20px', borderRadius: '12px', borderLeft: '3px solid #6c63ff' },
  insightIcon: { fontSize: '32px' },
  insightHead: { color: '#fff', margin: '12px 0 8px 0', fontSize: '15px' },
  insightText: { color: '#aaa', margin: 0, fontSize: '13px', lineHeight: '1.6' },
}

export default Analytics