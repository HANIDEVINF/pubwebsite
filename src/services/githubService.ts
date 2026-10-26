import { GitHubRepo, PortfolioProject } from '../types';
import { SHOWCASE_AI_IMAGE, SHOWCASE_LOGICIEL_IMAGE, SHOWCASE_WEB_IMAGE } from '../data/agencyData';

const LOCAL_STORAGE_KEY = 'kinetix_imported_projects';

export interface GitHubFetchResult {
  success: boolean;
  repos?: GitHubRepo[];
  error?: string;
}

export async function fetchUserRepos(username: string, token?: string): Promise<GitHubFetchResult> {
  const cleanUsername = username.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
  
  if (!cleanUsername) {
    return { success: false, error: 'Please enter a valid GitHub username or repository URL.' };
  }

  // If user pasted a single repo URL like owner/repo
  if (cleanUsername.includes('/')) {
    const parts = cleanUsername.split('/');
    if (parts.length >= 2) {
      return fetchSingleRepo(parts[0], parts[1], token);
    }
  }

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };
    if (token && token.trim()) {
      headers.Authorization = `Bearer ${token.trim()}`;
    }

    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?sort=updated&per_page=40`, {
      headers,
    });

    if (!response.ok) {
      if (response.status === 404) {
        return { success: false, error: `GitHub user "${cleanUsername}" was not found.` };
      }
      if (response.status === 403) {
        return {
          success: false,
          error: 'GitHub API rate limit exceeded. Please provide a Personal Access Token (PAT) below to continue, or wait a few minutes.',
        };
      }
      if (response.status === 401) {
        return { success: false, error: 'Invalid GitHub Personal Access Token. Please verify permissions.' };
      }
      return { success: false, error: `GitHub API error: ${response.statusText}` };
    }

    const repos: GitHubRepo[] = await response.json();
    return { success: true, repos };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Network error while contacting GitHub API.',
    };
  }
}

export async function fetchSingleRepo(owner: string, repo: string, token?: string): Promise<GitHubFetchResult> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };
    if (token && token.trim()) {
      headers.Authorization = `Bearer ${token.trim()}`;
    }

    const response = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, {
      headers,
    });

    if (!response.ok) {
      if (response.status === 404) {
        return { success: false, error: `Repository "${owner}/${repo}" was not found or is private.` };
      }
      return { success: false, error: `GitHub API error: ${response.statusText}` };
    }

    const singleRepo: GitHubRepo = await response.json();
    return { success: true, repos: [singleRepo] };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Network error while contacting GitHub.' };
  }
}

export function detectCategoryFromRepo(repo: GitHubRepo): PortfolioProject['category'] {
  const textToScan = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')} ${repo.language || ''}`.toLowerCase();

  if (
    textToScan.includes('ai') ||
    textToScan.includes('agent') ||
    textToScan.includes('automation') ||
    textToScan.includes('bot') ||
    textToScan.includes('langchain') ||
    textToScan.includes('gemini') ||
    textToScan.includes('llm') ||
    textToScan.includes('workflow') ||
    textToScan.includes('nlp') ||
    textToScan.includes('openai')
  ) {
    return 'ai-automation';
  }

  if (
    textToScan.includes('mobile') ||
    textToScan.includes('react-native') ||
    textToScan.includes('flutter') ||
    textToScan.includes('ios') ||
    textToScan.includes('android') ||
    textToScan.includes('swift') ||
    textToScan.includes('kotlin') ||
    textToScan.includes('expo')
  ) {
    return 'mobile';
  }

  if (
    textToScan.includes('logiciel') ||
    textToScan.includes('desktop') ||
    textToScan.includes('electron') ||
    textToScan.includes('tauri') ||
    textToScan.includes('erp') ||
    textToScan.includes('crm') ||
    textToScan.includes('rust') ||
    textToScan.includes('c#') ||
    textToScan.includes('cli') ||
    textToScan.includes('software') ||
    textToScan.includes('system')
  ) {
    return 'logiciel';
  }

  return 'websites';
}

export function convertRepoToProject(repo: GitHubRepo, overrideCategory?: PortfolioProject['category']): PortfolioProject {
  const category = overrideCategory || detectCategoryFromRepo(repo);
  
  let defaultImage = SHOWCASE_WEB_IMAGE;
  if (category === 'ai-automation') defaultImage = SHOWCASE_AI_IMAGE;
  else if (category === 'mobile' || category === 'logiciel') defaultImage = SHOWCASE_LOGICIEL_IMAGE;

  const tags = repo.topics && repo.topics.length > 0 
    ? repo.topics.slice(0, 5) 
    : [repo.language || 'Software', 'GitHub Project'];

  return {
    id: `gh-${repo.id}`,
    title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    category,
    summary: repo.description || 'Custom software solution engineered with modern production standards.',
    fullDescription: `${repo.description || 'Full-stack software application.'} Directly synced from source repository on GitHub (${repo.full_name}). Includes production features, continuous integration, and clean modular code architecture.`,
    client: 'Open Source / Private Deployment',
    tags,
    metrics: [
      { label: 'GitHub Stars', value: `${repo.stargazers_count}` },
      { label: 'Primary Stack', value: repo.language || 'Multi-Language' },
      { label: 'Source Status', value: repo.private ? 'Private Protected' : 'Production Public' },
    ],
    image: defaultImage,
    githubUrl: repo.html_url,
    liveDemoUrl: repo.homepage || repo.html_url,
    stars: repo.stargazers_count,
    language: repo.language || undefined,
    source: 'github',
  };
}

export function loadSavedProjects(): PortfolioProject[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveProjectsToStorage(projects: PortfolioProject[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
  } catch (e) {
    console.error('Failed to save projects to localStorage', e);
  }
}
