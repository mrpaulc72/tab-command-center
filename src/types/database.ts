export interface Database {
  public: {
    Tables: {
      tabs: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          url: string;
          category: string;
          normalized_url: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          url: string;
          category?: string;
          normalized_url: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          url?: string;
          category?: string;
          normalized_url?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      tab_meta: {
        Row: {
          id: string;
          tab_id: string;
          user_id: string;
          note: string;
          status: "none" | "active" | "review" | "blocked" | "done";
          completed: boolean;
          completed_at: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tab_id: string;
          user_id: string;
          note?: string;
          status?: "none" | "active" | "review" | "blocked" | "done";
          completed?: boolean;
          completed_at?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          tab_id?: string;
          user_id?: string;
          note?: string;
          status?: "none" | "active" | "review" | "blocked" | "done";
          completed?: boolean;
          completed_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      sessions: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string;
          tab_ids: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string;
          tab_ids?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string;
          tab_ids?: string[];
          created_at?: string;
        };
        Relationships: [];
      };
      user_settings: {
        Row: {
          user_id: string;
          stripe_customer_id: string | null;
          subscription_status: "free" | "active" | "canceled" | "past_due";
          tab_limit: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          stripe_customer_id?: string | null;
          subscription_status?: "free" | "active" | "canceled" | "past_due";
          tab_limit?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          stripe_customer_id?: string | null;
          subscription_status?: "free" | "active" | "canceled" | "past_due";
          tab_limit?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

// Convenience type aliases
export type Tab = Database["public"]["Tables"]["tabs"]["Row"];
export type TabInsert = Database["public"]["Tables"]["tabs"]["Insert"];
export type TabMeta = Database["public"]["Tables"]["tab_meta"]["Row"];
export type TabMetaInsert = Database["public"]["Tables"]["tab_meta"]["Insert"];
export type TabMetaUpdate = Database["public"]["Tables"]["tab_meta"]["Update"];
export type Session = Database["public"]["Tables"]["sessions"]["Row"];
export type SessionInsert = Database["public"]["Tables"]["sessions"]["Insert"];
export type UserSettings = Database["public"]["Tables"]["user_settings"]["Row"];
