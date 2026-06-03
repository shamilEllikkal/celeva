type ApiFetchOptions = {
  allowUnauthorized?: boolean;
};

type ApiResult<T> = {
  ok: boolean;
  status: number;
  data: T | null;
  error?: string;
};

async function readJsonSafely(response: Response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function apiFetch<T>(input: RequestInfo, options?: ApiFetchOptions): Promise<ApiResult<T>> {
  const response = await fetch(input, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  if (response.status === 401 && options?.allowUnauthorized) {
    return { ok: false, status: response.status, data: null };
  }

  const body = await readJsonSafely(response);
  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      data: null,
      error: body?.error || "Request failed.",
    };
  }

  return {
    ok: true,
    status: response.status,
    data: (body?.data ?? null) as T | null,
  };
}
