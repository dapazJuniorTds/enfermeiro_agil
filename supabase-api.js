// supabase-api.js
import { supabase } from "./supabase.js";

/**
 * SIGNUP: cria usuário no Auth e cria perfil básico em 'usuarios'
 * retorna { error, data }
 */
export async function signUp(nome, email, senha) {
  // cria usuário no auth
  const { data: signData, error: signErr } = await supabase.auth.signUp({
    email,
    password: senha
  });

  if (signErr) return { error: signErr };

  // criar registro de perfil na tabela usuarios (apenas nome/email)
  const { error: insertErr } = await supabase
    .from("usuarios")
    .insert([{ nome, email }]);

  if (insertErr) return { error: insertErr };

  return { data: signData };
}

/**
 * SIGN IN
 */
export async function signIn(email, senha) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: senha
  });

  if (error) return { error };
  return { data };
}

/**
 * SIGN OUT
 */
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

/**
 * list patients
 */
export async function listarPacientes() {
  const { data, error } = await supabase
    .from("pacientes")
    .select("*")
    .order("prioridade", { ascending: false }); // alta primeiro

  if (error) return { error };
  return { data };
}

/**
 * criar paciente
 */
export async function criarPaciente(payload) {
  const { data, error } = await supabase.from("pacientes").insert([payload]);
  return { data, error };
}

/**
 * listar tarefas de um paciente
 */
export async function listarTarefas(paciente_id) {
  const { data, error } = await supabase
    .from("tarefas")
    .select("*")
    .eq("paciente_id", paciente_id)
    .order("horario_previsto", { ascending: true });

  if (error) return { error };
  return { data };
}

/**
 * criar tarefa
 */
export async function criarTarefa(payload) {
  const { data, error } = await supabase.from("tarefas").insert([payload]);
  return { data, error };
}

/**
 * concluir tarefa (atualiza status + concluido_em)
 */
export async function concluirTarefa(id) {
  const { data, error } = await supabase
    .from("tarefas")
    .update({ status: "concluida", concluido_em: new Date().toISOString() })
    .eq("id", id);

  return { data, error };
}
