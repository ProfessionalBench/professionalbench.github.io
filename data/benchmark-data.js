window.PROFESSIONAL_BENCH = {
  "meta": {
    "title": "ProfessionalBench",
    "paperTitle": "ProfessionalBench: Benchmarking AI Agents on Real-World Professional Workflows",
    "institution": "Humanlaya Data",
    "manuscriptDate": "2026",
    "paper": "https://openreview.net/pdf?id=BXbgt7pyxc",
    "repository": "https://github.com/ProfessionalBench",
    "evaluationTasks": 90,
    "tasksPerDomain": 30,
    "source": "ProfessionalBench, Tables 2–7, 10 and 11, Figures 4, 5 and 11. Main evaluation on page 7 and matched experiment on page 8. Cross-benchmark coverage in Appendix F.4.",
    "citation": "@misc{humanlaya2026professionalbench,\n  title  = {ProfessionalBench: Benchmarking AI Agents on\n            Real-World Professional Workflows},\n  author = {{Humanlaya Data}},\n  year   = {2026}\n}",
    "independentPass": 11.1
  },
  "stats": {
    "tasks": 435,
    "subdomains": 30,
    "units": 127,
    "workflows": 355,
    "inputs": 8308,
    "deliverables": 1880,
    "rubrics": 15109
  },
  "models": [
    {
      "id": "gpt",
      "name": "GPT-5.6 Sol",
      "company": "OpenAI",
      "mark": "OA",
      "harness": "Codex CLI",
      "harnessVersion": "0.154.0",
      "color": "#8cac95",
      "logo": "assets/logos/openai.svg",
      "results": {
        "finance": {
          "score": 60.31,
          "pass": 33.3,
          "delay": 5.38,
          "cost": 1.78
        },
        "legal": {
          "score": 63.18,
          "pass": 30.0,
          "delay": 13.32,
          "cost": 4.46
        },
        "healthcare": {
          "score": 66.91,
          "pass": 33.3,
          "delay": 6.58,
          "cost": 1.76
        },
        "overall": {
          "score": 63.46,
          "pass": 32.2,
          "delay": 8.43,
          "cost": 2.67
        }
      }
    },
    {
      "id": "claude",
      "name": "Claude Opus 5",
      "company": "Anthropic",
      "mark": "A",
      "harness": "Claude Code",
      "harnessVersion": "2.1.272",
      "color": "#7ea2bd",
      "logo": "assets/logos/anthropic.svg",
      "results": {
        "finance": {
          "score": 63.58,
          "pass": 33.3,
          "delay": 14.78,
          "cost": 2.68
        },
        "legal": {
          "score": 60.81,
          "pass": 26.7,
          "delay": 31.35,
          "cost": 4.49
        },
        "healthcare": {
          "score": 64.46,
          "pass": 36.7,
          "delay": 15.95,
          "cost": 2.86
        },
        "overall": {
          "score": 62.95,
          "pass": 32.2,
          "delay": 20.69,
          "cost": 3.34
        }
      }
    },
    {
      "id": "gemini",
      "name": "Gemini 3.8 Flash",
      "company": "Google",
      "mark": "G",
      "harness": "Gemini CLI",
      "harnessVersion": "0.60.0",
      "color": "#a39cbf",
      "logo": "assets/logos/google-color.svg",
      "results": {
        "finance": {
          "score": 43.76,
          "pass": 13.3,
          "delay": 9.78,
          "cost": 0.81
        },
        "legal": {
          "score": 46.44,
          "pass": 10.0,
          "delay": 12.23,
          "cost": 0.84
        },
        "healthcare": {
          "score": 51.05,
          "pass": 16.7,
          "delay": 13.8,
          "cost": 0.71
        },
        "overall": {
          "score": 47.09,
          "pass": 13.3,
          "delay": 11.94,
          "cost": 0.79
        }
      }
    },
    {
      "id": "deepseek",
      "name": "DeepSeek-V4.1-Flash",
      "company": "DeepSeek",
      "mark": "DS",
      "harness": "Claude Code",
      "harnessVersion": "2.1.272",
      "color": "#d3c280",
      "logo": "assets/logos/deepseek-color.svg",
      "results": {
        "finance": {
          "score": 52.04,
          "pass": 6.7,
          "delay": 15.22,
          "cost": 0.25
        },
        "legal": {
          "score": 51.96,
          "pass": 13.3,
          "delay": 30.93,
          "cost": 0.79
        },
        "healthcare": {
          "score": 55.13,
          "pass": 23.3,
          "delay": 11.1,
          "cost": 0.26
        },
        "overall": {
          "score": 53.04,
          "pass": 14.4,
          "delay": 19.08,
          "cost": 0.43
        }
      }
    },
    {
      "id": "glm",
      "name": "GLM-5.2",
      "company": "Z.ai",
      "mark": "Z",
      "harness": "Claude Code",
      "harnessVersion": "2.1.272",
      "color": "#d59795",
      "logo": "assets/logos/zai.svg",
      "results": {
        "finance": {
          "score": 50.16,
          "pass": 10.0,
          "delay": 13.1,
          "cost": 0.49
        },
        "legal": {
          "score": 45.17,
          "pass": 6.7,
          "delay": 10.67,
          "cost": 0.49
        },
        "healthcare": {
          "score": 49.62,
          "pass": 20.0,
          "delay": 9.88,
          "cost": 0.4
        },
        "overall": {
          "score": 48.32,
          "pass": 12.2,
          "delay": 11.22,
          "cost": 0.46
        }
      }
    },
    {
      "id": "qwen",
      "name": "Qwen3.8-Max",
      "company": "Qwen",
      "mark": "Q",
      "harness": "Qwen Code",
      "harnessVersion": "0.24.1",
      "color": "#75afaf",
      "logo": "assets/logos/qwen-color.svg",
      "results": {
        "finance": {
          "score": 53.87,
          "pass": 26.7,
          "delay": 51.4,
          "cost": 2.64
        },
        "legal": {
          "score": 42.41,
          "pass": 10.0,
          "delay": 63.33,
          "cost": 2.11
        },
        "healthcare": {
          "score": 58.92,
          "pass": 23.3,
          "delay": 27.53,
          "cost": 1.43
        },
        "overall": {
          "score": 51.73,
          "pass": 20.0,
          "delay": 47.42,
          "cost": 2.06
        }
      }
    },
    {
      "id": "kimi",
      "name": "Kimi K3",
      "company": "Moonshot AI",
      "mark": "K",
      "harness": "Kimi Code",
      "harnessVersion": "2.0.2",
      "color": "#d4aa8b",
      "logo": "assets/logos/moonshot.svg",
      "results": {
        "finance": {
          "score": 57.78,
          "pass": 20.0,
          "delay": 14.9,
          "cost": 1.43
        },
        "legal": {
          "score": 53.42,
          "pass": 20.0,
          "delay": 38.68,
          "cost": 6.37
        },
        "healthcare": {
          "score": 57.58,
          "pass": 16.7,
          "delay": 12.58,
          "cost": 0.98
        },
        "overall": {
          "score": 56.26,
          "pass": 18.9,
          "delay": 22.05,
          "cost": 2.93
        }
      }
    }
  ],
  "externalCoverage": {
    "crossDomain": [
      {"name":"GDPval","source":"https://openai.com/index/gdpval/","audited":220,"finance":{"subdomains":10,"units":19},"legal":{"subdomains":3,"units":4},"healthcare":{"subdomains":3,"units":6}},
      {"name":"APEX-v1-extended","source":"https://huggingface.co/datasets/mercor/APEX-v1-extended","audited":100,"finance":{"subdomains":9,"units":14},"legal":{"subdomains":7,"units":8},"healthcare":{"subdomains":2,"units":14}},
      {"name":"APEX-Agents-v1.1","source":"https://www.mercor.com/blog/introducing-apex-agents-1-1/","audited":240,"finance":{"subdomains":11,"units":18},"legal":{"subdomains":9,"units":15},"healthcare":{"subdomains":0,"units":0}},
      {"name":"ALE","source":"https://rdi.berkeley.edu/blog/agents-last-exam/","audited":157,"finance":{"subdomains":6,"units":8},"legal":{"subdomains":3,"units":5},"healthcare":{"subdomains":5,"units":10}},
      {"name":"PRBench","source":"https://labs.scale.com/papers/prbench","audited":1100,"finance":{"subdomains":12,"units":33},"legal":{"subdomains":10,"units":26},"healthcare":{"subdomains":0,"units":0}}
    ],
    "domainSpecific": [
      {"name":"APEX-Accounting","source":"https://www.mercor.com/apex/apex-accounting-leaderboard/","audited":10,"finance":{"subdomains":2,"units":3}},
      {"name":"Finance Agent v2","source":"https://www.vals.ai/benchmarks/fabv2","audited":27,"finance":{"subdomains":2,"units":2}},
      {"name":"FinGAIA","source":"https://arxiv.org/abs/2507.17186","audited":150,"finance":{"subdomains":9,"units":16}},
      {"name":"Harvey LAB","source":"https://www.harvey.ai/blog/introducing-harveys-legal-agent-benchmark","audited":2010,"legal":{"subdomains":10,"units":25}},
      {"name":"LegalAgentBench","source":"https://arxiv.org/abs/2412.17259","audited":300,"legal":{"subdomains":4,"units":7}},
      {"name":"MedAgentBench","source":"https://github.com/stanfordmlgroup/medagentbench","audited":300,"healthcare":{"subdomains":2,"units":3}},
      {"name":"HealthAgentBench","source":"https://microsoft.github.io/HealthAgentBench/v1/","audited":54,"healthcare":{"subdomains":4,"units":5}},
      {"name":"HealthBench Professional","source":"https://cdn.openai.com/dd128428-0184-4e25-b155-3a7686c7d744/HealthBench-Professional.pdf#page=3","audited":525,"healthcare":{"subdomains":5,"units":33}}
    ]
  },
  "domains": [
    {
      "id": "finance",
      "name": "Finance",
      "tasks": 141,
      "subdomains": 12,
      "units": 41,
      "workflows": 108,
      "inputs": 5174,
      "deliverables": 660,
      "rubrics": 4232,
      "class": "finance",
      "description": "From accounting and credit to investment and financial planning.",
      "coverage": {
        "subdomains": 12,
        "units": 27
      },
      "branches": [
        {
          "name": "Accounting & Assurance",
          "units": 5,
          "workflows": 17
        },
        {
          "name": "Tax Accounting & Reporting",
          "units": 2,
          "workflows": 4
        },
        {
          "name": "Corporate Finance & Treasury",
          "units": 4,
          "workflows": 13
        },
        {
          "name": "Banking & Credit",
          "units": 5,
          "workflows": 12
        },
        {
          "name": "Investment Banking & Capital Markets (Sell-side)",
          "units": 5,
          "workflows": 17
        },
        {
          "name": "Investment Management (Buy-side)",
          "units": 4,
          "workflows": 14
        },
        {
          "name": "Quantitative Finance",
          "units": 3,
          "workflows": 8
        },
        {
          "name": "Risk Management",
          "units": 4,
          "workflows": 10
        },
        {
          "name": "Compliance & Financial Crime",
          "units": 3,
          "workflows": 4
        },
        {
          "name": "Insurance",
          "units": 3,
          "workflows": 5
        },
        {
          "name": "Wealth Management & Personal Finance",
          "units": 2,
          "workflows": 2
        },
        {
          "name": "Real Estate Finance",
          "units": 1,
          "workflows": 2
        }
      ]
    },
    {
      "id": "legal",
      "name": "Law",
      "tasks": 167,
      "subdomains": 10,
      "units": 28,
      "workflows": 134,
      "inputs": 1608,
      "deliverables": 731,
      "rubrics": 6029,
      "class": "legal",
      "description": "From compliance and intellectual property to disputes and corporate work.",
      "coverage": {
        "subdomains": 9,
        "units": 21
      },
      "branches": [
        {
          "name": "Regulation & Compliance",
          "units": 5,
          "workflows": 28
        },
        {
          "name": "Intellectual Property",
          "units": 5,
          "workflows": 19
        },
        {
          "name": "Capital Markets & Finance",
          "units": 3,
          "workflows": 17
        },
        {
          "name": "Corporate & Commercial",
          "units": 3,
          "workflows": 18
        },
        {
          "name": "Dispute Resolution",
          "units": 2,
          "workflows": 15
        },
        {
          "name": "Employment & Private Client",
          "units": 2,
          "workflows": 10
        },
        {
          "name": "International Law",
          "units": 2,
          "workflows": 9
        },
        {
          "name": "Criminal Law",
          "units": 2,
          "workflows": 6
        },
        {
          "name": "Technology, Media & Telecom",
          "units": 2,
          "workflows": 7
        },
        {
          "name": "Tax Advisory",
          "units": 2,
          "workflows": 5
        }
      ]
    },
    {
      "id": "healthcare",
      "name": "Healthcare",
      "tasks": 127,
      "subdomains": 8,
      "units": 58,
      "workflows": 113,
      "inputs": 1526,
      "deliverables": 489,
      "rubrics": 4848,
      "class": "healthcare",
      "description": "From clinical medicine and pharmacy to public health and medical devices.",
      "coverage": {
        "subdomains": 5,
        "units": 24
      },
      "branches": [
        {
          "name": "Clinical Medicine",
          "units": 29,
          "workflows": 64
        },
        {
          "name": "Pharmacy, Pharma & Biotechnology",
          "units": 7,
          "workflows": 14
        },
        {
          "name": "Basic Medicine",
          "units": 5,
          "workflows": 10
        },
        {
          "name": "Public Health",
          "units": 6,
          "workflows": 9
        },
        {
          "name": "Medical Devices",
          "units": 5,
          "workflows": 8
        },
        {
          "name": "Nutrition & Food Science",
          "units": 3,
          "workflows": 4
        },
        {
          "name": "Traditional Chinese Medicine",
          "units": 2,
          "workflows": 3
        },
        {
          "name": "Nursing",
          "units": 1,
          "workflows": 1
        }
      ]
    }
  ],
  "compression": [
    {
      "id": "know",
      "name": "Know-compressed",
      "short": "Know",
      "gain": 6.01,
      "failToPass": 3,
      "rate": 3.33,
      "pooledPass": 14.4,
      "scoreIncreases": 49,
      "color": "#28857b",
      "support": "Evidence assessments and professional judgments are supplied.",
      "remaining": "The supplied support can satisfy some criteria directly and alter downstream work.",
      "sourcePage": 8
    },
    {
      "id": "act",
      "name": "Act-compressed",
      "short": "Act",
      "gain": 8.23,
      "failToPass": 11,
      "rate": 12.22,
      "pooledPass": 23.3,
      "scoreIncreases": 55,
      "color": "#4e7fa8",
      "support": "Task-specific plans or execution results are supplied.",
      "remaining": "Providing execution support can change both the remaining work and the observed outcome.",
      "sourcePage": 8
    },
    {
      "id": "close",
      "name": "Close-compressed",
      "short": "Close",
      "gain": 9.78,
      "failToPass": 12,
      "rate": 13.33,
      "pooledPass": 24.4,
      "scoreIncreases": 54,
      "color": "#8469a0",
      "support": "Verification or completion aids are supplied.",
      "remaining": "Higher acceptance does not establish independent fulfillment of the pre-resolved responsibilities.",
      "sourcePage": 8
    }
  ],
  "failures": [
    {
      "name": "Know",
      "value": 25.3,
      "color": "#28857b",
      "types": [
        "Domain knowledge",
        "Evidence selection or interpretation",
        "Fabrication"
      ],
      "breakdown": {
        "overall": {
          "share": 25.3,
          "types": [6.8, 14.2, 4.3]
        },
        "finance": {
          "share": 23.6,
          "types": [3.7, 18.8, 1.0]
        },
        "legal": {
          "share": 28.1,
          "types": [7.4, 14.3, 6.4]
        },
        "healthcare": {
          "share": 24.1,
          "types": [9.4, 9.4, 5.2]
        }
      }
    },
    {
      "name": "Act",
      "value": 36.8,
      "color": "#4e7fa8",
      "types": [
        "Strategy or reasoning",
        "Implementation bug",
        "Boundary or safety violation"
      ],
      "breakdown": {
        "overall": {
          "share": 36.8,
          "types": [20.0, 15.0, 1.7]
        },
        "finance": {
          "share": 40.3,
          "types": [18.3, 19.4, 2.6]
        },
        "legal": {
          "share": 30.5,
          "types": [17.2, 12.3, 1.0]
        },
        "healthcare": {
          "share": 39.8,
          "types": [24.6, 13.6, 1.6]
        }
      }
    },
    {
      "name": "Close",
      "value": 34.5,
      "color": "#8469a0",
      "types": [
        "Incomplete or abandoned work",
        "Communication or format",
        "Non-actionable output"
      ],
      "breakdown": {
        "overall": {
          "share": 34.5,
          "types": [19.0, 12.1, 3.4]
        },
        "finance": {
          "share": 33.5,
          "types": [18.3, 13.6, 1.6]
        },
        "legal": {
          "share": 36.0,
          "types": [17.2, 14.3, 4.4]
        },
        "healthcare": {
          "share": 34.0,
          "types": [21.5, 8.4, 4.2]
        }
      }
    },
    {
      "name": "Infrastructure",
      "value": 3.4,
      "color": "#98a6b2",
      "types": [
        "Timeout or resource limit",
        "Harness or environment error"
      ],
      "breakdown": {
        "overall": {
          "share": 3.4,
          "types": [0.3, 3.1]
        },
        "finance": {
          "share": 2.6,
          "types": [0.5, 2.1]
        },
        "legal": {
          "share": 5.4,
          "types": [0.5, 4.9]
        },
        "healthcare": {
          "share": 2.1,
          "types": [0.0, 2.1]
        }
      }
    }
  ],
  "cases": [],
  "matched": {
    "agents": [
      "gpt",
      "claude",
      "gemini"
    ],
    "tasksPerDomain": 10,
    "byDomain": {
      "finance": {
        "gpt": {
          "unified": 67.1,
          "know": 66.9,
          "act": 64.1,
          "close": 76.8
        },
        "claude": {
          "unified": 65.2,
          "know": 69.6,
          "act": 70.8,
          "close": 67.5
        },
        "gemini": {
          "unified": 48.2,
          "know": 45.8,
          "act": 59.0,
          "close": 55.7
        }
      },
      "legal": {
        "gpt": {
          "unified": 42.3,
          "know": 57.6,
          "act": 51.7,
          "close": 53.0
        },
        "claude": {
          "unified": 35.8,
          "know": 46.9,
          "act": 50.4,
          "close": 50.0
        },
        "gemini": {
          "unified": 20.6,
          "know": 31.2,
          "act": 34.4,
          "close": 23.8
        }
      },
      "healthcare": {
        "gpt": {
          "unified": 59.9,
          "know": 62.0,
          "act": 61.1,
          "close": 68.0
        },
        "claude": {
          "unified": 58.1,
          "know": 67.0,
          "act": 71.6,
          "close": 68.8
        },
        "gemini": {
          "unified": 45.0,
          "know": 49.5,
          "act": 53.1,
          "close": 66.7
        }
      }
    }
  }
};
