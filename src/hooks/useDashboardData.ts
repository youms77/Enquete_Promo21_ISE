import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import type {
  OceanBigFiveRow, IndividualProfile, PortraitData,
  OceanMatrixIndividu, QuestionData, NarrativeData,
  BlocTopics, NetworkNode, NetworkEdge,
  VerbatimsData
} from '@/types/data.types';

import p0Portrait from '@/data/p0_portrait.json';
import p0OceanMatrix from '@/data/p0_ocean_matrix.json';
import p1Questions from '@/data/p1_questions.json';
import p1Narratives from '@/data/p1_narratives.json';
import p2Topics from '@/data/p2_topics.json';
import p2Network from '@/data/p2_network.json';
import p3Profiles from '@/data/p3_profiles.json';
import p4Crossings from '@/data/p4_crossings.json';
import p4Correlation from '@/data/p4_correlation.json';
import p5Verbatims from '@/data/p5_verbatims.json';
import p6Datatech from '@/data/p6_datatech.json';
import p6Excellence from '@/data/p6_excellence.json';
import oceanCsvText from '@/data/ocean_bigfive.csv?raw';

const parseOceanCSV = (): OceanBigFiveRow[] => {
  const result = Papa.parse<OceanBigFiveRow>(oceanCsvText, { header: true, dynamicTyping: true, skipEmptyLines: true });
  return result.data.filter(row => row.id_technique);
};

const mergeOceanData = (
  profiles: any[],
  bigfiveRows: OceanBigFiveRow[]
): IndividualProfile[] => {
  const bfMap = new Map(bigfiveRows.map(r => [r.id_technique, r]));
  return profiles.map(profile => {
    const bf = bfMap.get(profile.id_technique);
    const ocean = profile.ocean || {};
    if (!bf) {
      return {
        ...profile,
        ocean: {
          ...ocean,
          O_display: ocean.O,
          C_display: ocean.C,
          E_display: ocean.E,
          A_display: ocean.A,
          N_display: ocean.N,
          O_stat: ocean.O,
          C_stat: ocean.C,
          E_stat: ocean.E,
          A_stat: ocean.A,
          N_stat: ocean.N,
          confiance: ocean.confiance ?? null,
          source: 'heuristique' as const,
        }
      };
    }
    return {
      ...profile,
      ocean: {
        ...ocean,
        O_display: bf.ocean_O_renorm ?? ocean.O,
        C_display: bf.ocean_C_renorm ?? ocean.C,
        E_display: bf.ocean_E_renorm ?? ocean.E,
        A_display: bf.ocean_A_renorm ?? ocean.A,
        N_display: bf.ocean_N_renorm ?? ocean.N,
        O_stat: bf.ocean_O_bigfive ?? ocean.O,
        C_stat: bf.ocean_C_bigfive ?? ocean.C,
        E_stat: bf.ocean_E_bigfive ?? ocean.E,
        A_stat: bf.ocean_A_bigfive ?? ocean.A,
        N_stat: bf.ocean_N_bigfive ?? ocean.N,
        confiance: bf.confiance ?? ocean.confiance ?? null,
        source: bf.ocean_O_bigfive != null ? 'bigfive-model' as const : 'heuristique' as const,
      }
    };
  });
};

export const useDashboardData = () => {
  const [data, setData] = useState<{
    portrait: PortraitData;
    oceanMatrix: { individus: OceanMatrixIndividu[] };
    questions: Record<string, QuestionData>;
    narratives: Record<string, NarrativeData>;
    topics: Record<string, BlocTopics>;
    network: { nodes: NetworkNode[]; edges: NetworkEdge[]; stats: any };
    profiles: IndividualProfile[];
    crossings: any;
    correlation: any;
    verbatims: VerbatimsData;
    datatech: any;
    excellence: any;
    bigfiveRows: OceanBigFiveRow[];
  } | null>(null);

  useEffect(() => {
    const bigfiveRows = parseOceanCSV();
    const profilesRaw = (p3Profiles as any).profiles ?? p3Profiles;
    const profiles = mergeOceanData(Array.isArray(profilesRaw) ? profilesRaw : [], bigfiveRows);

    // Process narratives into a map
    const narrativesMap: Record<string, NarrativeData> = {};
    const narrsRaw = p1Narratives as any;
    const narrsArray = Array.isArray(narrsRaw) ? narrsRaw : Object.values(narrsRaw);
    narrsArray.forEach((n: any) => {
      narrativesMap[n.question_id] = n;
    });

    setData({
      portrait: p0Portrait as any,
      oceanMatrix: p0OceanMatrix as any,
      questions: p1Questions as any,
      narratives: narrativesMap,
      topics: p2Topics as any,
      network: p2Network as any,
      profiles,
      crossings: p4Crossings,
      correlation: p4Correlation,
      verbatims: p5Verbatims as any,
      datatech: p6Datatech,
      excellence: p6Excellence,
      bigfiveRows,
    });
  }, []);

  return data;
};

export const getVerbatimText = (item: Record<string, string>, qId: string): string =>
  item[`${qId}_texte_brut`] ?? Object.values(item).find(v => typeof v === 'string' && v.length > 5) ?? '';

export const getInterpretation = (item: Record<string, string>): string | null =>
  item['interpretation_reelle'] ?? null;
