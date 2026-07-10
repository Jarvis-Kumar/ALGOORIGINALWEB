
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Shield, 
  Settings, 
  Plus, 
  Search, 
  MoreVertical, 
  Mail, 
  UserPlus, 
  Building2, 
  LayoutGrid, 
  ChevronRight,
  CheckCircle2,
  X,
  Lock,
  Globe,
  Briefcase
} from 'lucide-react';
import { User, ProjectRole, Organization, Workspace, Member } from '../types';
import { CustomSelect } from './ui/CustomSelect';

interface TeamManagementProps {
  user: User;
  onNavigate: (page: any) => void;
}

const TeamManagement: React.FC<TeamManagementProps> = ({ user, onNavigate }) => {
  const [activeOrg, setActiveOrg] = useState<Organization>({
    id: 'org-1',
    name: 'Synthetix Global',
    ownerId: user.email,
    workspaces: ['ws-1', 'ws-2']
  });

  const [workspaces, setWorkspaces] = useState<Workspace[]>([
    {
      id: 'ws-1',
      orgId: 'org-1',
      name: 'Marketing Team',
      projects: ['p-1', 'p-2'],
      members: [
        { userId: user.email, role: 'Owner' },
        { userId: 'sarah@example.com', role: 'Admin' },
        { userId: 'marcus@example.com', role: 'Editor' }
      ]
    },
    {
      id: 'ws-2',
      orgId: 'org-1',
      name: 'Product Design',
      projects: ['p-3'],
      members: [
        { userId: user.email, role: 'Owner' },
        { userId: 'david@example.com', role: 'Viewer' }
      ]
    }
  ]);

  const [activeWorkspaceId, setActiveWorkspaceId] = useState('ws-1');
  const activeWorkspace = workspaces.find(ws => ws.id === activeWorkspaceId)!;

  const [showInviteModal, setShowInviteModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white p-6 lg:p-12">
      <div className="max-w-screen-xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              <Building2 size={14} className="text-cyan-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-500">Organization Management</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-black text-white tracking-tighter">
              {activeOrg.name}
            </h1>
            <p className="text-gray-500 max-w-xl text-lg">
              Manage your teams, workspaces, and collaborative permissions across your organization.
            </p>
          </div>

          <div className="flex gap-4">
            <button className="ai-button bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 font-bold text-sm rounded-xl transition-all flex items-center gap-2">
              <Settings size={18} />
              Org Settings
            </button>
            <button className="ai-button bg-cyan-600 hover:bg-cyan-700 px-6 py-3 font-bold text-sm rounded-xl transition-all flex items-center gap-2">
              <Plus size={18} />
              New Workspace
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Sidebar: Workspaces */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-2">Workspaces</h4>
            <div className="space-y-2">
              {workspaces.map(ws => (
                <button
                  key={ws.id}
                  onClick={() => setActiveWorkspaceId(ws.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${activeWorkspaceId === ws.id ? 'bg-white/5 border-white/10 text-white' : 'bg-transparent border-transparent text-gray-500 hover:text-gray-300'}`}
                >
                  <div className="flex items-center gap-3">
                    <LayoutGrid size={18} className={activeWorkspaceId === ws.id ? 'text-cyan-500' : 'text-gray-600'} />
                    <span className="text-sm font-bold">{ws.name}</span>
                  </div>
                  <ChevronRight size={14} className={activeWorkspaceId === ws.id ? 'opacity-100' : 'opacity-0'} />
                </button>
              ))}
            </div>

            <div className="ai-card p-6 border-white/5 bg-white/[0.02] mt-10">
              <div className="flex items-center gap-3 mb-4">
                <Shield size={18} className="text-indigo-500" />
                <h5 className="text-xs font-black text-white uppercase tracking-widest">Your Role</h5>
              </div>
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold text-center">
                Organization Owner
              </div>
              <p className="text-[10px] text-gray-600 mt-4 leading-relaxed">
                As owner, you have full control over all workspaces, billing, and security policies.
              </p>
            </div>
          </div>

          {/* Main Content: Workspace Members */}
          <div className="lg:col-span-3 space-y-8">
            <div className="ai-card p-8 border-white/5 bg-[#0f0f12]/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                <div>
                  <h2 className="text-2xl font-black text-white mb-1">{activeWorkspace.name}</h2>
                  <p className="text-xs text-gray-500 font-medium">
                    {activeWorkspace.members.length} Members • {activeWorkspace.projects.length} Active Projects
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={14} />
                    <input 
                      type="text" 
                      placeholder="Search members..."
                      className="bg-white/5 border border-white/5 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:border-cyan-500 outline-none transition-all w-full sm:w-48"
                    />
                  </div>
                  <button 
                    onClick={() => setShowInviteModal(true)}
                    className="bg-cyan-600 hover:bg-cyan-700 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-2"
                  >
                    <UserPlus size={16} />
                    Invite
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {activeWorkspace.members.map((member, idx) => (
                  <motion.div 
                    key={member.userId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 flex items-center justify-center border border-white/5">
                        <Users size={20} className="text-cyan-400" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          {member.userId}
                          {member.userId === user.email && <span className="text-[8px] px-1.5 py-0.5 rounded bg-white/10 text-gray-400 uppercase">You</span>}
                        </div>
                        <div className="text-[10px] text-gray-500">Joined 2 months ago</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="hidden sm:block text-right">
                        <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Access Level</div>
                        <div className={`text-xs font-bold ${
                          member.role === 'Owner' ? 'text-yellow-500' : 
                          member.role === 'Admin' ? 'text-rose-500' : 
                          member.role === 'Editor' ? 'text-cyan-500' : 'text-gray-400'
                        }`}>
                          {member.role}
                        </div>
                      </div>
                      <button className="p-2 text-gray-600 hover:text-white transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Workspace Settings Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="ai-card p-8 border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-3 mb-6">
                  <Lock size={18} className="text-rose-500" />
                  <h4 className="text-sm font-black text-white uppercase tracking-widest">Security Policies</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Enforce 2FA for all members</span>
                    <div className="w-8 h-4 bg-cyan-600 rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" /></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Restrict project sharing to domain</span>
                    <div className="w-8 h-4 bg-white/10 rounded-full relative"><div className="absolute left-1 top-1 w-2 h-2 bg-gray-600 rounded-full" /></div>
                  </div>
                </div>
              </div>

              <div className="ai-card p-8 border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-3 mb-6">
                  <Globe size={18} className="text-emerald-500" />
                  <h4 className="text-sm font-black text-white uppercase tracking-widest">Public Visibility</h4>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-6">
                  Control how your team's public assets are attributed. 
                  Currently, all assets are watermarked with <strong>Synthetix Global</strong>.
                </p>
                <button className="text-[10px] font-black text-cyan-500 uppercase tracking-widest hover:text-cyan-400 transition-all">
                  Manage Branding
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInviteModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-[#0f0f12] border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <button 
                onClick={() => setShowInviteModal(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-white transition-all"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center mx-auto mb-4">
                  <UserPlus size={32} className="text-cyan-500" />
                </div>
                <h3 className="text-2xl font-black text-white tracking-tight">Invite to Workspace</h3>
                <p className="text-sm text-gray-500 mt-2">Send an invitation to join {activeWorkspace.name}.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                    <input 
                      type="email" 
                      placeholder="colleague@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-cyan-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Role</label>
                  <CustomSelect 
                    value="Editor"
                    onChange={() => {}}
                    options={[
                      { label: 'Editor (Can edit and share)', value: 'Editor' },
                      { label: 'Viewer (Read-only access)', value: 'Viewer' },
                      { label: 'Admin (Manage members & settings)', value: 'Admin' }
                    ]}
                  />
                </div>

                <button className="w-full py-4 bg-cyan-600 hover:bg-cyan-700 rounded-xl text-white font-black uppercase tracking-widest text-sm transition-all shadow-xl shadow-cyan-500/10">
                  Send Invitation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TeamManagement;
