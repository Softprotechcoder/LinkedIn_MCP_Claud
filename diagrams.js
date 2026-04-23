/*
 * diagrams.js
 * All Mermaid diagram source strings for LinkedIn MCP System Design.
 *
 * Rules enforced for Mermaid 10.6.1 compatibility:
 *  - NO  \n  inside node labels  → use <br/> only
 *  - NO  direction inside subgraph
 *  - NO  <-->  bidirectional arrows → use two separate arrows
 *  - NO  A --> B & C  multi-target → expand to individual lines
 *  - NO  emoji  in subgraph or node labels
 *  - NO  <br/>  in  participant as  aliases  (sequence diagrams)
 *  - NO  unicode box-drawing chars (─ ═ ━)
 */

const DIAGRAMS = {

  /* ─────────────────────────────────────────
   * TAB 0 · Overview
   * ───────────────────────────────────────── */

  overview_arch: `graph TB
  subgraph CLIENT["Client Layer"]
    CD["Claude Desktop"]
    CL["Cline in VS Code"]
  end

  subgraph MCPLAYER["MCP Server Layer"]
    A1["Approach 1<br/>Browser MCP"]
    A2["Approach 2<br/>Official API MCP"]
    A3["Approach 3<br/>n8n MCP"]
  end

  subgraph LILAY["LinkedIn Layer"]
    LB["LinkedIn Browser<br/>Patchright"]
    LA["LinkedIn REST API<br/>OAuth 2.0"]
    LN["LinkedIn via n8n"]
  end

  subgraph STORE["Local Storage"]
    FS["Filesystem"]
    DB["SQLite Cache"]
  end

  CD --> A1
  CD --> A2
  CD --> A3
  CL --> A1
  CL --> A2
  CL --> A3
  A1 --> LB
  A2 --> LA
  A3 --> LN
  A1 --> FS
  A2 --> FS
  A3 --> FS
  A1 --> DB
  A2 --> DB

  style CLIENT   fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style MCPLAYER fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style LILAY    fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style STORE    fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style A1 fill:#0d3330,stroke:#2dd4bf,color:#2dd4bf
  style A2 fill:#1e1040,stroke:#a78bfa,color:#a78bfa
  style A3 fill:#2d0a14,stroke:#fb7185,color:#fb7185`,

  /* ─────────────────────────────────────────
   * TAB 1 · Approach 1 — Browser Automation
   * ───────────────────────────────────────── */

  a1_component: `graph TD
  CD["Claude Desktop<br/>or Cline"]

  subgraph SRV["linkedin-mcp-server"]
    TS["Tool Scheduler<br/>serialised queue"]
    TOOLS["MCP Tools<br/>get_person_profile<br/>search_jobs<br/>get_job_details<br/>get_company_profile<br/>send_message"]
    AUTH["Auth Manager<br/>li_at cookie"]
  end

  subgraph PW["Patchright Chromium"]
    SES["Browser Profile<br/>~/.linkedin-mcp"]
    DOM["DOM Scraper<br/>CSS selectors"]
  end

  LI[("LinkedIn.com")]

  CD  --> TS
  TS  --> TOOLS
  TOOLS --> AUTH
  AUTH  --> SES
  SES   --> DOM
  DOM   --> LI

  style SRV fill:#0d3330,stroke:#2dd4bf,color:#e2e8f0
  style PW  fill:#161b24,stroke:#3a4458,color:#e2e8f0
  style CD   fill:#0d3330,stroke:#2dd4bf,color:#2dd4bf
  style TS   fill:#0d3330,stroke:#2dd4bf,color:#e2e8f0
  style TOOLS fill:#0d3330,stroke:#2dd4bf,color:#e2e8f0
  style AUTH  fill:#0d3330,stroke:#2dd4bf,color:#e2e8f0
  style LI    fill:#003552,stroke:#0077b5,color:#60cdff`,

  a1_seq_jobs: `sequenceDiagram
  actor User
  participant CD as Claude Desktop
  participant MCP as linkedin-mcp-server
  participant PW as Patchright
  participant LI as LinkedIn.com

  User->>CD: Find ML Engineer jobs in Bangalore, top 5
  CD->>MCP: search_jobs(query, location, limit=5)
  MCP->>PW: navigate to jobs search page
  PW->>LI: GET /jobs/search?keywords=ML+Engineer
  LI-->>PW: HTML job listings
  PW-->>MCP: parsed list of jobs
  MCP-->>CD: job list with ids and titles
  CD->>MCP: get_job_details(job_id)
  MCP->>PW: navigate to job detail page
  PW->>LI: GET /jobs/view/id
  LI-->>PW: HTML job detail
  PW-->>MCP: structured job object
  MCP-->>CD: full job detail
  CD-->>User: Ranked summary with match scores`,

  a1_seq_profile: `sequenceDiagram
  actor User
  participant CD as Claude Desktop
  participant MCP as linkedin-mcp-server
  participant PW as Patchright
  participant LI as LinkedIn.com

  User->>CD: Analyse my profile for ML Engineer roles
  CD->>MCP: get_person_profile(url)
  MCP->>PW: navigate to profile URL
  PW->>LI: GET profile page
  LI-->>PW: HTML with headline, about, experience, skills
  PW-->>MCP: structured profile object
  MCP-->>CD: full profile data
  CD->>CD: Claude analyses gaps vs ML Engineer JD
  CD-->>User: Audit report with missing keywords and rewrites
  User->>CD: Apply the headline change
  Note over CD,LI: Profile edits are fragile via browser — use API approach
  CD-->>User: Recommend using Approach 2 for profile edits`,

  /* ─────────────────────────────────────────
   * TAB 2 · Approach 2 — Official API
   * ───────────────────────────────────────── */

  a2_component: `graph TD
  CD["Claude Desktop<br/>or Cline"]

  subgraph MSRV["Custom FastMCP Server"]
    SV["FastMCP Server<br/>stdio transport"]
    TL["MCP Tools<br/>create_post<br/>get_my_profile<br/>get_job_listings<br/>delete_post"]
    OH["OAuth Handler<br/>access token"]
    TC["Token Cache<br/>~/.li_token.json"]
  end

  subgraph LIAPI["LinkedIn REST API"]
    UGC["UGC Posts API<br/>/v2/ugcPosts"]
    PRF["Profile API<br/>/v2/me"]
    JBS["Jobs API<br/>/v2/jobSearch"]
  end

  CD  --> SV
  SV  --> TL
  TL  --> OH
  OH  --> TC
  TL  --> UGC
  TL  --> PRF
  TL  --> JBS

  style MSRV fill:#1e1040,stroke:#a78bfa,color:#e2e8f0
  style LIAPI fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style CD   fill:#1e1040,stroke:#a78bfa,color:#a78bfa
  style SV   fill:#1e1040,stroke:#a78bfa,color:#e2e8f0
  style TL   fill:#1e1040,stroke:#a78bfa,color:#e2e8f0
  style OH   fill:#1e1040,stroke:#a78bfa,color:#e2e8f0
  style TC   fill:#161b24,stroke:#3a4458,color:#e2e8f0
  style UGC  fill:#003552,stroke:#0077b5,color:#60cdff
  style PRF  fill:#003552,stroke:#0077b5,color:#60cdff
  style JBS  fill:#003552,stroke:#0077b5,color:#60cdff`,

  a2_seq_post: `sequenceDiagram
  actor User
  participant CD as Claude Desktop
  participant MCP as FastMCP Server
  participant LI as LinkedIn API

  User->>CD: Write and post a LinkedIn update about my MCP project
  CD->>CD: Draft post with hook, body, hashtags
  CD-->>User: Preview draft for review
  User->>CD: Looks good, post it
  CD->>MCP: create_post(text, visibility=PUBLIC)
  MCP->>MCP: Load access_token from cache
  MCP->>LI: POST /v2/ugcPosts with Bearer token
  Note right of LI: Validates w_member_social scope
  LI-->>MCP: 201 Created with post URN
  MCP-->>CD: success, post_id, url
  CD-->>User: Posted at linkedin.com/feed/update/...`,

  a2_seq_oauth: `sequenceDiagram
  actor Dev as Developer
  participant SRV as Auth Setup Script
  participant LI as LinkedIn OAuth

  Dev->>SRV: python auth_setup.py
  SRV-->>Dev: Open LinkedIn auth URL in browser
  Dev->>LI: Grant permissions in browser
  LI-->>SRV: GET /callback with auth code
  SRV->>LI: POST /oauth/v2/accessToken
  LI-->>SRV: access_token and refresh_token
  SRV->>SRV: Save tokens to ~/.li_token.json
  SRV-->>Dev: Auth complete. Token valid 60 days.`,

  /* ─────────────────────────────────────────
   * TAB 3 · Approach 3 — n8n Workflow
   * ───────────────────────────────────────── */

  a3_component: `graph TD
  CD["Claude Desktop<br/>or Cline"]

  subgraph N8N["n8n Self-Hosted  localhost:5678"]
    TR["MCP Trigger Node<br/>webhook endpoint"]
    W1["Post Creator Workflow<br/>Schedule + Claude + LinkedIn"]
    W2["Job Alerts Workflow<br/>Search + Filter + Notify"]
    W3["Profile Audit Workflow<br/>Scrape + AI + Notion"]
  end

  subgraph EXT["External Integrations"]
    LI["LinkedIn API"]
    TG["Telegram Bot"]
    NO["Notion DB"]
    SL["Slack"]
  end

  CD --> TR
  TR --> W1
  TR --> W2
  TR --> W3
  W1 --> LI
  W1 --> SL
  W2 --> LI
  W2 --> TG
  W3 --> LI
  W3 --> NO

  style N8N  fill:#2d0a14,stroke:#fb7185,color:#e2e8f0
  style EXT  fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style CD   fill:#2d0a14,stroke:#fb7185,color:#fb7185
  style TR   fill:#2d0a14,stroke:#fb7185,color:#e2e8f0
  style W1   fill:#2d0a14,stroke:#fb7185,color:#e2e8f0
  style W2   fill:#2d0a14,stroke:#fb7185,color:#e2e8f0
  style W3   fill:#2d0a14,stroke:#fb7185,color:#e2e8f0`,

  a3_seq_post: `sequenceDiagram
  actor User
  participant CD as Claude Desktop
  participant N8N as n8n MCP Server
  participant WF as n8n Workflow
  participant LI as LinkedIn API
  participant SL as Slack

  User->>CD: Schedule a post about AI trends for tomorrow 9am
  CD->>N8N: create_scheduled_post with topic and schedule
  N8N->>WF: Trigger Post Creator Workflow
  WF->>WF: Claude AI node generates post content
  WF->>WF: Save draft to Notion for approval
  WF-->>CD: drafted, scheduled for tomorrow 9am
  CD-->>User: Draft saved. Will post tomorrow at 9am.
  Note over WF,LI: Next day at 9:00am
  WF->>LI: POST /v2/ugcPosts
  LI-->>WF: 201 Created
  WF->>SL: Post published notification
  SL-->>User: Slack DM - post is live`,

  a3_seq_jobs: `sequenceDiagram
  participant CR as Schedule Trigger every 6h
  participant WF as Job Alert Workflow
  participant LI as LinkedIn Jobs
  participant CL as Claude AI Node
  participant TG as Telegram Bot

  CR->>WF: Trigger automated run
  WF->>LI: Search ML Engineer in Bangalore last 24h
  LI-->>WF: list of job objects
  WF->>WF: Filter by salary and remote criteria
  WF->>CL: Score each job against resume profile
  CL-->>WF: jobs with match scores and gap analysis
  WF->>WF: Sort by match score, keep top 3
  WF->>TG: Send top 3 matches with links
  TG-->>WF: Message delivered`,

  /* ─────────────────────────────────────────
   * TAB 4 · Data Models
   * ───────────────────────────────────────── */

  data_erd: `erDiagram
  Profile {
    string id PK
    string full_name
    string headline
    string about
    string location
    int connection_count
    datetime scraped_at
  }
  Experience {
    string id PK
    string profile_id FK
    string company
    string title
    date start_date
    date end_date
    bool is_current
  }
  Skill {
    string id PK
    string profile_id FK
    string name
    int endorsements
  }
  JobListing {
    string id PK
    string title
    string company
    string location
    string salary_range
    string apply_url
    datetime posted_at
  }
  JobMatch {
    string id PK
    string job_id FK
    string profile_id FK
    int match_score
    string missing_skills
    datetime analysed_at
  }
  Post {
    string id PK
    string urn
    string text
    string visibility
    datetime published_at
    int likes
  }
  Profile    ||--o{ Experience : has
  Profile    ||--o{ Skill      : has
  Profile    ||--o{ JobMatch   : generates
  JobListing ||--o{ JobMatch   : scores
  Profile    ||--o{ Post       : authors`,

  /* ─────────────────────────────────────────
   * TAB 5 · Comparison
   * ───────────────────────────────────────── */

  decision: `flowchart TD
  START(["What is your primary goal?"])

  START -->|"Read jobs and profiles"| Q1{"Need to post too?"}
  START -->|"Auto-post content"| Q2{"Risk tolerance?"}
  START -->|"Full pipeline automation"| A3

  Q1 -->|"Read only"| A1["Approach 1<br/>Browser MCP<br/>3 commands"]
  Q1 -->|"Post too"| Q2

  Q2 -->|"Safety first"| A2["Approach 2<br/>Official API<br/>Build FastMCP"]
  Q2 -->|"Power and schedule"| A3["Approach 3<br/>n8n Workflow<br/>Full automation"]

  A1 --> COMBO["Best combo<br/>Approach 1 for reading<br/>Approach 2 for posting"]
  A2 --> COMBO

  style START fill:#0f1117,stroke:#fbbf24,color:#fbbf24
  style A1    fill:#0d3330,stroke:#2dd4bf,color:#2dd4bf
  style A2    fill:#1e1040,stroke:#a78bfa,color:#a78bfa
  style A3    fill:#2d0a14,stroke:#fb7185,color:#fb7185
  style COMBO fill:#1c2333,stroke:#fbbf24,color:#fbbf24`,

  prod_arch: `graph LR
  subgraph LOCAL["Your Machine"]
    CD["Claude Desktop<br/>Cline in VS Code"]
    M1["Browser MCP<br/>read jobs and profiles"]
    M2["API MCP<br/>create posts"]
    DB["SQLite<br/>local cache"]
  end

  subgraph LINKEDIN["LinkedIn"]
    PW["Patchright<br/>browser session"]
    API["REST API<br/>OAuth 2.0"]
  end

  CD  --> M1
  CD  --> M2
  M1  --> PW
  M2  --> API
  M1  --> DB
  M2  --> DB

  style LOCAL   fill:#0f1117,stroke:#fbbf24,color:#e2e8f0
  style LINKEDIN fill:#0f1117,stroke:#2a3142,color:#e2e8f0
  style CD  fill:#1c2333,stroke:#fbbf24,color:#fbbf24
  style M1  fill:#0d3330,stroke:#2dd4bf,color:#2dd4bf
  style M2  fill:#1e1040,stroke:#a78bfa,color:#a78bfa
  style DB  fill:#161b24,stroke:#3a4458,color:#e2e8f0`

};
