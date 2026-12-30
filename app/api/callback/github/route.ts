import { GET as handleGithubCallback } from "../../github/callback/route";

export async function GET(request: Request) {
    return handleGithubCallback(request);
}
