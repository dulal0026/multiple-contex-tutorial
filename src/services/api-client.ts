
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export class ApiError extends Error {
    status: number;
    code?: string;

    constructor(
        message: string,
        status: number,
        code?: string
    ) {
        super(message)
        this.name = "API Error"
        this.status = status
        this.code = code
    }
}


export async function apiClient<T>(
    endPoint: string,
    options:RequestInit = {}
): Promise<T> {
    if (!API_BASE_URL) {
        throw new Error("Api base url is not configured.")
    }
    const headers = new Headers(options.headers)
    headers.set("Accept", "application/json")

    if ( typeof options.body === "string" ) {
        if (!headers.has("Content-type")) {
            headers.set("Content-Type", "application/json")
        }
    }

    const response = await fetch(
        `${API_BASE_URL}${endPoint}`,
        {
            ...options,
            headers,
            credentials: "include"
        }
    )
    const text = await response.text()
    let data: unknown;
    if (text) {
        try {
            data = JSON.parse(text)
        } catch{
            data = undefined
        }
    }

    if (!response.ok) {
    const errorData = data as
      | { message?: string; code?: string }
      | undefined;

    throw new ApiError(
      errorData?.message ??
        `Request failed (${response.status})`,
      response.status,
      errorData?.code
    );
  }

   if (response.status === 204) {
    return undefined as T;
  }

  if (data === undefined) {
    throw new ApiError(
      "Invalid API response",
      response.status
    );
  }

  return data as T;
    }