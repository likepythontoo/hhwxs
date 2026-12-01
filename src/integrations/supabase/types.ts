export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      about_content_items: {
        Row: {
          body: string | null
          created_at: string
          icon: string | null
          id: string
          is_active: boolean
          meta: Json
          sort_order: number
          subtitle: string | null
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          meta?: Json
          sort_order?: number
          subtitle?: string | null
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          meta?: Json
          sort_order?: number
          subtitle?: string | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      alumni_gathering_signups: {
        Row: {
          contact: string | null
          created_at: string
          gathering_id: string
          id: string
          name: string
          note: string | null
          term: string | null
          user_id: string
        }
        Insert: {
          contact?: string | null
          created_at?: string
          gathering_id: string
          id?: string
          name: string
          note?: string | null
          term?: string | null
          user_id: string
        }
        Update: {
          contact?: string | null
          created_at?: string
          gathering_id?: string
          id?: string
          name?: string
          note?: string | null
          term?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "alumni_gathering_signups_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "alumni_gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      alumni_gatherings: {
        Row: {
          contact: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          gather_at: string
          id: string
          location: string | null
          max_participants: number | null
          organizer_id: string | null
          organizer_name: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          status: string
          term: string | null
          title: string
          updated_at: string
        }
        Insert: {
          contact?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          gather_at: string
          id?: string
          location?: string | null
          max_participants?: number | null
          organizer_id?: string | null
          organizer_name?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          term?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          contact?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          gather_at?: string
          id?: string
          location?: string | null
          max_participants?: number | null
          organizer_id?: string | null
          organizer_name?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          term?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      alumni_lookups: {
        Row: {
          author_id: string
          author_name: string
          contact: string | null
          content: string
          created_at: string
          id: string
          is_resolved: boolean
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          status: string
          target_name: string
          term: string | null
          updated_at: string
        }
        Insert: {
          author_id: string
          author_name: string
          contact?: string | null
          content: string
          created_at?: string
          id?: string
          is_resolved?: boolean
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          target_name: string
          term?: string | null
          updated_at?: string
        }
        Update: {
          author_id?: string
          author_name?: string
          contact?: string | null
          content?: string
          created_at?: string
          id?: string
          is_resolved?: boolean
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          target_name?: string
          term?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          target_id: string | null
          target_name: string | null
          target_type: string
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          target_id?: string | null
          target_name?: string | null
          target_type: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          target_id?: string | null
          target_name?: string | null
          target_type?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      check_ins: {
        Row: {
          checked_in_at: string
          event_id: string
          id: string
          student_id: string | null
          user_id: string | null
          user_name: string
        }
        Insert: {
          checked_in_at?: string
          event_id: string
          id?: string
          student_id?: string | null
          user_id?: string | null
          user_name: string
        }
        Update: {
          checked_in_at?: string
          event_id?: string
          id?: string
          student_id?: string | null
          user_id?: string | null
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "check_ins_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      department_members: {
        Row: {
          department_id: string
          id: string
          is_head: boolean | null
          joined_at: string
          user_id: string
        }
        Insert: {
          department_id: string
          id?: string
          is_head?: boolean | null
          joined_at?: string
          user_id: string
        }
        Update: {
          department_id?: string
          id?: string
          is_head?: boolean | null
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "department_members_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      departments: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          category: string
          created_at: string
          description: string | null
          file_date: string | null
          file_name: string
          file_type: string
          file_url: string | null
          id: string
          is_public: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          file_date?: string | null
          file_name: string
          file_type?: string
          file_url?: string | null
          id?: string
          is_public?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          file_date?: string | null
          file_name?: string
          file_type?: string
          file_url?: string | null
          id?: string
          is_public?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      event_registrations: {
        Row: {
          college: string | null
          created_at: string
          email: string | null
          event_id: string
          id: string
          name: string
          notes: string | null
          phone: string
          student_id: string | null
        }
        Insert: {
          college?: string | null
          created_at?: string
          email?: string | null
          event_id: string
          id?: string
          name: string
          notes?: string | null
          phone: string
          student_id?: string | null
        }
        Update: {
          college?: string | null
          created_at?: string
          email?: string | null
          event_id?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string
          student_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          category: string | null
          check_in_code: string | null
          created_at: string
          description: string | null
          event_date: string
          id: string
          is_active: boolean | null
          location: string | null
          max_participants: number | null
          registration_deadline: string | null
          scope: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          check_in_code?: string | null
          created_at?: string
          description?: string | null
          event_date: string
          id?: string
          is_active?: boolean | null
          location?: string | null
          max_participants?: number | null
          registration_deadline?: string | null
          scope?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          check_in_code?: string | null
          created_at?: string
          description?: string | null
          event_date?: string
          id?: string
          is_active?: boolean | null
          location?: string | null
          max_participants?: number | null
          registration_deadline?: string | null
          scope?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      finances: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string | null
          id: string
          receipt_url: string | null
          recorded_by: string | null
          transaction_date: string
          type: string
        }
        Insert: {
          amount: number
          category: string
          created_at?: string
          description?: string | null
          id?: string
          receipt_url?: string | null
          recorded_by?: string | null
          transaction_date?: string
          type: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          receipt_url?: string | null
          recorded_by?: string | null
          transaction_date?: string
          type?: string
        }
        Relationships: []
      }
      forum_comments: {
        Row: {
          author_id: string
          author_name: string
          content: string
          created_at: string
          id: string
          post_id: string
        }
        Insert: {
          author_id: string
          author_name: string
          content: string
          created_at?: string
          id?: string
          post_id: string
        }
        Update: {
          author_id?: string
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_posts: {
        Row: {
          author_id: string
          author_name: string
          category: string | null
          content: string
          created_at: string
          id: string
          is_locked: boolean | null
          is_pinned: boolean | null
          title: string
          updated_at: string
          view_count: number | null
        }
        Insert: {
          author_id: string
          author_name: string
          category?: string | null
          content: string
          created_at?: string
          id?: string
          is_locked?: boolean | null
          is_pinned?: boolean | null
          title: string
          updated_at?: string
          view_count?: number | null
        }
        Update: {
          author_id?: string
          author_name?: string
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          is_locked?: boolean | null
          is_pinned?: boolean | null
          title?: string
          updated_at?: string
          view_count?: number | null
        }
        Relationships: []
      }
      hero_slides: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string
          is_active: boolean
          link_text: string | null
          link_url: string | null
          sort_order: number
          subtitle: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url: string
          is_active?: boolean
          link_text?: string | null
          link_url?: string | null
          sort_order?: number
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string
          is_active?: boolean
          link_text?: string | null
          link_url?: string | null
          sort_order?: number
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      journal_articles: {
        Row: {
          created_at: string
          id: string
          journal_id: string
          section_title: string | null
          sort_order: number
          submission_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          journal_id: string
          section_title?: string | null
          sort_order?: number
          submission_id: string
        }
        Update: {
          created_at?: string
          id?: string
          journal_id?: string
          section_title?: string | null
          sort_order?: number
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_articles_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "journals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_articles_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      journals: {
        Row: {
          cover_url: string | null
          created_at: string
          description: string | null
          id: string
          is_published: boolean | null
          issue_number: string | null
          month: number | null
          pdf_url: string | null
          table_of_contents: string | null
          title: string
          type: string
          updated_at: string
          year: number
        }
        Insert: {
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean | null
          issue_number?: string | null
          month?: number | null
          pdf_url?: string | null
          table_of_contents?: string | null
          title: string
          type?: string
          updated_at?: string
          year: number
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean | null
          issue_number?: string | null
          month?: number | null
          pdf_url?: string | null
          table_of_contents?: string | null
          title?: string
          type?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      leadership_departments: {
        Row: {
          created_at: string
          id: string
          members: string[] | null
          sort_order: number
          term_id: string
          title: string
        }
        Insert: {
          created_at?: string
          id?: string
          members?: string[] | null
          sort_order?: number
          term_id: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          members?: string[] | null
          sort_order?: number
          term_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "leadership_departments_term_id_fkey"
            columns: ["term_id"]
            isOneToOne: false
            referencedRelation: "leadership_terms"
            referencedColumns: ["id"]
          },
        ]
      }
      leadership_terms: {
        Row: {
          created_at: string
          id: string
          president: string
          sort_order: number
          updated_at: string
          vice_presidents: string[] | null
          year: string
        }
        Insert: {
          created_at?: string
          id?: string
          president: string
          sort_order?: number
          updated_at?: string
          vice_presidents?: string[] | null
          year: string
        }
        Update: {
          created_at?: string
          id?: string
          president?: string
          sort_order?: number
          updated_at?: string
          vice_presidents?: string[] | null
          year?: string
        }
        Relationships: []
      }
      member_claims: {
        Row: {
          created_at: string
          id: string
          member_id: string
          note: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          member_id: string
          note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          member_id?: string
          note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_claims_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_claims_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members_public"
            referencedColumns: ["id"]
          },
        ]
      }
      member_honors: {
        Row: {
          created_at: string
          description: string | null
          id: string
          issuer: string | null
          member_id: string
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          status: string
          submitted_by: string | null
          title: string
          updated_at: string
          year: number | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          issuer?: string | null
          member_id: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          submitted_by?: string | null
          title: string
          updated_at?: string
          year?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          issuer?: string | null
          member_id?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          submitted_by?: string | null
          title?: string
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "member_honors_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_honors_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members_public"
            referencedColumns: ["id"]
          },
        ]
      }
      member_messages: {
        Row: {
          author_id: string
          author_name: string
          content: string
          created_at: string
          id: string
          like_count: number
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          status: string
          target_member_id: string | null
          updated_at: string
        }
        Insert: {
          author_id: string
          author_name: string
          content: string
          created_at?: string
          id?: string
          like_count?: number
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          target_member_id?: string | null
          updated_at?: string
        }
        Update: {
          author_id?: string
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          like_count?: number
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          status?: string
          target_member_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_messages_target_member_id_fkey"
            columns: ["target_member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_messages_target_member_id_fkey"
            columns: ["target_member_id"]
            isOneToOne: false
            referencedRelation: "members_public"
            referencedColumns: ["id"]
          },
        ]
      }
      member_photos: {
        Row: {
          caption: string | null
          created_at: string
          id: string
          image_url: string
          member_id: string
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          sort_order: number
          status: string
          submitted_by: string | null
          taken_on: string | null
          updated_at: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          id?: string
          image_url: string
          member_id: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          sort_order?: number
          status?: string
          submitted_by?: string | null
          taken_on?: string | null
          updated_at?: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          id?: string
          image_url?: string
          member_id?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          sort_order?: number
          status?: string
          submitted_by?: string | null
          taken_on?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_photos_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_photos_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members_public"
            referencedColumns: ["id"]
          },
        ]
      }
      member_registration_requests: {
        Row: {
          bio: string | null
          city: string | null
          contact: string
          created_at: string
          evidence_url: string | null
          id: string
          major: string | null
          memoir: string
          name: string
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          role_title: string | null
          status: string
          term: string
          user_id: string
        }
        Insert: {
          bio?: string | null
          city?: string | null
          contact: string
          created_at?: string
          evidence_url?: string | null
          id?: string
          major?: string | null
          memoir: string
          name: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          role_title?: string | null
          status?: string
          term: string
          user_id: string
        }
        Update: {
          bio?: string | null
          city?: string | null
          contact?: string
          created_at?: string
          evidence_url?: string | null
          id?: string
          major?: string | null
          memoir?: string
          name?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          role_title?: string | null
          status?: string
          term?: string
          user_id?: string
        }
        Relationships: []
      }
      member_timeline: {
        Row: {
          created_at: string
          description: string | null
          happened_on: string | null
          id: string
          kind: string
          member_id: string
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_note: string | null
          sort_order: number
          status: string
          submitted_by: string | null
          title: string
          updated_at: string
          year_label: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          happened_on?: string | null
          id?: string
          kind?: string
          member_id: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          sort_order?: number
          status?: string
          submitted_by?: string | null
          title: string
          updated_at?: string
          year_label?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          happened_on?: string | null
          id?: string
          kind?: string
          member_id?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_note?: string | null
          sort_order?: number
          status?: string
          submitted_by?: string | null
          title?: string
          updated_at?: string
          year_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "member_timeline_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_timeline_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members_public"
            referencedColumns: ["id"]
          },
        ]
      }
      member_works: {
        Row: {
          created_at: string
          id: string
          member_id: string
          submission_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          member_id: string
          submission_id: string
        }
        Update: {
          created_at?: string
          id?: string
          member_id?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_works_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_works_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_works_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      members: {
        Row: {
          avatar_url: string | null
          bio: string | null
          birthday: string | null
          city: string | null
          created_at: string
          featured_quote: string | null
          id: string
          introduction: string | null
          is_claimed: boolean | null
          joined_date: string | null
          literary_tags: string[] | null
          major: string | null
          memoir: string | null
          name: string
          role_title: string | null
          term: string
          user_id: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          birthday?: string | null
          city?: string | null
          created_at?: string
          featured_quote?: string | null
          id?: string
          introduction?: string | null
          is_claimed?: boolean | null
          joined_date?: string | null
          literary_tags?: string[] | null
          major?: string | null
          memoir?: string | null
          name: string
          role_title?: string | null
          term: string
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          birthday?: string | null
          city?: string | null
          created_at?: string
          featured_quote?: string | null
          id?: string
          introduction?: string | null
          is_claimed?: boolean | null
          joined_date?: string | null
          literary_tags?: string[] | null
          major?: string | null
          memoir?: string | null
          name?: string
          role_title?: string | null
          term?: string
          user_id?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          email: string | null
          id: string
          is_read: boolean | null
          name: string
        }
        Insert: {
          content: string
          created_at?: string
          email?: string | null
          id?: string
          is_read?: boolean | null
          name: string
        }
        Update: {
          content?: string
          created_at?: string
          email?: string | null
          id?: string
          is_read?: boolean | null
          name?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          author_id: string | null
          category: string | null
          content: string | null
          cover_url: string | null
          created_at: string
          id: string
          is_published: boolean | null
          published_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          category?: string | null
          content?: string | null
          cover_url?: string | null
          created_at?: string
          id?: string
          is_published?: boolean | null
          published_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          category?: string | null
          content?: string | null
          cover_url?: string | null
          created_at?: string
          id?: string
          is_published?: boolean | null
          published_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          title: string
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: string | null
          display_name: string | null
          id: string
          student_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          display_name?: string | null
          id?: string
          student_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          display_name?: string | null
          id?: string
          student_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      quick_links: {
        Row: {
          accent: string | null
          created_at: string
          description: string | null
          href: string
          icon: string
          id: string
          is_active: boolean
          label: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          accent?: string | null
          created_at?: string
          description?: string | null
          href: string
          icon?: string
          id?: string
          is_active?: boolean
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          accent?: string | null
          created_at?: string
          description?: string | null
          href?: string
          icon?: string
          id?: string
          is_active?: boolean
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      recruitment_applications: {
        Row: {
          college: string | null
          created_at: string
          department_id: string | null
          email: string | null
          id: string
          literary_works: string | null
          name: string
          phone: string
          preferred_department: string | null
          reviewer_id: string | null
          reviewer_notes: string | null
          self_intro: string | null
          status: string | null
          student_id: string | null
          updated_at: string
        }
        Insert: {
          college?: string | null
          created_at?: string
          department_id?: string | null
          email?: string | null
          id?: string
          literary_works?: string | null
          name: string
          phone: string
          preferred_department?: string | null
          reviewer_id?: string | null
          reviewer_notes?: string | null
          self_intro?: string | null
          status?: string | null
          student_id?: string | null
          updated_at?: string
        }
        Update: {
          college?: string | null
          created_at?: string
          department_id?: string | null
          email?: string | null
          id?: string
          literary_works?: string | null
          name?: string
          phone?: string
          preferred_department?: string | null
          reviewer_id?: string | null
          reviewer_notes?: string | null
          self_intro?: string | null
          status?: string | null
          student_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recruitment_applications_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: string | null
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Relationships: []
      }
      site_visits: {
        Row: {
          id: string
          page: string | null
          visited_at: string
        }
        Insert: {
          id?: string
          page?: string | null
          visited_at?: string
        }
        Update: {
          id?: string
          page?: string | null
          visited_at?: string
        }
        Relationships: []
      }
      submissions: {
        Row: {
          attachment_url: string | null
          author_id: string | null
          author_name: string
          class_name: string | null
          college: string | null
          content: string
          created_at: string
          genre: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          major: string | null
          phone: string | null
          recommend_count: number | null
          reviewer_notes: string | null
          status: string | null
          student_id: string | null
          title: string
          updated_at: string
        }
        Insert: {
          attachment_url?: string | null
          author_id?: string | null
          author_name: string
          class_name?: string | null
          college?: string | null
          content: string
          created_at?: string
          genre?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          major?: string | null
          phone?: string | null
          recommend_count?: number | null
          reviewer_notes?: string | null
          status?: string | null
          student_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          attachment_url?: string | null
          author_id?: string | null
          author_name?: string
          class_name?: string | null
          college?: string | null
          content?: string
          created_at?: string
          genre?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          major?: string | null
          phone?: string | null
          recommend_count?: number | null
          reviewer_notes?: string | null
          status?: string | null
          student_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      members_public: {
        Row: {
          avatar_url: string | null
          bio: string | null
          birthday_md: string | null
          city: string | null
          created_at: string | null
          featured_quote: string | null
          id: string | null
          introduction: string | null
          is_claimed: boolean | null
          joined_date: string | null
          literary_tags: string[] | null
          major: string | null
          memoir: string | null
          name: string | null
          role_title: string | null
          term: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          birthday_md?: never
          city?: string | null
          created_at?: string | null
          featured_quote?: string | null
          id?: string | null
          introduction?: string | null
          is_claimed?: never
          joined_date?: string | null
          literary_tags?: string[] | null
          major?: string | null
          memoir?: string | null
          name?: string | null
          role_title?: string | null
          term?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          birthday_md?: never
          city?: string | null
          created_at?: string | null
          featured_quote?: string | null
          id?: string | null
          introduction?: string | null
          is_claimed?: never
          joined_date?: string | null
          literary_tags?: string[] | null
          major?: string | null
          memoir?: string | null
          name?: string | null
          role_title?: string | null
          term?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      alumni_activity_scores: {
        Args: never
        Returns: {
          attendance_count: number
          member_id: string
          message_count: number
        }[]
      }
      gathering_signup_counts: {
        Args: never
        Returns: {
          gathering_id: string
          signup_count: number
        }[]
      }
      has_admin_access: { Args: { _user_id: string }; Returns: boolean }
      has_management_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_department_head: {
        Args: { _department_id: string; _user_id: string }
        Returns: boolean
      }
      like_member_message: { Args: { p_id: string }; Returns: number }
      site_visit_count: { Args: never; Returns: number }
      validate_checkin_code: {
        Args: { p_code: string }
        Returns: {
          event_id: string
          event_title: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "minister" | "member" | "president"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "minister", "member", "president"],
    },
  },
} as const
