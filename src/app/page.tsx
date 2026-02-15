'use client'

import { useState, useEffect } from 'react'
import { EmailCard } from './components/EmailCard'
import { Toast } from './components/Toast'
import { Skeleton } from './components/Skeleton'
import { askAI } from '@/lib/ai'

type Email = {
  id: string
  recipientName: string
  recipientEmail: string
  company: string
  subject: string
  body: string
  status: 'draft' | 'sent' | 'opened' | 'replied' | 'bounced'
  spamScore: number
  createdAt: string
  followUpStage: number
  lastActivity: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [emails, setEmails] = useState<Email[]>([
    {
      id: '1',
      recipientName: 'Sarah Chen',
      recipientEmail: 'sarah.chen@techcorp.com',
      company: 'TechCorp',
      subject: 'Partnership opportunity for Q2',
      body: 'Hi Sarah, I noticed TechCorp just raised your Series B and wanted to reach out about how our infrastructure automation could help you scale without adding headcount. We helped similar companies reduce deployment time by 60%. Worth a brief conversation?',
      status: 'opened',
      spamScore: 2,
      createdAt: '2024-03-15',
      followUpStage: 0,
      lastActivity: '2024-03-16'
    },
    {
      id: '2',
      recipientName: 'Marcus Johnson',
      recipientEmail: 'marcus@growthlabs.io',
      company: 'GrowthLabs',
      subject: 'Quick question about your API documentation',
      body: 'Hey Marcus, I was reviewing your public API docs and noticed the rate limiting section could use some clarification. I built a similar system at my previous company and would love to share some patterns that reduced support tickets by 40%.',
      status: 'replied',
      spamScore: 1,
      createdAt: '2024-03-10',
      followUpStage: 0,
      lastActivity: '2024-03-12'
    },
    {
      id: '3',
      recipientName: 'Emma Wilson',
      recipientEmail: 'emma@startupxyz.com',
      company: 'StartupXYZ',
      subject: 'Beta access for new analytics platform',
      body: 'Emma, saw your post about struggling with attribution modeling. We are launching a privacy-first analytics tool next month and looking for design partners. Would you be interested in early access with dedicated onboarding support?',
      status: 'draft',
      spamScore: 8,
      createdAt: '2024-03-18',
      followUpStage: 0,
      lastActivity: '2024-03-18'
    },
    {
      id: '4',
      recipientName: 'James Miller',
      recipientEmail: 'james@enterprise.inc',
      company: 'Enterprise Inc',
      subject: 'Demo request: Automated compliance',
      body: 'James, given the new SOC2 requirements coming in April, I wanted to show you how we automated 90% of the evidence collection process for companies like yours. Takes 15 minutes to see the workflow.',
      status: 'bounced',
      spamScore: 3,
      createdAt: '2024-03-12',
      followUpStage: 0,
      lastActivity: '2024-03-12'
    },
    {
      id: '5',
      recipientName: 'Lisa Zhang',
      recipientEmail: 'lisa@scaleup.co',
      company: 'ScaleUp',
      subject: 'Content collaboration proposal',
      body: 'Lisa, loved your thread on LinkedIn about remote team culture. I am putting together a comprehensive guide featuring voices from fast-growing startups. Would you be open to a 10-minute interview about your distributed hiring strategy?',
      status: 'sent',
      spamScore: 4,
      createdAt: '2024-03-08',
      followUpStage: 1,
      lastActivity: '2024-03-14'
    },
    {
      id: '6',
      recipientName: 'Alex Thompson',
      recipientEmail: 'alex@devtools.com',
      company: 'DevTools',
      subject: 'Integration proposal: CI/CD pipeline',
      body: 'Alex, noticed you are using Jenkins for your build process. We built a plugin that cuts build times in half by parallelizing test suites. Happy to share the code or do a quick screenshare to show the setup.',
      status: 'opened',
      spamScore: 2,
      createdAt: '2024-03-17',
      followUpStage: 0,
      lastActivity: '2024-03-17'
    },
    {
      id: '7',
      recipientName: 'Rachel Green',
      recipientEmail: 'rachel@marketingpro.agency',
      company: 'MarketingPro',
      subject: 'Agency services for Q2 campaign',
      body: 'Rachel, your recent case study on B2B influencer marketing was brilliant. We are looking for agencies to partner with on a series of webinars. Would love to discuss co-marketing opportunities that could drive leads for both of us.',
      status: 'draft',
      spamScore: 6,
      createdAt: '2024-03-19',
      followUpStage: 0,
      lastActivity: '2024-03-19'
    },
    {
      id: '8',
      recipientName: 'Tom Harris',
      recipientEmail: 'tom@salesforce.tools',
      company: 'SalesForce Tools',
      subject: 'Tool adoption: Email warmup solution',
      body: 'Tom, saw you mentioned deliverability issues in your newsletter. Our warmup tool has helped 200+ sales teams reach inbox placement rates above 95%. Happy to run a free audit of your current domain reputation.',
      status: 'sent',
      spamScore: 3,
      createdAt: '2024-03-14',
      followUpStage: 2,
      lastActivity: '2024-03-16'
    },
    {
      id: '9',
      recipientName: 'Olivia Martinez',
      recipientEmail: 'olivia@cloudnine.io',
      company: 'CloudNine',
      subject: 'Partnership: Developer community',
      body: 'Olivia, your developer advocacy program is impressive. We run a community of 10k+ engineering leaders and would love to feature CloudNine in our upcoming tooling report. Could we discuss exclusive data sharing?',
      status: 'sent',
      spamScore: 2,
      createdAt: '2024-03-11',
      followUpStage: 1,
      lastActivity: '2024-03-13'
    },
    {
      id: '10',
      recipientName: 'Daniel Lee',
      recipientEmail: 'daniel@fasttrack.vc',
      company: 'FastTrack',
      subject: 'Investment pitch: Seed round',
      body: 'Daniel, we met briefly at SaaStr. Our revenue automation platform just hit $50k MRR with 15% MoM growth. Raising a $2M seed to expand the engineering team. Would love to share the deck and discuss fit for FastTrack.',
      status: 'replied',
      spamScore: 1,
      createdAt: '2024-03-05',
      followUpStage: 0,
      lastActivity: '2024-03-06'
    },
    {
      id: '11',
      recipientName: 'Sophia Brown',
      recipientEmail: 'sophia@designstudio.co',
      company: 'DesignStudio',
      subject: 'Freelance inquiry: Brand refresh',
      body: 'Sophia, your portfolio speaks for itself. We are looking to refresh our brand identity before our Series A announcement. Would you be available for a 4-week sprint starting April 1st? Budget is flexible.',
      status: 'draft',
      spamScore: 5,
      createdAt: '2024-03-20',
      followUpStage: 0,
      lastActivity: '2024-03-20'
    },
    {
      id: '12',
      recipientName: 'Michael Chen',
      recipientEmail: 'michael@datacorp.ai',
      company: 'DataCorp',
      subject: 'Analytics review: Data pipeline audit',
      body: 'Michael, noticed DataCorp processes petabyte-scale events. We specialize in cost optimization for BigQuery warehouses. Typically save clients 40% on their analytics spend. Worth a look?',
      status: 'opened',
      spamScore: 3,
      createdAt: '2024-03-16',
      followUpStage: 0,
      lastActivity: '2024-03-18'
    }
  ])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'spam' | 'status'>('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Alex Rivera')
  const [showAddForm, setShowAddForm] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [rewritingId, setRewritingId] = useState<string | null>(null)

  const [newEmail, setNewEmail] = useState({
    recipientName: '',
    recipientEmail: '',
    company: '',
    subject: '',
    body: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('emails')
    if (saved) {
      try {
        setEmails(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse emails')
      }
    }
    const savedName = localStorage.getItem('userName')
    if (savedName) setUserName(savedName)
    
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('emails', JSON.stringify(emails))
  }, [emails])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setEmails(prev => prev.filter(e => e.id !== id))
      setDeletingId(null)
      setToast({ message: 'Email deleted successfully', type: 'success' })
    }, 300)
  }

  const handleRewrite = async (id: string) => {
    setRewritingId(id)
    const email = emails.find(e => e.id === id)
    if (!email) return
    
    try {
      const result = await askAI(
        `Rewrite this cold email to be more personalized and engaging while keeping it concise:\n\nSubject: ${email.subject}\n\nBody: ${email.body}`,
        'You are an expert copywriter specializing in B2B cold outreach. Improve the email to increase response rates.'
      )
      setEmails(prev => prev.map(e => e.id === id ? { ...e, body: result } : e))
      setToast({ message: 'Email rewritten with AI', type: 'success' })
    } catch (error) {
      setToast({ message: 'Failed to rewrite email', type: 'error' })
    } finally {
      setRewritingId(null)
    }
  }

  const handleSendFollowUp = (id: string) => {
    setEmails(prev => prev.map(e => {
      if (e.id === id) {
        const newStage = e.followUpStage + 1
        return {
          ...e,
          followUpStage: newStage,
          lastActivity: new Date().toISOString().split('T')[0],
          status: 'sent' as const
        }
      }
      return e
    }))
    setToast({ message: 'Follow-up sequence updated', type: 'success' })
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!newEmail.recipientEmail) errors.recipientEmail = 'Email is required'
    if (!newEmail.subject) errors.subject = 'Subject is required'
    if (!newEmail.body) errors.body = 'Body is required'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    const email: Email = {
      id: Date.now().toString(),
      recipientName: newEmail.recipientName,
      recipientEmail: newEmail.recipientEmail,
      company: newEmail.company,
      subject: newEmail.subject,
      body: newEmail.body,
      status: 'draft',
      spamScore: Math.floor(Math.random() * 10) + 1,
      createdAt: new Date().toISOString().split('T')[0],
      followUpStage: 0,
      lastActivity: new Date().toISOString().split('T')[0]
    }
    
    setEmails(prev => [email, ...prev])
    setNewEmail({ recipientName: '', recipientEmail: '', company: '', subject: '', body: '' })
    setShowAddForm(false)
    setToast({ message: 'Email created successfully', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(emails, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const filteredEmails = emails.filter(e => 
    e.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.recipientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.subject.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    if (sortBy === 'spam') return a.spamScore - b.spamScore
    if (sortBy === 'status') return a.status.localeCompare(b.status)
    return 0
  })

  const totalEmails = emails.length
  const repliedCount = emails.filter(e => e.status === 'replied').length
  const responseRate = totalEmails > 0 ? Math.round((repliedCount / totalEmails) * 100) : 0
  const avgSpamScore = totalEmails > 0 ? Math.round(emails.reduce((acc, e) => acc + e.spamScore, 0) / totalEmails) : 0

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <nav className="sticky top-0 z-50 h-12 border-b border-[var(--border-default)] bg-[var(--bg-raised)] backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[var(--accent)]">ColdEmailCoach</span>
          </div>
          <div className="flex gap-1">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${activeTab === 'home' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${activeTab === 'dashboard' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${activeTab === 'settings' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'}`}
            >
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex gap-3 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-8 px-3 text-[13px] bg-transparent border border-[var(--border-default)] rounded-md focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15 w-full sm:w-64"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="h-8 px-2 text-[13px] bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="spam">Sort by Spam Score</option>
                  <option value="status">Sort by Status</option>
                </select>
              </div>
              <button
                onClick={() => setShowAddForm(true)}
                className="h-8 px-4 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-md transition-all active:scale-95"
              >
                New Email
              </button>
            </div>

            {showAddForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="w-full max-w-lg bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6 space-y-4">
                  <h2 className="text-lg font-semibold">Create New Email</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1">Recipient Email *</label>
                      <input
                        type="email"
                        placeholder="e.g., sarah@company.com"
                        value={newEmail.recipientEmail}
                        onChange={(e) => setNewEmail({...newEmail, recipientEmail: e.target.value})}
                        className={`w-full h-8 px-3 text-[13px] bg-transparent border rounded-md focus:outline-none focus:ring-2 ${formErrors.recipientEmail ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/15' : 'border-[var(--border-default)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15'}`}
                      />
                      {formErrors.recipientEmail && <p className="mt-1 text-[12px] text-[var(--color-error)]">{formErrors.recipientEmail}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1">Name</label>
                        <input
                          type="text"
                          placeholder="e.g., Sarah Chen"
                          value={newEmail.recipientName}
                          onChange={(e) => setNewEmail({...newEmail, recipientName: e.target.value})}
                          className="w-full h-8 px-3 text-[13px] bg-transparent border border-[var(--border-default)] rounded-md focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1">Company</label>
                        <input
                          type="text"
                          placeholder="e.g., TechCorp"
                          value={newEmail.company}
                          onChange={(e) => setNewEmail({...newEmail, company: e.target.value})}
                          className="w-full h-8 px-3 text-[13px] bg-transparent border border-[var(--border-default)] rounded-md focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1">Subject *</label>
                      <input
                        type="text"
                        placeholder="e.g., Partnership opportunity"
                        value={newEmail.subject}
                        onChange={(e) => setNewEmail({...newEmail, subject: e.target.value})}
                        className={`w-full h-8 px-3 text-[13px] bg-transparent border rounded-md focus:outline-none focus:ring-2 ${formErrors.subject ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/15' : 'border-[var(--border-default)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15'}`}
                      />
                      {formErrors.subject && <p className="mt-1 text-[12px] text-[var(--color-error)]">{formErrors.subject}</p>}
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1">Body *</label>
                      <textarea
                        placeholder="Write your message here..."
                        value={newEmail.body}
                        onChange={(e) => setNewEmail({...newEmail, body: e.target.value})}
                        rows={4}
                        className={`w-full px-3 py-2 text-[13px] bg-transparent border rounded-md focus:outline-none focus:ring-2 resize-none ${formErrors.body ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/15' : 'border-[var(--border-default)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15'}`}
                      />
                      {formErrors.body && <p className="mt-1 text-[12px] text-[var(--color-error)]">{formErrors.body}</p>}
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="flex-1 h-8 text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-md transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 h-8 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-md transition-all active:scale-95"
                      >
                        Create Email
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} />
                ))}
              </div>
            ) : filteredEmails.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-12 h-12 mb-4 text-[var(--text-tertiary)]">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="text-[15px] font-medium text-[var(--text-primary)] mb-1">No emails found</h3>
                <p className="text-[13px] text-[var(--text-secondary)] mb-4">Get started by creating your first cold email</p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="h-8 px-4 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-md transition-all active:scale-95"
                >
                  Add your first email
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmails.map((email) => (
                  <EmailCard
                    key={email.id}
                    email={email}
                    onDelete={() => handleDelete(email.id)}
                    onRewrite={() => handleRewrite(email.id)}
                    onFollowUp={() => handleSendFollowUp(email.id)}
                    isDeleting={deletingId === email.id}
                    isRewriting={rewritingId === email.id}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h1 className="text-xl font-semibold tracking-tight">Analytics Dashboard</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[13px] text-[var(--text-secondary)] mb-1">Total Emails</p>
                <p className="text-2xl font-semibold tabular-nums">{totalEmails}</p>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[13px] text-[var(--text-secondary)] mb-1">Response Rate</p>
                <p className="text-2xl font-semibold tabular-nums text-[var(--color-success)]">{responseRate}%</p>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[13px] text-[var(--text-secondary)] mb-1">Avg Spam Score</p>
                <p className={`text-2xl font-semibold tabular-nums ${avgSpamScore > 5 ? 'text-[var(--color-warning)]' : 'text-[var(--color-success)]'}`}>{avgSpamScore}/10</p>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[13px] text-[var(--text-secondary)] mb-1">Active Sequences</p>
                <p className="text-2xl font-semibold tabular-nums">{emails.filter(e => e.followUpStage > 0).length}</p>
              </div>
            </div>

            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
              <h2 className="text-[15px] font-medium mb-4">A/B Testing Results</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[var(--bg-base)] rounded-md">
                  <div>
                    <p className="text-[13px] font-medium">Variant A: "Quick question"</p>
                    <p className="text-[12px] text-[var(--text-secondary)]">42 opens • 12 replies</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-medium text-[var(--color-success)]">28.5%</p>
                    <p className="text-[12px] text-[var(--text-secondary)]">Reply rate</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-[var(--bg-base)] rounded-md">
                  <div>
                    <p className="text-[13px] font-medium">Variant B: "Partnership opportunity"</p>
                    <p className="text-[12px] text-[var(--text-secondary)]">38 opens • 8 replies</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-medium text-[var(--text-secondary)]">21.0%</p>
                    <p className="text-[12px] text-[var(--text-secondary)]">Reply rate</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
              <h2 className="text-[15px] font-medium mb-4">Recent Activity</h2>
              <div className="space-y-2">
                {emails.slice(0, 5).map((email) => (
                  <div key={email.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                    <div>
                      <p className="text-[13px] font-medium">{email.recipientName || email.recipientEmail}</p>
                      <p className="text-[12px] text-[var(--text-secondary)]">{email.subject}</p>
                    </div>
                    <span className={`text-[12px] px-2 py-1 rounded-full ${
                      email.status === 'replied' ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]' :
                      email.status === 'opened' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' :
                      'bg-[var(--text-tertiary)]/10 text-[var(--text-secondary)]'
                    }`}>
                      {email.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-xl space-y-6">
            <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-3">Display Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full h-8 px-3 text-[13px] bg-transparent border border-[var(--border-default)] rounded-md focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium">Dark Mode</p>
                  <p className="text-[12px] text-[var(--text-secondary)]">Toggle between light and dark theme</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-[var(--accent)]' : 'bg-[var(--bg-hover)]'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <div className="pt-4 border-t border-[var(--border-default)]">
                <button
                  onClick={handleExport}
                  className="w-full h-8 text-[13px] font-medium border border-[var(--border-default)] hover:bg-[var(--bg-hover)] rounded-md transition-colors"
                >
                  Export Data to Clipboard
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}