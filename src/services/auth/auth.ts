import { supabase } from "../../lib/utils/supabase";

export async function singInWithEmail(email: string, password: string ) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) throw error
    return data;
} 

export async function signUpWithEmail(email: string, password: string, name: string) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: { full_name: name },
        }
    });

    if (error) throw error
    return data;
}

export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error
}