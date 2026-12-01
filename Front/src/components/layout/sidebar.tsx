import React from "react"
import { cn } from "@/lib/utils"
import {
  Users,
  Dumbbell,
  Trophy,
  BarChart3,
  Calendar,
  Target,
  Shield,
  Settings,
  FileText,
  Bell,
  UserCircle,
  Home,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export type AppTab =
  | "dashboard"
  | "joueurs"
  | "entrainements"
  | "matchs"
  | "statistiques"
  | "calendrier"
  | "development"
  | "securite"
  | "parametres"
  | "rapports"
  | "notifications"
  | "profil"

interface SidebarProps {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  collapsed?: boolean
  onCollapseChange?: (collapsed: boolean) => void
}

const navigationItems: {
  id: AppTab
  label: string
  icon: React.ReactNode
  badge?: number
  section?: "main" | "analytics" | "administration" | "personal"
}[] = [
  // Main navigation
  { id: "dashboard", label: "Tableau de bord", icon: <Home size={18} />, section: "main" },
  { id: "joueurs", label: "Joueurs", icon: <Users size={18} />, section: "main" },
  { id: "entrainements", label: "Entraînements", icon: <Dumbbell size={18} />, section: "main" },
  { id: "matchs", label: "Matchs", icon: <Trophy size={18} />, section: "main" },

  // Analytics section
  { id: "statistiques", label: "Statistiques", icon: <BarChart3 size={18} />, section: "analytics" },
  { id: "calendrier", label: "Calendrier", icon: <Calendar size={18} />, section: "analytics" },
  { id: "development", label: "Développement", icon: <Target size={18} />, section: "analytics" },

  // Administration section
  { id: "securite", label: "Sécurité", icon: <Shield size={18} />, section: "administration" },
  { id: "parametres", label: "Paramètres", icon: <Settings size={18} />, section: "administration" },
  { id: "rapports", label: "Rapports", icon: <FileText size={18} />, section: "administration" },

  // Personal section
  { id: "notifications", label: "Notifications", icon: <Bell size={18} />, badge: 3, section: "personal" },
  { id: "profil", label: "Mon profil", icon: <UserCircle size={18} />, section: "personal" },
]

const sectionLabels = {
  main: "Navigation",
  analytics: "Analyses",
  administration: "Administration",
  personal: "Personnel",
}

export function Sidebar({
  activeTab,
  onTabChange,
  collapsed = false,
  onCollapseChange,
}: SidebarProps) {
  const groupedItems = navigationItems.reduce((acc, item) => {
    if (!acc[item.section!]) {
      acc[item.section!] = []
    }
    acc[item.section!].push(item)
    return acc
  }, {} as Record<string, typeof navigationItems>)

  return (
    <div
      className={cn(
        "flex flex-col border-r border-line bg-paper transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo and collapse button */}
      <div className="flex items-center justify-between p-4 border-b border-line">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            HB
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <div className="text-[10px] font-medium text-ink-faint uppercase tracking-wide">
                Club de Handball
              </div>
              <div className="text-sm font-bold text-ink truncate">Effectif</div>
            </div>
          )}
        </div>

        <button
          onClick={() => onCollapseChange?.(!collapsed)}
          className="p-1.5 rounded-md text-ink-muted hover:bg-paper-dim hover:text-ink transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation sections */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        {Object.entries(groupedItems).map(([section, items]) => (
          <div key={section} className="space-y-1">
            {!collapsed && (
              <div className="px-2 mb-2">
                <div className="text-[10px] font-semibold text-ink-faint uppercase tracking-wider">
                  {sectionLabels[section as keyof typeof sectionLabels]}
                </div>
              </div>
            )}

            {items.map((item) => {
              const isActive = activeTab === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-primary text-white shadow-sm"
                      : "text-ink-muted hover:bg-paper-dim hover:text-ink"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <div className={cn(
                    "flex-shrink-0",
                    isActive ? "text-white" : "text-ink-muted"
                  )}>
                    {item.icon}
                  </div>

                  {!collapsed && (
                    <>
                      <span className="flex-1 text-sm font-medium text-left truncate">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-danger text-white text-[10px] font-bold flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      {/* User profile section */}
      <div className={cn(
        "p-3 border-t border-line",
        collapsed ? "flex justify-center" : "space-y-3"
      )}>
        {!collapsed ? (
          <>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-subtle text-primary flex items-center justify-center font-bold text-sm">
                CM
              </div>
              <div className="overflow-hidden">
                <div className="text-sm font-semibold text-ink truncate">Coach Martin</div>
                <div className="text-xs text-ink-faint truncate">Head Coach</div>
              </div>
            </div>
            <button className="w-full text-xs text-ink-muted hover:text-ink text-left px-2 py-1 rounded hover:bg-paper-dim transition-colors">
              Déconnexion
            </button>
          </>
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary-subtle text-primary flex items-center justify-center font-bold text-sm">
            CM
          </div>
        )}
      </div>
    </div>
  )
}

// Compact sidebar variant for very tight spaces
export function CompactSidebar({ activeTab, onTabChange }: Pick<SidebarProps, 'activeTab' | 'onTabChange'>) {
  const mainItems = navigationItems.filter(item => item.section === 'main')

  return (
    <div className="flex flex-col w-14 border-r border-line bg-paper">
      {/* Logo */}
      <div className="p-3 border-b border-line flex justify-center">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
          HB
        </div>
      </div>

      {/* Main navigation */}
      <div className="flex-1 p-2 space-y-1">
        {mainItems.map((item) => {
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full aspect-square rounded-lg flex items-center justify-center transition-all",
                isActive
                  ? "bg-primary text-white"
                  : "text-ink-muted hover:bg-paper-dim hover:text-ink"
              )}
              title={item.label}
            >
              {item.icon}
            </button>
          )
        })}
      </div>

      {/* Profile icon */}
      <div className="p-3 border-t border-line flex justify-center">
        <div className="w-8 h-8 rounded-full bg-primary-subtle text-primary flex items-center justify-center font-bold text-sm">
          CM
        </div>
      </div>
    </div>
  )
}

// Sidebar container for responsive behavior
export function SidebarContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-paper-dim">
      {children}
    </div>
  )
}
