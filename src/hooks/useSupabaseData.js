import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

function getProgramGender(programName) {
  const name = (programName || "").toLowerCase();
  if (name.includes("girls") || name === "pre-ecnl") return "F";
  return "M";
}

export function useSupabaseData() {
  const [kpisGender, setKpisGender] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [teams, setTeams] = useState([]);
  const [teamsPrior, setTeamsPrior] = useState([]);
  const [playerList, setPlayerList] = useState([]);
  const [clubName, setClubName] = useState('');
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setErr('');

    try {
      // 1. Obtener perfil del usuario → nombre del club
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('No authenticated user');

      const { data: profile } = await supabase
        .from('profiles')
        .select('club_id, clubs(name, primary_color)')
        .eq('id', user.id)
        .single();

      if (profile?.clubs?.name) {
        setClubName(profile.clubs.name);
      }

      // 2. Cargar todos los datos en paralelo (RLS filtra por club automáticamente)
      const [kpisRes, programsRes, teamsRes, teamsPriorRes, playersRes] = await Promise.all([
        supabase.from('kpis_gender').select('*'),
        supabase.from('programs').select('*'),
        supabase.from('teams').select('*'),
        supabase.from('teams_prior').select('*'),
        supabase.from('players').select('*').range(0, 4999),
      ]);

      if (kpisRes.error) throw kpisRes.error;
      if (programsRes.error) throw programsRes.error;
      if (teamsRes.error) throw teamsRes.error;
      if (teamsPriorRes.error) throw teamsPriorRes.error;
      if (playersRes.error) throw playersRes.error;

      // ──────────────────────────────────────────────
      // 3. Transformar al formato que el dashboard espera
      // ──────────────────────────────────────────────

      // KPIs Gender → { club: {...}, boys: {...}, girls: {...} }
      const kpiMap = {};
      (kpisRes.data || []).forEach(r => {
        kpiMap[r.segment] = {
          totalLast: Number(r.total_last) || 0,
          totalThis: Number(r.total_this) || 0,
          net: Number(r.net_change) || 0,
          retained: Number(r.retained) || 0,
          lost: Number(r.lost) || 0,
          new: Number(r.new_players) || 0,
          fee: Number(r.avg_fee) || 3000,
          agedOut: Number(r.aged_out) || 0
        };
      });
      setKpisGender(kpiMap);

      // Programs (columnas reales: name, retained, lost, lastYear, thisYear, retentionRate, churn)
      const parsedPrograms = (programsRes.data || []).map(r => {
        const retained = Number(r.retained) || 0;
        const thisYear = Number(r.thisYear) || 0;
        return {
          name: r.name,
          retained,
          lost: Number(r.lost) || 0,
          lastYear: Number(r.lastYear) || 0,
          thisYear,
          new: Math.max(0, thisYear - retained),
          retentionRate: Number(r.retentionRate) || 0,
          churn: Number(r.churn) || 0,
          gender: getProgramGender(r.name)
        };
      }).filter(p => p.name);
      setPrograms(parsedPrograms);

      // Teams current (columna real: Fee con mayúscula)
      const parsedTeams = (teamsRes.data || [])
        .map(r => ({
          name: r.name || '',
          program: r.program || '',
          coach: r.coach || 'Unassigned',
          count: Number(r.count) || 0,
          retained: Number(r.retained) || 0,
          lost: Number(r.lost) || 0,
          gender: r.gender || 'M',
          fee: Number(r.Fee) || 3000,
          teamPriorDetail: r.team_prior_detail || '',
          coachPrior: r.coach_prior || ''
        }))
        .filter(t => !t.name.toLowerCase().includes('goalkeeper'));
      setTeams(parsedTeams);

      // Teams Prior (columna real: fee con minúscula)
      const parsedTeamsPrior = (teamsPriorRes.data || [])
        .map(r => ({
          name: r.name || '',
          program: r.program || '',
          coach: r.coach || 'Unassigned',
          count: Number(r.count) || 0,
          retained: Number(r.retained) || 0,
          lost: Number(r.lost) || 0,
          rate: Number(r.rate) || 0,
          gender: r.gender || 'M',
          fee: Number(r.fee) || 3000,
        }))
        .filter(t => t.name && !t.name.toLowerCase().includes('goalkeeper'));
      setTeamsPrior(parsedTeamsPrior);

      // Players (aged_out viene como texto 'Y'/'Yes' o booleano)
      const parsedPlayers = (playersRes.data || []).map(r => {
        const status = r.status || 'Unknown';
        const gender = r.gender || 'M';
        const feePrior = Number(r.fee_prior) || 0;
        const feeCurrent = Number(r.fee_current) || 0;
        const program = r.program_current || r.program_prior || 'Unknown';
        const isAgedOut = r.aged_out === 'Y' || r.aged_out === 'Yes' || r.aged_out === true;

        return {
          name: `${r.first_name || ''} ${r.last_name || ''}`.trim(),
          status,
          teamPrior: r.team_prior || '',
          teamCurrent: r.team_current || '',
          gender,
          agedOut: isAgedOut,
          birthYear: (r.birth_year || '').toString().replace(/[^0-9]/g, ''),
          program,
          feePrior,
          feeCurrent,
          fee: status === 'Lost' ? feePrior : feeCurrent
        };
      });
      setPlayerList(parsedPlayers);

    } catch (e) {
      console.error('Supabase fetch error:', e);
      setErr(`Failed to load data: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }

  return {
    kpisGender,
    programs,
    teams,
    teamsPrior,
    playerList,
    clubName,
    loading,
    err,
    reload: loadData
  };
}