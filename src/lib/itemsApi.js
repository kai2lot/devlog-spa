import { supabase, isSupabaseConfigured } from './supabase';

const TABLE_NAME = 'items';

const ensureClient = () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않았습니다. .env 또는 배포 환경변수를 확인해 주세요.'
    );
  }
  return supabase;
};

export const fetchItems = async () => {
  const client = ensureClient();
  const { data, error } = await client
    .from(TABLE_NAME)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || '목록을 불러오지 못했습니다.');
  }
  return data ?? [];
};

export const fetchItemById = async (id) => {
  const client = ensureClient();
  const { data, error } = await client
    .from(TABLE_NAME)
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message || '상세 정보를 불러오지 못했습니다.');
  }
  return data;
};

export const createItem = async (payload) => {
  const client = ensureClient();
  const now = new Date().toISOString();
  const { data, error } = await client
    .from(TABLE_NAME)
    .insert([
      {
        title: payload.title.trim(),
        category: payload.category,
        status: payload.status,
        summary: payload.summary.trim(),
        content: payload.content.trim(),
        updated_at: now,
      },
    ])
    .select()
    .single();

  if (error) {
    throw new Error(error.message || '저장에 실패했습니다. 다시 시도해 주세요.');
  }
  return data;
};

export const updateItem = async (id, payload) => {
  const client = ensureClient();
  const now = new Date().toISOString();
  const { data, error } = await client
    .from(TABLE_NAME)
    .update({
      title: payload.title.trim(),
      category: payload.category,
      status: payload.status,
      summary: payload.summary.trim(),
      content: payload.content.trim(),
      updated_at: now,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || '수정에 실패했습니다. 다시 시도해 주세요.');
  }
  return data;
};

export const deleteItem = async (id) => {
  const client = ensureClient();
  const { error } = await client.from(TABLE_NAME).delete().eq('id', id);

  if (error) {
    throw new Error(error.message || '삭제에 실패했습니다. 다시 시도해 주세요.');
  }
};
