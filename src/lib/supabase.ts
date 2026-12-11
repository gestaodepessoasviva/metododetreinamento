import { createClient } from '@supabase/supabase-js';
import { LessonDraft } from '../types/viva';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string) || '';
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface CloudTrainingRecord {
  id: string;
  user_id: string;
  user_email: string;
  title: string;
  project_id: string;
  draft: LessonDraft;
  updated_at: string;
}

export async function listUserTrainings(userId: string): Promise<CloudTrainingRecord[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('trainings')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error || !data) return [];
  return data as CloudTrainingRecord[];
}

export async function upsertUserTraining(params: {
  id: string;
  userId: string;
  userEmail: string;
  draft: LessonDraft;
}): Promise<boolean> {
  if (!supabase) return false;
  const title =
    params.draft.topic.trim() ||
    params.draft.area.trim() ||
    'Novo treinamento';

  const { error } = await supabase.from('trainings').upsert(
    {
      id: params.id,
      user_id: params.userId,
      user_email: params.userEmail,
      title,
      project_id: params.draft.projectId,
      draft: params.draft,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );

  return !error;
}
