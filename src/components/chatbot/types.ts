// Chatbot type definitions

export type Sender = "bot" | "user";

export type Message = {
  id: string;
  sender: Sender;
  text: string;
  timestamp: number;
  /** Optional quick reply chips shown after this bot message */
  quickReplies?: QuickReply[];
  /** When set, an inline form is rendered after this bot message */
  form?: "lead";
  /** Marks message that should not be persisted */
  ephemeral?: boolean;
};

export type QuickReply = {
  label: string;
  /** Routes the conversation to this step id */
  next: StepId;
  /** Optional payload stored under context[key] */
  set?: { key: keyof ChatContext; value: string };
  /** Optional emoji icon prefix */
  icon?: string;
};

export type StepId =
  | "greeting"
  | "track_speech"
  | "track_child"
  | "track_info"
  | "ask_age_group"
  | "ask_duration"
  | "ask_symptoms"
  | "classify"
  | "offer_appointment"
  | "collect_lead"
  | "ask_name"
  | "ask_phone"
  | "ask_email"
  | "ask_city"
  | "ask_appointment_when"
  | "ask_appointment_time"
  | "confirm_appointment"
  | "submitting_lead"
  | "lead_success"
  | "info_services"
  | "info_pricing"
  | "info_online"
  | "fallback_expert"
  | "end";

export type ConditionKey =
  | "artikulasyon"
  | "kekemelik"
  | "gecikmis_dil"
  | "apraksi"
  | "fonolojik"
  | "afazi"
  | "yutma"
  | "ses"
  | "selektif_mutizm"
  | "dizartri"
  | "otizm"
  | "serebral_palsi"
  | "expert";

export type ChatContext = {
  track?: "speech" | "child" | "info" | "booking";
  age_group?: "0-3" | "3-6" | "6-12" | "12-18" | "yetiskin" | "yasli";
  duration?: "yeni" | "aylar" | "yillar";
  symptoms: string[];
  detected?: ConditionKey;
  // Lead fields collected step-by-step
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  appointment_date?: string;
  appointment_time?: string;
};

export type LeadPayload = {
  name: string;
  phone: string;
  email: string;
  age?: string;
  city?: string;
  preferred_date?: string;
  appointment_time?: string;
  problem_type?: string;
  detected_condition?: string;
  notes?: string;
};
