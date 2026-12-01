import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { Settings2, Plus, Users, Dumbbell, Trophy, BarChart3, Calendar, Target, Shield, FileText, Bell, UserCircle, Home } from "lucide-react";
import { api } from "./api";
import { DEFAULT_DIVISIONS } from "./constants";
import { divisionForPlayer, ageFromDob } from "./lib/helpers";
import { PlayersPage } from "./pages/PlayersPage";
import { TrainingsPage } from "./pages/TrainingsPage";
import { MatchesPage } from "./pages/MatchesPage";
import { PlayerDrawer } from "./components/players/PlayerDrawer";
import { DivisionSettings } from "./components/players/DivisionSettings";
import { Sidebar, SidebarContainer, type AppTab as SidebarTab } from "./components/layout/sidebar";
import { Button } from "./components/ui/button";
import { StatCard } from "./components/ui/card";
import type {
  Player, PlayerForm, Injury, NewInjuryForm,
  DivisionConfig, EnrichedPlayer, DrawerMode,
} from "./types";
import "./styles/globals.css";

export default function App() {
  const [activeTab, setActiveTab] = useState<SidebarTab>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [players, setPlayers] = useState<Player[]>([]);
  const [divisionConfig, setDivisionConfig] = useState<DivisionConfig[]>(DEFAULT_DIVISIONS);
  const [connectionError, setConnectionError] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);
  const [showSettings, setShowSettings] = useState(false);

  const trainingsNewRef = useRef<(() => void) | null>(null);
  const matchesNewRef = useRef<(() => void) | null>(null);

  const reload = useCallback(async () => {
    try {
      const [p, d] = await Promise.all([api.listPlayers(), api.listDivisions()]);
      setPlayers(p);
      setDivisionConfig(d.length ? d : DEFAULT_DIVISIONS);
      setConnectionError("");
    } catch {
      setConnectionError("Impossible de joindre l'API. Vérifiez votre connexion.");
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const divisionLabels = useMemo(
    () => [...divisionConfig.map((d) => d.label), "Non classé"],
    [divisionConfig]
  );

  const enriched: EnrichedPlayer[] = useMemo(
    () => players.map((p) => ({
      ...p,
      division: divisionForPlayer(p.dob, divisionConfig),
      age: ageFromDob(p.dob),
    })),
    [players, divisionConfig]
  );

  const savePlayer = async (p: PlayerForm) => {
    const isNew = !p.id;
    const saved = isNew ? await api.createPlayer(p) : await api.updatePlayer(p);
    const withInjuries: Player = {
      ...saved,
      injuries: saved.injuries?.length ? saved.injuries : p.injuries || [],
    };
    setPlayers((list) => {
      const exists = list.some((x) => x.id === withInjuries.id);
      return exists
        ? list.map((x) => (x.id === withInjuries.id ? withInjuries : x))
        : [...list, withInjuries];
    });
    setOpenId(withInjuries.id);
    setDrawerMode("view");
  };

  const deletePlayer = async (id: string) => {
    try {
      await api.deletePlayer(id);
      setPlayers((list) => list.filter((p) => p.id !== id));
      setOpenId(null);
      setDrawerMode(null);
    } catch {
      setConnectionError("Impossible de supprimer le joueur. Vérifiez la connexion à l'API.");
    }
  };

  const addInjuryToPlayer = async (playerId: string, injury: NewInjuryForm): Promise<Injury> => {
    const created = await api.addInjury(playerId, injury);
    setPlayers((list) =>
      list.map((p) => p.id === playerId ? { ...p, injuries: [created, ...(p.injuries || [])] } : p)
    );
    return created;
  };

  const removeInjuryFromPlayer = async (injuryId: string) => {
    await api.deleteInjury(injuryId);
    setPlayers((list) =>
      list.map((p) => ({ ...p, injuries: (p.injuries || []).filter((i) => i.id !== injuryId) }))
    );
  };

  const openPlayer = players.find((p) => p.id === openId);
  const openDivision = openPlayer ? divisionForPlayer(openPlayer.dob, divisionConfig) : null;

  const newButtonLabel =
    activeTab === "entrainements" ? "Nouvel entraînement"
    : activeTab === "matchs" ? "Nouveau match"
    : "Nouveau joueur";

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-ink-strong">Tableau de bord</h1>
                <p className="text-ink-muted mt-1">Aperçu de l'activité du club</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  <Settings2 size={16} /> Paramètres
                </Button>
                <Button size="sm">
                  <Plus size={16} /> Action rapide
                </Button>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Joueurs actifs"
                value={players.length}
                change="+2"
                trend="up"
                icon={<Users size={20} />}
              />
              <StatCard
                title="Disponibles"
                value={players.filter(p => p.status === "available").length}
                change="+1"
                trend="up"
                icon={<UserCircle size={20} />}
              />
              <StatCard
                title="Blessés"
                value={players.filter(p => p.injuries && p.injuries.length > 0).length}
                change="-1"
                trend="down"
                icon={<Target size={20} />}
              />
              <StatCard
                title="Taux présence"
                value="92%"
                change="+3%"
                trend="up"
                icon={<BarChart3 size={20} />}
              />
            </div>

            {/* Main content area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-paper rounded-lg border border-line p-5">
                  <h2 className="text-lg font-semibold text-ink-strong mb-4">Activité récente</h2>
                  <p className="text-ink-muted">Tableau d'activité à venir...</p>
                </div>
                <div className="bg-paper rounded-lg border border-line p-5">
                  <h2 className="text-lg font-semibold text-ink-strong mb-4">Prochains événements</h2>
                  <p className="text-ink-muted">Calendrier à venir...</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-paper rounded-lg border border-line p-5">
                  <h2 className="text-lg font-semibold text-ink-strong mb-4">Actions rapides</h2>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Plus size={16} /> Ajouter un joueur
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Calendar size={16} /> Planifier entraînement
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <FileText size={16} /> Générer rapport
                    </Button>
                  </div>
                </div>
                <div className="bg-paper rounded-lg border border-line p-5">
                  <h2 className="text-lg font-semibold text-ink-strong mb-4">Notifications</h2>
                  <p className="text-ink-muted">Aucune notification récente</p>
                </div>
              </div>
            </div>
          </div>
        );

      case "joueurs":
        return (
          <PlayersPage
            players={players}
            enriched={enriched}
            divisionConfig={divisionConfig}
            divisionLabels={divisionLabels}
            onOpenPlayer={(id) => { setOpenId(id); setDrawerMode("view"); }}
            onSettingsClick={() => setShowSettings(true)}
          />
        );

      case "entrainements":
        return (
          <TrainingsPage
            players={players}
            divisionLabels={divisionLabels}
            onNew={(cb) => { trainingsNewRef.current = cb; }}
          />
        );

      case "matchs":
        return (
          <MatchesPage
            players={players}
            onNew={(cb) => { matchesNewRef.current = cb; }}
          />
        );

      default:
        return (
          <div className="p-6">
            <div className="max-w-2xl mx-auto text-center py-12">
              <div className="w-16 h-16 bg-primary-subtle text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                {activeTab === "statistiques" && <BarChart3 size={24} />}
                {activeTab === "calendrier" && <Calendar size={24} />}
                {activeTab === "development" && <Target size={24} />}
                {activeTab === "securite" && <Shield size={24} />}
                {activeTab === "parametres" && <Settings size={24} />}
                {activeTab === "rapports" && <FileText size={24} />}
                {activeTab === "notifications" && <Bell size={24} />}
                {activeTab === "profil" && <UserCircle size={24} />}
              </div>
              <h1 className="text-2xl font-bold text-ink-strong mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h1>
              <p className="text-ink-muted">
                Cette fonctionnalité sera bientôt disponible. Nous travaillons sur son implémentation.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <SidebarContainer>
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        collapsed={sidebarCollapsed}
        onCollapseChange={setSidebarCollapsed}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Compact header */}
        <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur-sm">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-semibold text-ink-strong">
                {activeTab === "dashboard" && "Tableau de bord"}
                {activeTab === "joueurs" && "Joueurs"}
                {activeTab === "entrainements" && "Entraînements"}
                {activeTab === "matchs" && "Matchs"}
                {activeTab === "statistiques" && "Statistiques"}
                {activeTab === "calendrier" && "Calendrier"}
                {activeTab === "development" && "Développement"}
                {activeTab === "securite" && "Sécurité"}
                {activeTab === "parametres" && "Paramètres"}
                {activeTab === "rapports" && "Rapports"}
                {activeTab === "notifications" && "Notifications"}
                {activeTab === "profil" && "Mon profil"}
              </h1>
              {activeTab === "joueurs" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSettings(true)}
                >
                  <Settings2 size={16} /> Catégories
                </Button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {activeTab === "joueurs" && (
                <Button
                  onClick={() => { setOpenId(null); setDrawerMode("create"); }}
                >
                  <Plus size={16} /> {newButtonLabel}
                </Button>
              )}
              {activeTab === "entrainements" && trainingsNewRef.current && (
                <Button onClick={() => trainingsNewRef.current?.()}>
                  <Plus size={16} /> {newButtonLabel}
                </Button>
              )}
              {activeTab === "matchs" && matchesNewRef.current && (
                <Button onClick={() => matchesNewRef.current?.()}>
                  <Plus size={16} /> {newButtonLabel}
                </Button>
              )}
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-auto bg-paper-dim">
          {connectionError && (
            <div className="mx-6 mt-4">
              <div className="bg-danger-bg border border-danger/20 text-danger rounded-lg p-4 text-sm">
                {connectionError}
              </div>
            </div>
          )}

          {renderContent()}
        </main>
      </div>

      {drawerMode && (
        <PlayerDrawer
          player={openPlayer}
          division={openDivision}
          mode={drawerMode}
          onClose={() => { setOpenId(null); setDrawerMode(null); }}
          onSave={savePlayer}
          onDelete={deletePlayer}
          onAddInjury={addInjuryToPlayer}
          onRemoveInjury={removeInjuryFromPlayer}
        />
      )}

      {showSettings && (
        <DivisionSettings
          config={divisionConfig}
          onClose={() => setShowSettings(false)}
          onSave={async (rows) => {
            try {
              const saved = await api.replaceDivisions(rows);
              setDivisionConfig(saved);
            } catch {
              setConnectionError("Impossible d'enregistrer les catégories.");
            }
            setShowSettings(false);
          }}
        />
      )}
    </SidebarContainer>
  );
}
