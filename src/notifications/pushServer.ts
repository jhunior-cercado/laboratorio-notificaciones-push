const SERVER_URL = 'https://test-rnexpo-notif.eder-figueroa.workers.dev/send';

interface ServerReply {
  accepted?: boolean;
  ticketId?: string;
  error?: string;
}

export async function requestPushFromServer(token: string): Promise<string> {
  let response: Response;
  try {
    response = await fetch(SERVER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });
  } catch {
    throw new Error('No se pudo contactar al Worker. Revisa la conexión a internet.');
  }
  const reply: ServerReply | null = await response.json().catch(() => null);
  if (!response.ok || reply?.accepted !== true) {
    throw new Error(reply?.error || `El Worker no aceptó la solicitud (HTTP ${response.status}).`);
  }
  if (typeof reply.ticketId !== 'string' || !reply.ticketId.trim()) {
    throw new Error('El Worker respondió sin un número de ticket.');
  }
  return reply.ticketId;
}
