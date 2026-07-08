export type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interestedService?: string;
  message: string;
  source: "contact" | "consultation";
};

export type StoredLead = LeadPayload & {
  id: string;
  createdAt: string;
  notification: {
    to: string;
    subject: string;
    preview: string;
  };
};

const memoryLeads: StoredLead[] = [];

export async function saveLead(payload: LeadPayload): Promise<StoredLead> {
  const lead: StoredLead = {
    ...payload,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    notification: {
      to: "digibibek@gmail.com",
      subject: `New ${payload.source} request from ${payload.name}`,
      preview: `${payload.name} is interested in ${payload.interestedService || "AI marketing consulting"}.`
    }
  };

  memoryLeads.push(lead);
  console.info("Lead stored for future database/email integration", lead);
  return lead;
}

export function validateLead(input: unknown, source: LeadPayload["source"]) {
  const data = input as Partial<LeadPayload>;
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email.";
  if (!data.message || data.message.trim().length < 10) errors.message = "Please share a message with at least 10 characters.";

  if (Object.keys(errors).length) {
    return { ok: false as const, errors };
  }

  return {
    ok: true as const,
    value: {
      name: data.name!.trim(),
      email: data.email!.trim(),
      phone: data.phone?.trim() || "",
      company: data.company?.trim() || "",
      interestedService: data.interestedService?.trim() || "",
      message: data.message!.trim(),
      source
    }
  };
}
